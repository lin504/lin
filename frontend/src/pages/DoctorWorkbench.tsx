
import { useState, useEffect } from 'react';
import axios from 'axios';

interface Registration {
  id: number;
  patientId: number;
  departmentId: number;
  doctorId: number;
  registrationDate: string;
  timeSlot: string;
  status: string;
  queueNumber: number;
  patientName: string;
  departmentName: string;
  doctorName: string;
}

interface Medicine {
  id: number;
  name: string;
  specification: string;
  price: number;
  stock: number;
}

const DoctorWorkbench = () => {
  const [queue, setQueue] = useState<Registration[]>([]);
  const [currentPatient, setCurrentPatient] = useState<Registration | null>(null);
  const [medicalRecord, setMedicalRecord] = useState('');
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [prescriptions, setPrescriptions] = useState<Array<{ medicineId: number; medicineName: string; dosage: string; frequency: string; quantity: number; price: number }>>([]);
  const [newPrescription, setNewPrescription] = useState({ medicineId: 0, medicineName: '', dosage: '', frequency: '', quantity: 1, price: 0 });
  const [loading, setLoading] = useState(false);

  // 预设剂量选项
  const dosageOptions = [
    '1片', '2片', '3片', '1粒', '2粒', '3粒',
    '10ml', '20ml', '50ml',
    '1包', '2包',
    '1勺', '2勺',
    '遵医嘱'
  ];

  // 预设用法选项
  const frequencyOptions = [
    '每日1次', '每日2次', '每日3次',
    '饭前服用', '饭后服用',
    '早晚各1次',
    '需要时服用',
    '遵医嘱'
  ];

  useEffect(() => {
    loadQueue();
    loadMedicines();
  }, []);

  const loadQueue = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/registrations');
      const triagedPatients = response.data.data.filter((r: Registration) => r.status === 'TRIAGED');
      setQueue(triagedPatients);
    } catch (error) {
      console.error('加载叫号队列失败:', error);
    }
  };

  const loadMedicines = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/medicines');
      setMedicines(response.data.data || []);
    } catch (error) {
      console.error('加载药品列表失败:', error);
    }
  };

  const handleCallPatient = (patient: Registration) => {
    setCurrentPatient(patient);
  };

  const handleMedicineSelect = (medicineId: string) => {
    const medicine = medicines.find(m => m.id === parseInt(medicineId));
    if (medicine) {
      setNewPrescription({
        ...newPrescription,
        medicineId: medicine.id,
        medicineName: medicine.name,
        price: medicine.price
      });
    }
  };

  const handleAddPrescription = () => {
    if (newPrescription.medicineId > 0) {
      setPrescriptions([...prescriptions, newPrescription]);
      setNewPrescription({ medicineId: 0, medicineName: '', dosage: '', frequency: '', quantity: 1, price: 0 });
    }
  };

  const handleCompleteVisit = async () => {
    if (!currentPatient) return;
    setLoading(true);
    try {
      if (medicalRecord) {
        await axios.post('http://localhost:8081/api/medicalRecords', {
          patientId: currentPatient.patientId,
          doctorId: currentPatient.doctorId || 1,
          content: medicalRecord
        });
      }

      if (prescriptions.length > 0) {
        await axios.post('http://localhost:8081/api/prescriptions', {
          patientId: currentPatient.patientId,
          doctorId: currentPatient.doctorId || 1,
          items: prescriptions.map(p => ({
            medicineId: p.medicineId,
            medicineName: p.medicineName,
            dosage: p.dosage,
            frequency: p.frequency,
            quantity: p.quantity
          }))
        });

        // 根据药品价格和数量计算总费用
        const totalAmount = prescriptions.reduce((sum, p) => sum + (p.price * p.quantity), 0);
        await axios.post('http://localhost:8081/api/bills', {
          patientId: currentPatient.patientId,
          type: '药品费用',
          totalAmount: totalAmount
        });
      }

      await axios.put(`http://localhost:8081/api/registrations/${currentPatient.id}`, {
        status: 'COMPLETED'
      });

      alert('就诊完成！');
      setCurrentPatient(null);
      setMedicalRecord('');
      setPrescriptions([]);
      loadQueue();
    } catch (error) {
      console.error('完成就诊失败:', error);
      alert('操作失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '24px' }}>
      <div>
        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>叫号队列</h3>
            <button
              onClick={loadQueue}
              style={{
                padding: '6px 12px',
                border: '1px solid #d1d5db',
                background: 'white',
                borderRadius: '6px',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              刷新
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {queue.length === 0 ? (
              <div style={{ padding: '48px', textAlign: 'center', color: '#9ca3af' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>⏳</div>
                暂无待诊患者
              </div>
            ) : (
              queue.map((patient) => (
                <div
                  key={patient.id}
                  onClick={() => handleCallPatient(patient)}
                  style={{
                    padding: '16px',
                    borderRadius: '8px',
                    border: `2px solid ${currentPatient?.id === patient.id ? '#1E88E5' : '#e5e7eb'}`,
                    background: currentPatient?.id === patient.id ? '#eff6ff' : 'white',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '9999px',
                        background: '#f3f4f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px'
                      }}>
                        {patient.queueNumber}
                      </div>
                      <div>
                        <p style={{ fontWeight: '500', margin: 0 }}>{patient.patientName}</p>
                        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                          {patient.departmentName} · {patient.timeSlot}
                        </p>
                      </div>
                    </div>
                    {currentPatient?.id === patient.id ? (
                      <span style={{ color: '#1E88E5', fontSize: '14px', fontWeight: '500' }}>就诊中</span>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCallPatient(patient);
                        }}
                        style={{
                          padding: '6px 12px',
                          background: '#1E88E5',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          fontSize: '14px',
                          cursor: 'pointer'
                        }}
                      >
                        叫号
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {currentPatient ? (
          <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 4px 0' }}>{currentPatient.patientName}</h3>
                <p style={{ color: '#6b7280', margin: 0 }}>
                  {currentPatient.departmentName} · 排队号 {currentPatient.queueNumber}
                </p>
              </div>
              <button
                onClick={handleCompleteVisit}
                disabled={loading}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  background: loading ? '#9ca3af' : '#22c55e',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                <span>✓</span>
                {loading ? '处理中...' : '完成就诊'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                  📄 病历
                </label>
                <textarea
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    resize: 'vertical',
                    minHeight: '160px',
                    fontSize: '14px'
                  }}
                  value={medicalRecord}
                  onChange={(e) => setMedicalRecord(e.target.value)}
                  placeholder="请输入病历内容..."
                />
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>
                    💊 处方
                  </label>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '12px' }}>
                  {prescriptions.map((p, i) => (
                    <div key={i} style={{ padding: '12px', background: '#f3f4f6', borderRadius: '6px' }}>
                      <p style={{ fontWeight: '500', margin: '0 0 4px 0' }}>{p.medicineName}</p>
                      <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>{p.dosage} · {p.frequency} · {p.quantity}盒</p>
                      <p style={{ fontSize: '14px', color: '#1E88E5', margin: '4px 0 0 0', fontWeight: '500' }}>
                        单价: ¥{p.price.toFixed(2)} × {p.quantity} = ¥{(p.price * p.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                  {prescriptions.length > 0 && (
                    <div style={{ padding: '12px', background: '#eff6ff', borderRadius: '6px', border: '1px solid #1E88E5' }}>
                      <p style={{ fontWeight: '600', margin: 0, color: '#1E40AF' }}>
                        预计总费用: ¥{prescriptions.reduce((sum, p) => sum + (p.price * p.quantity), 0).toFixed(2)}
                      </p>
                    </div>
                  )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 80px', gap: '12px', marginBottom: '12px' }}>
                  <select
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      background: 'white'
                    }}
                    value={newPrescription.medicineId || ''}
                    onChange={(e) => handleMedicineSelect(e.target.value)}
                  >
                    <option value="">选择药品</option>
                    {medicines.map((medicine) => (
                      <option key={medicine.id} value={medicine.id}>
                        {medicine.name} ({medicine.specification})
                      </option>
                    ))}
                  </select>
                  <select
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      background: 'white'
                    }}
                    value={newPrescription.dosage}
                    onChange={(e) => setNewPrescription({ ...newPrescription, dosage: e.target.value })}
                  >
                    <option value="">选择剂量</option>
                    {dosageOptions.map((dosage, i) => (
                      <option key={i} value={dosage}>{dosage}</option>
                    ))}
                  </select>
                  <select
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      background: 'white'
                    }}
                    value={newPrescription.frequency}
                    onChange={(e) => setNewPrescription({ ...newPrescription, frequency: e.target.value })}
                  >
                    <option value="">选择用法</option>
                    {frequencyOptions.map((freq, i) => (
                      <option key={i} value={freq}>{freq}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="1"
                    placeholder="数量"
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    value={newPrescription.quantity}
                    onChange={(e) => setNewPrescription({ ...newPrescription, quantity: parseInt(e.target.value) || 1 })}
                  />
                </div>
                <button
                  onClick={handleAddPrescription}
                  style={{
                    width: '100%',
                    padding: '10px 20px',
                    border: '2px dashed #d1d5db',
                    background: 'white',
                    color: '#6b7280',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  + 添加药品
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '48px', textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🩺</div>
            <p style={{ color: '#6b7280', fontSize: '18px', margin: 0 }}>请选择患者开始就诊</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorWorkbench;
