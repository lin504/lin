
package com.hospital.system.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hospital.system.entity.Registration;
import com.hospital.system.mapper.RegistrationMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RegistrationService extends ServiceImpl&lt;RegistrationMapper, Registration&gt; {

    public List&lt;Registration&gt; getAllRegistrations() {
        return list();
    }

    public List&lt;Registration&gt; getRegistrationsByStatus(String status) {
        LambdaQueryWrapper&lt;Registration&gt; wrapper = new LambdaQueryWrapper&lt;&gt;();
        wrapper.eq(Registration::getStatus, status);
        return list(wrapper);
    }

    public Registration createRegistration(Registration registration) {
        save(registration);
        return registration;
    }

    public Registration updateRegistration(Long id, Registration registration) {
        registration.setId(id);
        updateById(registration);
        return registration;
    }

    public boolean deleteRegistration(Long id) {
        return removeById(id);
    }
}
