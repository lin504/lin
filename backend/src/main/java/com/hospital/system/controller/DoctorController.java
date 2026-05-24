
package com.hospital.system.controller;

import com.hospital.system.common.Result;
import com.hospital.system.entity.Doctor;
import com.hospital.system.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "*")
public class DoctorController {

    @Autowired
    private DoctorService doctorService;

    @GetMapping
    public Result&lt;List&lt;Doctor&gt;&gt; getAllDoctors() {
        return Result.success(doctorService.getAllDoctors());
    }

    @GetMapping("/department/{departmentId}")
    public Result&lt;List&lt;Doctor&gt;&gt; getDoctorsByDepartment(@PathVariable Long departmentId) {
        return Result.success(doctorService.getDoctorsByDepartment(departmentId));
    }

    @GetMapping("/{id}")
    public Result&lt;Doctor&gt; getDoctorById(@PathVariable Long id) {
        Doctor doctor = doctorService.getDoctorById(id);
        if (doctor == null) {
            return Result.error("医生不存在");
        }
        return Result.success(doctor);
    }
}
