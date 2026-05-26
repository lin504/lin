package com.hospital.system.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.hospital.system.common.Result;
import com.hospital.system.entity.Department;
import com.hospital.system.mapper.DepartmentMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "*")
public class DepartmentController {

    @Autowired
    private DepartmentMapper departmentMapper;

    @GetMapping
    public Result<List<Department>> getAllDepartments() {
        return Result.success(departmentMapper.selectList(null));
    }

    @GetMapping("/{id}")
    public Result<Department> getDepartmentById(@PathVariable Long id) {
        Department dept = departmentMapper.selectById(id);
        if (dept == null) {
            return Result.error("科室不存在");
        }
        return Result.success(dept);
    }
}
