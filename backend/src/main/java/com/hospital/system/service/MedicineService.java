
package com.hospital.system.service;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hospital.system.entity.Medicine;
import com.hospital.system.mapper.MedicineMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicineService extends ServiceImpl&lt;MedicineMapper, Medicine&gt; {

    public List&lt;Medicine&gt; getAllMedicines() {
        return list();
    }

    public Medicine getMedicineById(Long id) {
        return getById(id);
    }
}
