const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

// 模拟数据库 - 内存存储
let database = {
  patients: [
    { id: 1, name: '张三', idCard: '110101199001011234', phone: '13800138000', gender: '男', age: 35, createTime: '2024-01-15T08:30:00Z' },
    { id: 2, name: '李四', idCard: '110101199202025678', phone: '13900139000', gender: '女', age: 28, createTime: '2024-01-14T09:00:00Z' },
    { id: 3, name: '王五', idCard: '110101198503039012', phone: '13700137000', gender: '男', age: 45, createTime: '2024-01-13T10:15:00Z' },
  ],
  departments: [
    { id: 1, name: '内科', description: '内科诊室' },
    { id: 2, name: '外科', description: '外科诊室' },
    { id: 3, name: '儿科', description: '儿科诊室' },
    { id: 4, name: '妇科', description: '妇科诊室' },
  ],
  doctors: [
    { id: 1, name: '张医生', title: '主任医师', departmentId: 1 },
    { id: 2, name: '李医生', title: '副主任医师', departmentId: 1 },
    { id: 3, name: '王医生', title: '主治医师', departmentId: 2 },
    { id: 4, name: '赵医生', title: '主治医师', departmentId: 3 },
  ],
  registrations: [
    { id: 1, patientId: 1, departmentId: 1, doctorId: 1, registrationDate: '2024-01-15', timeSlot: '上午', status: 'PENDING', queueNumber: 1, createTime: '2024-01-15T08:30:00Z' },
    { id: 2, patientId: 2, departmentId: 1, doctorId: 2, registrationDate: '2024-01-15', timeSlot: '上午', status: 'PENDING', queueNumber: 2, createTime: '2024-01-15T08:45:00Z' },
    { id: 3, patientId: 3, departmentId: 1, doctorId: 1, registrationDate: '2024-01-15', timeSlot: '上午', status: 'PENDING', queueNumber: 3, createTime: '2024-01-15T09:00:00Z' },
  ],
  prescriptions: [
    { id: 1, patientId: 1, doctorId: 1, createTime: '2024-01-15T10:00:00Z', status: 'UNPAID' },
    { id: 2, patientId: 2, doctorId: 2, createTime: '2024-01-14T14:30:00Z', status: 'UNPAID' },
  ],
  prescriptionItems: [
    { id: 1, prescriptionId: 1, medicineId: 1, medicineName: '阿莫西林胶囊', dosage: '0.5g/次', frequency: '每日3次', quantity: 24 },
    { id: 2, prescriptionId: 1, medicineId: 2, medicineName: '布洛芬缓释片', dosage: '0.3g/次', frequency: '每日2次', quantity: 20 },
    { id: 3, prescriptionId: 2, medicineId: 3, medicineName: '云南白药气雾剂', dosage: '适量/次', frequency: '每日3次', quantity: 1 },
  ],
  medicines: [
    { id: 1, name: '阿莫西林胶囊', specification: '0.5g*24粒', price: 25.5, stock: 100 },
    { id: 2, name: '布洛芬缓释片', specification: '0.3g*20片', price: 18.8, stock: 100 },
    { id: 3, name: '维生素C片', specification: '100mg*100片', price: 8.5, stock: 200 },
    { id: 4, name: '感冒灵颗粒', specification: '10g*9袋', price: 15.0, stock: 150 },
  ],
  medicalRecords: [
    { id: 1, patientId: 1, doctorId: 1, content: '患者主诉咳嗽、发热3天。查体：体温38.5℃，咽部红肿，双肺呼吸音清。诊断：上呼吸道感染。', createTime: '2024-01-15T10:30:00Z', updateTime: '2024-01-15T10:30:00Z' },
    { id: 2, patientId: 2, doctorId: 2, content: '患者扭伤右踝1天。查体：右踝肿胀，压痛明显，活动受限。X线未见骨折。诊断：软组织损伤。', createTime: '2024-01-14T15:00:00Z', updateTime: '2024-01-14T15:00:00Z' },
    { id: 3, patientId: 3, doctorId: 1, content: '患者发现高血压1年，规律服药。查体：血压145/90mmHg，心率78次/分。诊断：高血压病2级。', createTime: '2024-01-13T11:00:00Z', updateTime: '2024-01-13T11:00:00Z' },
  ],
  bills: [
    { id: 1, patientId: 1, type: '诊疗费用', totalAmount: 150.0, status: 'UNPAID', createTime: '2024-01-15T10:00:00Z' },
    { id: 2, patientId: 2, type: '诊疗费用', totalAmount: 94.3, status: 'UNPAID', createTime: '2024-01-14T14:30:00Z' },
  ],
};

