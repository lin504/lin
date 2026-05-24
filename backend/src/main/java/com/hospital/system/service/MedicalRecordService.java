
package com.hospital.system.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hospital.system.entity.MedicalRecord;
import com.hospital.system.mapper.MedicalRecordMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicalRecordService extends ServiceImpl&lt;MedicalRecordMapper, MedicalRecord&gt; {

    public List&lt;MedicalRecord&gt; getAllMedicalRecords() {
        return list();
    }

    public List&lt;MedicalRecord&gt; getMedicalRecordsByPatient(Long patientId) {
        LambdaQueryWrapper&lt;MedicalRecord&gt; wrapper = new LambdaQueryWrapper&lt;&gt;();
        wrapper.eq(MedicalRecord::getPatientId, patientId);
        return list(wrapper);
    }

    public MedicalRecord createMedicalRecord(MedicalRecord medicalRecord) {
        save(medicalRecord);
        return medicalRecord;
    }

    public MedicalRecord updateMedicalRecord(Long id, MedicalRecord medicalRecord) {
        medicalRecord.setId(id);
        updateById(medicalRecord);
        return medicalRecord;
    }
}
