package com.hospital.system.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hospital.system.common.Result;
import com.hospital.system.entity.Department;
import com.hospital.system.entity.Doctor;
import com.hospital.system.entity.Patient;
import com.hospital.system.entity.Registration;
import com.hospital.system.mapper.DepartmentMapper;
import com.hospital.system.mapper.DoctorMapper;
import com.hospital.system.mapper.PatientMapper;
import com.hospital.system.mapper.RegistrationMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "*")
public class RegistrationController {

    @Autowired
    private RegistrationMapper registrationMapper;

    @Autowired
    private PatientMapper patientMapper;

    @Autowired
    private DepartmentMapper departmentMapper;

    @Autowired
    private DoctorMapper doctorMapper;

    @GetMapping
    public Result<List<Registration>> getAllRegistrations() {
        List<Registration> list = registrationMapper.selectList(null);
        fillRelatedData(list);
        return Result.success(list);
    }

    @GetMapping("/status/{status}")
    public Result<List<Registration>> getRegistrationsByStatus(@PathVariable String status) {
        LambdaQueryWrapper<Registration> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Registration::getStatus, status);
        List<Registration> list = registrationMapper.selectList(wrapper);
        fillRelatedData(list);
        return Result.success(list);
    }

    @PostMapping
    public Result<Registration> createRegistration(@RequestBody Registration registration) {
        registration.setStatus("PENDING");
        LambdaQueryWrapper<Registration> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Registration::getRegistrationDate, registration.getRegistrationDate());
        Long count = registrationMapper.selectCount(wrapper);
        registration.setQueueNumber(count.intValue() + 1);
        registrationMapper.insert(registration);
        return Result.success(registration);
    }

    @PutMapping("/{id}")
    public Result<Registration> updateRegistration(@PathVariable Long id, @RequestBody Registration registration) {
        Registration existing = registrationMapper.selectById(id);
        if (existing == null) {
            return Result.error("挂号记录不存在");
        }
        registration.setId(id);
        registrationMapper.updateById(registration);
        return Result.success(registrationMapper.selectById(id));
    }

    @DeleteMapping("/{id}")
    public Result<Void> deleteRegistration(@PathVariable Long id) {
        if (registrationMapper.selectById(id) == null) {
            return Result.error("挂号记录不存在");
        }
        registrationMapper.deleteById(id);
        return Result.success(null);
    }

    private void fillRelatedData(List<Registration> list) {
        for (Registration r : list) {
            Patient patient = patientMapper.selectById(r.getPatientId());
            Department dept = departmentMapper.selectById(r.getDepartmentId());
            Doctor doctor = r.getDoctorId() != null ? doctorMapper.selectById(r.getDoctorId()) : null;
            if (patient != null) r.setPatientName(patient.getName());
            if (dept != null) r.setDepartmentName(dept.getName());
            if (doctor != null) r.setDoctorName(doctor.getName());
        }
    }
}