let nextId = {
  patients: 4,
  registrations: 4,
  prescriptions: 3,
  prescriptionItems: 4,
  medicalRecords: 4,
  bills: 3,
};

// 工具函数 - 统一响应格式
const success = (data) => ({ code: 200, message: 'success', data });
const error = (message) => ({ code: 500, message, data: null });

// ============ 患者 API ============
app.get('/api/patients', (req, res) => {
  res.json(success(database.patients));
});

app.get('/api/patients/:id', (req, res) => {
  const patient = database.patients.find(p => p.id === parseInt(req.params.id));
  patient ? res.json(success(patient)) : res.json(error('患者不存在'));
});

app.post('/api/patients', (req, res) => {
  const existing = database.patients.find(p => p.idCard === req.body.idCard);
  if (existing) {
    return res.json(error('该身份证号已存在'));
  }
  const newPatient = {
    id: nextId.patients++,
    ...req.body,
    createTime: new Date().toISOString(),
  };
  database.patients.push(newPatient);
  res.json(success(newPatient));
});

app.put('/api/patients/:id', (req, res) => {
  const index = database.patients.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.json(error('患者不存在'));
  database.patients[index] = { ...database.patients[index], ...req.body };
  res.json(success(database.patients[index]));
});

app.delete('/api/patients/:id', (req, res) => {
  const index = database.patients.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.json(error('患者不存在'));
  database.patients.splice(index, 1);
  res.json(success(null));
});

// ============ 科室 API ============
app.get('/api/departments', (req, res) => {
  res.json(success(database.departments));
});

app.get('/api/departments/:id', (req, res) => {
  const dept = database.departments.find(d => d.id === parseInt(req.params.id));
  dept ? res.json(success(dept)) : res.json(error('科室不存在'));
});

// ============ 医生 API ============
app.get('/api/doctors', (req, res) => {
  res.json(success(database.doctors));
});

app.get('/api/doctors/department/:departmentId', (req, res) => {
  const doctors = database.doctors.filter(d => d.departmentId === parseInt(req.params.departmentId));
  res.json(success(doctors));
});

app.get('/api/doctors/:id', (req, res) => {
  const doctor = database.doctors.find(d => d.id === parseInt(req.params.id));
  doctor ? res.json(success(doctor)) : res.json(error('医生不存在'));
});

// ============ 挂号 API ============
app.get('/api/registrations', (req, res) => {
  const registrationsWithNames = database.registrations.map(r => {
    const patient = database.patients.find(p => p.id === r.patientId);
    const department = database.departments.find(d => d.id === r.departmentId);
    const doctor = database.doctors.find(d => d.id === r.doctorId);
    return {
      ...r,
      patientName: patient?.name || '',
      departmentName: department?.name || '',
      doctorName: doctor?.name || '',
    };
  });
  res.json(success(registrationsWithNames));
});

app.get('/api/registrations/status/:status', (req, res) => {
  const registrations = database.registrations.filter(r => r.status === req.params.status);
  const registrationsWithNames = registrations.map(r => {
    const patient = database.patients.find(p => p.id === r.patientId);
    const department = database.departments.find(d => d.id === r.departmentId);
    const doctor = database.doctors.find(d => d.id === r.doctorId);
    return {
      ...r,
      patientName: patient?.name || '',
      departmentName: department?.name || '',
      doctorName: doctor?.name || '',
    };
  });
  res.json(success(registrationsWithNames));
});

app.post('/api/registrations', (req, res) => {
  const newRegistration = {
    id: nextId.registrations++,
    ...req.body,
    status: 'PENDING',
    queueNumber: database.registrations.filter(r => r.registrationDate === req.body.registrationDate).length + 1,
    createTime: new Date().toISOString(),
  };
  database.registrations.push(newRegistration);
  res.json(success(newRegistration));
});

app.put('/api/registrations/:id', (req, res) => {
  const index = database.registrations.findIndex(r => r.id === parseInt(req.params.id));
  if (index === -1) return res.json(error('挂号记录不存在'));
  database.registrations[index] = { ...database.registrations[index], ...req.body };
  res.json(success(database.registrations[index]));
});

app.delete('/api/registrations/:id', (req, res) => {
  const index = database.registrations.findIndex(r => r.id === parseInt(req.params.id));
  if (index === -1) return res.json(error('挂号记录不存在'));
  database.registrations.splice(index, 1);
  res.json(success(null));
});

// ============ 处方 API ============
app.get('/api/prescriptions', (req, res) => {
  const prescriptionsWithItems = database.prescriptions.map(p => {
    const items = database.prescriptionItems.filter(i => i.prescriptionId === p.id);
    return { ...p, items };
  });
  res.json(success(prescriptionsWithItems));
});

