
package com.hospital.system.controller;

import com.hospital.system.common.Result;
import com.hospital.system.entity.Registration;
import com.hospital.system.service.RegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "*")
public class RegistrationController {

    @Autowired
    private RegistrationService registrationService;

    @GetMapping
    public Result&lt;List&lt;Registration&gt;&gt; getAllRegistrations() {
        return Result.success(registrationService.getAllRegistrations());
    }

    @GetMapping("/status/{status}")
    public Result&lt;List&lt;Registration&gt;&gt; getRegistrationsByStatus(@PathVariable String status) {
        return Result.success(registrationService.getRegistrationsByStatus(status));
    }

    @PostMapping
    public Result&lt;Registration&gt; createRegistration(@RequestBody Registration registration) {
        return Result.success(registrationService.createRegistration(registration));
    }

    @PutMapping("/{id}")
    public Result&lt;Registration&gt; updateRegistration(@PathVariable Long id, @RequestBody Registration registration) {
        return Result.success(registrationService.updateRegistration(id, registration));
    }

    @DeleteMapping("/{id}")
    public Result&lt;Void&gt; deleteRegistration(@PathVariable Long id) {
        boolean success = registrationService.deleteRegistration(id);
        if (!success) {
            return Result.error("删除失败");
        }
        return Result.success();
    }
}
