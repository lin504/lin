
package com.hospital.system.controller;

import com.hospital.system.common.Result;
import com.hospital.system.entity.MedicalRecord;
import com.hospital.system.service.MedicalRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medical-records")
@CrossOrigin(origins = "*")
public class MedicalRecordController {

    @Autowired
    private MedicalRecordService medicalRecordService;

    @GetMapping
    public Result&lt;List&lt;MedicalRecord&gt;&gt; getAllMedicalRecords() {
        return Result.success(medicalRecordService.getAllMedicalRecords());
    }

    @GetMapping("/patient/{patientId}")
    public Result&lt;List&lt;MedicalRecord&gt;&gt; getMedicalRecordsByPatient(@PathVariable Long patientId) {
        return Result.success(medicalRecordService.getMedicalRecordsByPatient(patientId));
    }

    @PostMapping
    public Result&lt;MedicalRecord&gt; createMedicalRecord(@RequestBody MedicalRecord medicalRecord) {
        return Result.success(medicalRecordService.createMedicalRecord(medicalRecord));
    }

    @PutMapping("/{id}")
    public Result&lt;MedicalRecord&gt; updateMedicalRecord(@PathVariable Long id, @RequestBody MedicalRecord medicalRecord) {
        return Result.success(medicalRecordService.updateMedicalRecord(id, medicalRecord));
    }
}
