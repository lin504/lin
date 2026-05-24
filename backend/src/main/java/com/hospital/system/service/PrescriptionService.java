
package com.hospital.system.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hospital.system.entity.Prescription;
import com.hospital.system.mapper.PrescriptionMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PrescriptionService extends ServiceImpl&lt;PrescriptionMapper, Prescription&gt; {

    public List&lt;Prescription&gt; getAllPrescriptions() {
        return list();
    }

    public List&lt;Prescription&gt; getPrescriptionsByPatient(Long patientId) {
        LambdaQueryWrapper&lt;Prescription&gt; wrapper = new LambdaQueryWrapper&lt;&gt;();
        wrapper.eq(Prescription::getPatientId, patientId);
        return list(wrapper);
    }

    public Prescription createPrescription(Prescription prescription) {
        save(prescription);
        return prescription;
    }
}
