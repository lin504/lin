
package com.hospital.system.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hospital.system.entity.Patient;
import com.hospital.system.mapper.PatientMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PatientService extends ServiceImpl&lt;PatientMapper, Patient&gt; {

    public List&lt;Patient&gt; getAllPatients() {
        return list();
    }

    public Patient getPatientById(Long id) {
        return getById(id);
    }

    public Patient createPatient(Patient patient) {
        save(patient);
        return patient;
    }

    public Patient updatePatient(Long id, Patient patient) {
        patient.setId(id);
        updateById(patient);
        return patient;
    }

    public boolean deletePatient(Long id) {
        return removeById(id);
    }

    public Patient getPatientByIdCard(String idCard) {
        LambdaQueryWrapper&lt;Patient&gt; wrapper = new LambdaQueryWrapper&lt;&gt;();
        wrapper.eq(Patient::getIdCard, idCard);
        return getOne(wrapper);
    }
}
