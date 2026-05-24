
package com.hospital.system.service;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hospital.system.entity.Department;
import com.hospital.system.mapper.DepartmentMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentService extends ServiceImpl&lt;DepartmentMapper, Department&gt; {

    public List&lt;Department&gt; getAllDepartments() {
        return list();
    }

    public Department getDepartmentById(Long id) {
        return getById(id);
    }
}
