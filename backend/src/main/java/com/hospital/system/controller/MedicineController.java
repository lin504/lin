
package com.hospital.system.controller;

import com.hospital.system.common.Result;
import com.hospital.system.entity.Medicine;
import com.hospital.system.service.MedicineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicines")
@CrossOrigin(origins = "*")
public class MedicineController {

    @Autowired
    private MedicineService medicineService;

    @GetMapping
    public Result&lt;List&lt;Medicine&gt;&gt; getAllMedicines() {
        return Result.success(medicineService.getAllMedicines());
    }

    @GetMapping("/{id}")
    public Result&lt;Medicine&gt; getMedicineById(@PathVariable Long id) {
        Medicine medicine = medicineService.getMedicineById(id);
        if (medicine == null) {
            return Result.error("药品不存在");
        }
        return Result.success(medicine);
    }
}
