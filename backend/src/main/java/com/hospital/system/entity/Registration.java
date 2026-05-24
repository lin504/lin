
package com.hospital.system.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("registration")
public class Registration {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long patientId;
    private Long departmentId;
    private Long doctorId;
    private LocalDate registrationDate;
    private String timeSlot;
    private String status;
    private Integer queueNumber;
    private LocalDateTime createTime;
}

