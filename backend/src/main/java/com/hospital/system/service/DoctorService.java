
package com.hospital.system.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hospital.system.entity.Doctor;
import com.hospital.system.mapper.DoctorMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DoctorService extends ServiceImpl&lt;DoctorMapper, Doctor&gt; {

    public List&lt;Doctor&gt; getAllDoctors() {
        return list();
    }

    public List&lt;Doctor&gt; getDoctorsByDepartment(Long departmentId) {
        LambdaQueryWrapper&lt;Doctor&gt; wrapper = new LambdaQueryWrapper&lt;&gt;();
        wrapper.eq(Doctor::getDepartmentId, departmentId);
        return list(wrapper);
    }

    public Doctor getDoctorById(Long id) {
        return getById(id);
    }
}