app.get('/api/prescriptions/patient/:patientId', (req, res) => {
  const prescriptions = database.prescriptions.filter(p => p.patientId === parseInt(req.params.patientId));
  const prescriptionsWithItems = prescriptions.map(p => {
    const items = database.prescriptionItems.filter(i => i.prescriptionId === p.id);
    return { ...p, items };
  });
  res.json(success(prescriptionsWithItems));
});

app.post('/api/prescriptions', (req, res) => {
  const { items, ...prescriptionData } = req.body;
  const newPrescription = {
    id: nextId.prescriptions++,
    ...prescriptionData,
    createTime: new Date().toISOString(),
    status: 'UNPAID',
  };
  database.prescriptions.push(newPrescription);
  
  if (items && items.length > 0) {
    items.forEach(item => {
      const newItem = {
        id: nextId.prescriptionItems++,
        prescriptionId: newPrescription.id,
        ...item,
      };
      database.prescriptionItems.push(newItem);
    });
  }
  
  res.json(success({ ...newPrescription, items }));
});

// ============ 药品 API ============
app.get('/api/medicines', (req, res) => {
  res.json(success(database.medicines));
});

app.get('/api/medicines/:id', (req, res) => {
  const medicine = database.medicines.find(m => m.id === parseInt(req.params.id));
  medicine ? res.json(success(medicine)) : res.json(error('药品不存在'));
});

// ============ 病历 API ============
app.get('/api/medicalRecords', (req, res) => {
  const recordsWithNames = database.medicalRecords.map(r => {
    const patient = database.patients.find(p => p.id === r.patientId);
    const doctor = database.doctors.find(d => d.id === r.doctorId);
    return {
      ...r,
      patientName: patient?.name || '',
      doctorName: doctor?.name || '',
    };
  });
  res.json(success(recordsWithNames));
});

app.get('/api/medicalRecords/patient/:patientId', (req, res) => {
  const records = database.medicalRecords.filter(r => r.patientId === parseInt(req.params.patientId));
  const recordsWithNames = records.map(r => {
    const patient = database.patients.find(p => p.id === r.patientId);
    const doctor = database.doctors.find(d => d.id === r.doctorId);
    return {
      ...r,
      patientName: patient?.name || '',
      doctorName: doctor?.name || '',
    };
  });
  res.json(success(recordsWithNames));
});

app.post('/api/medicalRecords', (req, res) => {
  const newRecord = {
    id: nextId.medicalRecords++,
    ...req.body,
    createTime: new Date().toISOString(),
    updateTime: new Date().toISOString(),
  };
  database.medicalRecords.push(newRecord);
  res.json(success(newRecord));
});

app.put('/api/medicalRecords/:id', (req, res) => {
  const index = database.medicalRecords.findIndex(r => r.id === parseInt(req.params.id));
  if (index === -1) return res.json(error('病历不存在'));
  database.medicalRecords[index] = { 
    ...database.medicalRecords[index], 
    ...req.body, 
    updateTime: new Date().toISOString() 
  };
  res.json(success(database.medicalRecords[index]));
});

app.delete('/api/medicalRecords/:id', (req, res) => {
  const index = database.medicalRecords.findIndex(r => r.id === parseInt(req.params.id));
  if (index === -1) return res.json(error('病历不存在'));
  database.medicalRecords.splice(index, 1);
  res.json(success(null));
});

// ============ 账单 API ============
app.get('/api/bills', (req, res) => {
  const billsWithNames = database.bills.map(b => {
    const patient = database.patients.find(p => p.id === b.patientId);
    return {
      ...b,
      patientName: patient?.name || '',
    };
  });
  res.json(success(billsWithNames));
});

app.get('/api/bills/unpaid/:patientId', (req, res) => {
  const bills = database.bills.filter(b => b.patientId === parseInt(req.params.patientId) && b.status === 'UNPAID');
  const billsWithNames = bills.map(b => {
    const patient = database.patients.find(p => p.id === b.patientId);
    return {
      ...b,
      patientName: patient?.name || '',
    };
  });
  res.json(success(billsWithNames));
});

app.post('/api/bills', (req, res) => {
  const newBill = {
    id: nextId.bills++,
    ...req.body,
    status: 'UNPAID',
    createTime: new Date().toISOString(),
  };
  database.bills.push(newBill);
  res.json(success(newBill));
});

app.put('/api/bills/:id/pay', (req, res) => {
  const index = database.bills.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) return res.json(error('账单不存在'));
  database.bills[index].status = 'PAID';
  res.json(success(null));
});

// 根路径 - 健康检查
app.get('/', (req, res) => {
  res.json({
    message: '医院管理系统后端服务运行正常',
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`
  ========================================
  🏥 医院管理系统后端服务已启动
  🚀 服务地址: http://localhost:${PORT}
  ========================================
  `);
});
