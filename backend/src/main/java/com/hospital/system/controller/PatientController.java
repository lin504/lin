package com.hospital.system.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hospital.system.common.Result;
import com.hospital.system.entity.Patient;
import com.hospital.system.mapper.PatientMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "*")
public class PatientController {

    @Autowired
    private PatientMapper patientMapper;

    @GetMapping
    public Result<List<Patient>> getAllPatients() {
        return Result.success(patientMapper.selectList(null));
    }

    @GetMapping("/{id}")
    public Result<Patient> getPatientById(@PathVariable Long id) {
        Patient patient = patientMapper.selectById(id);
        if (patient == null) {
            return Result.error("患者不存在");
        }
        return Result.success(patient);
    }

    @PostMapping
    public Result<Patient> createPatient(@RequestBody Patient patient) {
        LambdaQueryWrapper<Patient> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Patient::getIdCard, patient.getIdCard());
        if (patientMapper.selectCount(wrapper) > 0) {
            return Result.error("该身份证号已存在");
        }
        patientMapper.insert(patient);
        return Result.success(patient);
    }

    @PutMapping("/{id}")
    public Result<Patient> updatePatient(@PathVariable Long id, @RequestBody Patient patient) {
        Patient existing = patientMapper.selectById(id);
        if (existing == null) {
            return Result.error("患者不存在");
        }
        patient.setId(id);
        patientMapper.updateById(patient);
        return Result.success(patientMapper.selectById(id));
    }

    @DeleteMapping("/{id}")
    public Result<Void> deletePatient(@PathVariable Long id) {
        if (patientMapper.selectById(id) == null) {
            return Result.error("患者不存在");
        }
        patientMapper.deleteById(id);
        return Result.success(null);
    }
}
