
package com.hospital.system.controller;

import com.hospital.system.common.Result;
import com.hospital.system.entity.Bill;
import com.hospital.system.service.BillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "*")
public class BillController {

    @Autowired
    private BillService billService;

    @GetMapping
    public Result&lt;List&lt;Bill&gt;&gt; getAllBills() {
        return Result.success(billService.getAllBills());
    }

    @GetMapping("/unpaid/{patientId}")
    public Result&lt;List&lt;Bill&gt;&gt; getUnpaidBills(@PathVariable Long patientId) {
        return Result.success(billService.getUnpaidBills(patientId));
    }

    @PostMapping
    public Result&lt;Bill&gt; createBill(@RequestBody Bill bill) {
        return Result.success(billService.createBill(bill));
    }

    @PutMapping("/{id}/pay")
    public Result&lt;Void&gt; payBill(@PathVariable Long id) {
        billService.payBill(id);
        return Result.success();
    }
}
