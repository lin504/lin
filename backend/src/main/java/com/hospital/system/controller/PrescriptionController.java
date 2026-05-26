package com.hospital.system.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hospital.system.common.Result;
import com.hospital.system.entity.Prescription;
import com.hospital.system.entity.PrescriptionItem;
import com.hospital.system.mapper.PrescriptionItemMapper;
import com.hospital.system.mapper.PrescriptionMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/prescriptions")
@CrossOrigin(origins = "*")
public class PrescriptionController {

    @Autowired
    private PrescriptionMapper prescriptionMapper;

    @Autowired
    private PrescriptionItemMapper prescriptionItemMapper;

    @GetMapping
    public Result<List<Map<String, Object>>> getAllPrescriptions() {
        List<Prescription> prescriptions = prescriptionMapper.selectList(null);
        List<Map<String, Object>> result = new ArrayList<>();
        for (Prescription p : prescriptions) {
            LambdaQueryWrapper<PrescriptionItem> wrapper = new LambdaQueryWrapper<>();
            wrapper.eq(PrescriptionItem::getPrescriptionId, p.getId());
            List<PrescriptionItem> items = prescriptionItemMapper.selectList(wrapper);
            result.add(Map.of(
                    "id", p.getId(),
                    "patientId", p.getPatientId(),
                    "doctorId", p.getDoctorId(),
                    "createTime", p.getCreateTime(),
                    "status", p.getStatus(),
                    "items", items
            ));
        }
        return Result.success(result);
    }

    @GetMapping("/patient/{patientId}")
    public Result<List<Map<String, Object>>> getPrescriptionsByPatientId(@PathVariable Long patientId) {
        LambdaQueryWrapper<Prescription> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Prescription::getPatientId, patientId);
        List<Prescription> prescriptions = prescriptionMapper.selectList(wrapper);
        List<Map<String, Object>> result = new ArrayList<>();
        for (Prescription p : prescriptions) {
            LambdaQueryWrapper<PrescriptionItem> itemWrapper = new LambdaQueryWrapper<>();
            itemWrapper.eq(PrescriptionItem::getPrescriptionId, p.getId());
            List<PrescriptionItem> items = prescriptionItemMapper.selectList(itemWrapper);
            result.add(Map.of(
                    "id", p.getId(),
                    "patientId", p.getPatientId(),
                    "doctorId", p.getDoctorId(),
                    "createTime", p.getCreateTime(),
                    "status", p.getStatus(),
                    "items", items
            ));
        }
        return Result.success(result);
    }

    @PostMapping
    @Transactional(rollbackFor = Exception.class)
    public Result<Prescription> createPrescription(@RequestBody Map<String, Object> data) {
        Prescription p = new Prescription();
        p.setPatientId(Long.valueOf(data.get("patientId").toString()));
        p.setDoctorId(Long.valueOf(data.get("doctorId").toString()));
        p.setStatus("UNPAID");
        prescriptionMapper.insert(p);

        if (data.containsKey("items")) {
            List<Map<String, Object>> items = (List<Map<String, Object>>) data.get("items");
            for (Map<String, Object> itemData : items) {
                PrescriptionItem item = new PrescriptionItem();
                item.setPrescriptionId(p.getId());
                item.setMedicineId(Long.valueOf(itemData.get("medicineId").toString()));
                item.setMedicineName((String) itemData.get("medicineName"));
                item.setDosage((String) itemData.get("dosage"));
                item.setFrequency((String) itemData.get("frequency"));
                item.setQuantity(Integer.valueOf(itemData.get("quantity").toString()));
                prescriptionItemMapper.insert(item);
            }
        }

        return Result.success(p);
    }
}
