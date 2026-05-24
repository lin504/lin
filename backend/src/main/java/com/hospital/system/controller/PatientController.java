
package com.hospital.system.controller;

import com.hospital.system.common.Result;
import com.hospital.system.entity.Patient;
import com.hospital.system.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "*")
public class PatientController {

    @Autowired
    private PatientService patientService;

    @GetMapping
    public Result&lt;List&lt;Patient&gt;&gt; getAllPatients() {
        return Result.success(patientService.getAllPatients());
    }

    @GetMapping("/{id}")
    public Result&lt;Patient&gt; getPatientById(@PathVariable Long id) {
        Patient patient = patientService.getPatientById(id);
        if (patient == null) {
            return Result.error("患者不存在");
        }
        return Result.success(patient);
    }

    @PostMapping
    public Result&lt;Patient&gt; createPatient(@RequestBody Patient patient) {
        Patient existing = patientService.getPatientByIdCard(patient.getIdCard());
        if (existing != null) {
            return Result.error("该身份证号已存在");
        }
        return Result.success(patientService.createPatient(patient));
    }

    @PutMapping("/{id}")
    public Result&lt;Patient&gt; updatePatient(@PathVariable Long id, @RequestBody Patient patient) {
        return Result.success(patientService.updatePatient(id, patient));
    }

    @DeleteMapping("/{id}")
    public Result&lt;Void&gt; deletePatient(@PathVariable Long id) {
        boolean success = patientService.deletePatient(id);
        if (!success) {
            return Result.error("删除失败");
        }
        return Result.success();
    }
}
