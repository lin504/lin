
package com.hospital.system.controller;

import com.hospital.system.common.Result;
import com.hospital.system.entity.Prescription;
import com.hospital.system.service.PrescriptionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prescriptions")
@CrossOrigin(origins = "*")
public class PrescriptionController {

    @Autowired
    private PrescriptionService prescriptionService;

    @GetMapping
    public Result&lt;List&lt;Prescription&gt;&gt; getAllPrescriptions() {
        return Result.success(prescriptionService.getAllPrescriptions());
    }

    @GetMapping("/patient/{patientId}")
    public Result&lt;List&lt;Prescription&gt;&gt; getPrescriptionsByPatient(@PathVariable Long patientId) {
        return Result.success(prescriptionService.getPrescriptionsByPatient(patientId));
    }

    @PostMapping
    public Result&lt;Prescription&gt; createPrescription(@RequestBody Prescription prescription) {
        return Result.success(prescriptionService.createPrescription(prescription));
    }
}
