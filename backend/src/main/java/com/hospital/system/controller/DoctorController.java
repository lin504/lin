package com.hospital.system.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hospital.system.common.Result;
import com.hospital.system.entity.Doctor;
import com.hospital.system.mapper.DoctorMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "*")
public class DoctorController {

    @Autowired
    private DoctorMapper doctorMapper;

    @GetMapping
    public Result<List<Doctor>> getAllDoctors() {
        return Result.success(doctorMapper.selectList(null));
    }

    @GetMapping("/department/{departmentId}")
    public Result<List<Doctor>> getDoctorsByDepartmentId(@PathVariable Long departmentId) {
        LambdaQueryWrapper<Doctor> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Doctor::getDepartmentId, departmentId);
        return Result.success(doctorMapper.selectList(wrapper));
    }

    @GetMapping("/{id}")
    public Result<Doctor> getDoctorById(@PathVariable Long id) {
        Doctor doctor = doctorMapper.selectById(id);
        if (doctor == null) {
            return Result.error("医生不存在");
        }
        return Result.success(doctor);
    }
}
