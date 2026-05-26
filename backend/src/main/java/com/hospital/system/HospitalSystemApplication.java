package com.hospital.system;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@SpringBootApplication
@MapperScan("com.hospital.system.mapper")
@RestController
public class HospitalSystemApplication {

    public static void main(String[] args) {
        SpringApplication.run(HospitalSystemApplication.class, args);
    }

    @GetMapping("/")
    public Map<String, Object> healthCheck() {
        return Map.of(
                "message", "医院管理系统后端服务运行正常",
                "status", "ok",
                "timestamp", java.time.LocalDateTime.now().toString()
        );
    }
}
