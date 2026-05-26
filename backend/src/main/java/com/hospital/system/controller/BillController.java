package com.hospital.system.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hospital.system.common.Result;
import com.hospital.system.entity.Bill;
import com.hospital.system.entity.Patient;
import com.hospital.system.mapper.BillMapper;
import com.hospital.system.mapper.PatientMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "*")
public class BillController {

    @Autowired
    private BillMapper billMapper;

    @Autowired
    private PatientMapper patientMapper;

    @GetMapping
    public Result<List<Bill>> getAllBills() {
        List<Bill> list = billMapper.selectList(null);
        fillRelatedData(list);
        return Result.success(list);
    }

    @GetMapping("/unpaid/{patientId}")
    public Result<List<Bill>> getUnpaidBillsByPatientId(@PathVariable Long patientId) {
        LambdaQueryWrapper<Bill> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Bill::getPatientId, patientId);
        wrapper.eq(Bill::getStatus, "UNPAID");
        List<Bill> list = billMapper.selectList(wrapper);
        fillRelatedData(list);
        return Result.success(list);
    }

    @PostMapping
    public Result<Bill> createBill(@RequestBody Bill bill) {
        bill.setStatus("UNPAID");
        billMapper.insert(bill);
        return Result.success(bill);
    }

    @PutMapping("/{id}/pay")
    public Result<Void> payBill(@PathVariable Long id) {
        Bill bill = billMapper.selectById(id);
        if (bill == null) {
            return Result.error("账单不存在");
        }
        bill.setStatus("PAID");
        billMapper.updateById(bill);
        return Result.success(null);
    }

    private void fillRelatedData(List<Bill> list) {
        for (Bill b : list) {
            Patient patient = patientMapper.selectById(b.getPatientId());
            if (patient != null) b.setPatientName(patient.getName());
        }
    }
}
