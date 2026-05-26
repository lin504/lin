package com.hospital.system.controller;

import com.hospital.system.common.Result;
import com.hospital.system.entity.Medicine;
import com.hospital.system.mapper.MedicineMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicines")
@CrossOrigin(origins = "*")
public class MedicineController {

    @Autowired
    private MedicineMapper medicineMapper;

    @GetMapping
    public Result<List<Medicine>> getAllMedicines() {
        return Result.success(medicineMapper.selectList(null));
    }

    @GetMapping("/{id}")
    public Result<Medicine> getMedicineById(@PathVariable Long id) {
        Medicine medicine = medicineMapper.selectById(id);
        if (medicine == null) {
            return Result.error("药品不存在");
        }
        return Result.success(medicine);
    }
}
