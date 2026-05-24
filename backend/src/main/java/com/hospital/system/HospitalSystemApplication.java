
package com.hospital.system;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.hospital.system.mapper")
public class HospitalSystemApplication {
    public static void main(String[] args) {
        SpringApplication.run(HospitalSystemApplication.class, args);
    }
}

