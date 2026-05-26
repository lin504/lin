package com.hospital.system.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hospital.system.common.Result;
import com.hospital.system.entity.Doctor;
import com.hospital.system.entity.MedicalRecord;
import com.hospital.system.entity.Patient;
import com.hospital.system.mapper.DoctorMapper;
import com.hospital.system.mapper.MedicalRecordMapper;
import com.hospital.system.mapper.PatientMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicalRecords")
@CrossOrigin(origins = "*")
public class MedicalRecordController {

    @Autowired
    private MedicalRecordMapper medicalRecordMapper;

    @Autowired
    private PatientMapper patientMapper;

    @Autowired
    private DoctorMapper doctorMapper;

    @GetMapping
    public Result<List<MedicalRecord>> getAllMedicalRecords() {
        List<MedicalRecord> list = medicalRecordMapper.selectList(null);
        fillRelatedData(list);
        return Result.success(list);
    }

    @GetMapping("/patient/{patientId}")
    public Result<List<MedicalRecord>> getMedicalRecordsByPatientId(@PathVariable Long patientId) {
        LambdaQueryWrapper<MedicalRecord> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(MedicalRecord::getPatientId, patientId);
        List<MedicalRecord> list = medicalRecordMapper.selectList(wrapper);
        fillRelatedData(list);
        return Result.success(list);
    }

    @PostMapping
    public Result<MedicalRecord> createMedicalRecord(@RequestBody MedicalRecord record) {
        medicalRecordMapper.insert(record);
        return Result.success(record);
    }

    @PutMapping("/{id}")
    public Result<MedicalRecord> updateMedicalRecord(@PathVariable Long id, @RequestBody MedicalRecord record) {
        MedicalRecord existing = medicalRecordMapper.selectById(id);
        if (existing == null) {
            return Result.error("病历不存在");
        }
        record.setId(id);
        medicalRecordMapper.updateById(record);
        return Result.success(medicalRecordMapper.selectById(id));
    }

    @DeleteMapping("/{id}")
    public Result<Void> deleteMedicalRecord(@PathVariable Long id) {
        if (medicalRecordMapper.selectById(id) == null) {
            return Result.error("病历不存在");
        }
        medicalRecordMapper.deleteById(id);
        return Result.success(null);
    }

    private void fillRelatedData(List<MedicalRecord> list) {
        for (MedicalRecord r : list) {
            Patient patient = patientMapper.selectById(r.getPatientId());
            Doctor doctor = doctorMapper.selectById(r.getDoctorId());
            if (patient != null) r.setPatientName(patient.getName());
            if (doctor != null) r.setDoctorName(doctor.getName());
        }
    }
}
