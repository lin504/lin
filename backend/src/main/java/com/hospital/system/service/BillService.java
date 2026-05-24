
package com.hospital.system.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hospital.system.entity.Bill;
import com.hospital.system.mapper.BillMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BillService extends ServiceImpl&lt;BillMapper, Bill&gt; {

    public List&lt;Bill&gt; getAllBills() {
        return list();
    }

    public List&lt;Bill&gt; getUnpaidBills(Long patientId) {
        LambdaQueryWrapper&lt;Bill&gt; wrapper = new LambdaQueryWrapper&lt;&gt;();
        wrapper.eq(Bill::getPatientId, patientId);
        wrapper.eq(Bill::getStatus, "UNPAID");
        return list(wrapper);
    }

    public Bill createBill(Bill bill) {
        save(bill);
        return bill;
    }

    public Bill payBill(Long id) {
        Bill bill = getById(id);
        if (bill != null) {
            bill.setStatus("PAID");
            updateById(bill);
        }
        return bill;
    }
}
