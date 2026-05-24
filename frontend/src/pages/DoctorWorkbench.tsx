
import { useState } from 'react';

const DoctorWorkbench = () => {
  const [currentPatient, setCurrentPatient] = useState<any>(null);
  const [medicalRecord, setMedicalRecord] = useState('');
  const [prescriptions, setPrescriptions] = useState<Array<{ name: string; dosage: string; frequency: string }>>([]);
  const [newPrescription, setNewPrescription] = useState({ name: '', dosage: '', frequency: '' });

  const queue = [
    { id: 1, name: '张三', age: 35, gender: '男', status: 'waiting' },
    { id: 2, name: '李四', age: 28, gender: '女', status: 'waiting' },
    { id: 3, name: '王五', age: 45, gender: '男', status: 'waiting' },
  ];

  const handleCallPatient = (patient: any) => {
    setCurrentPatient(patient);
  };

  const handleAddPrescription = () => {
    if (newPrescription.name) {
      setPrescriptions([...prescriptions, newPrescription]);
      setNewPrescription({ name: '', dosage: '', frequency: '' });
    }
  };

  const handleCompleteVisit = () => {
    alert('就诊完成！');
    setCurrentPatient(null);
    setMedicalRecord('');
    setPrescriptions([]);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '24px' }}>
      <div>
        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>叫号队列</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {queue.map((patient) => (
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
                      👤
                    </div>
                    <div>
                      <p style={{ fontWeight: '500', margin: 0 }}>{patient.name}</p>
                      <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>{patient.gender} · {patient.age}岁</p>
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
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {currentPatient ? (
          <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 4px 0' }}>{currentPatient.name}</h3>
                <p style={{ color: '#6b7280', margin: 0 }}>{currentPatient.gender} · {currentPatient.age}岁</p>
              </div>
              <button
                onClick={handleCompleteVisit}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  background: '#22c55e',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                <span>✓</span>
                完成就诊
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
                      <p style={{ fontWeight: '500', margin: '0 0 4px 0' }}>{p.name}</p>
                      <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>{p.dosage} · {p.frequency}</p>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                  <input
                    type="text"
                    placeholder="药品名称"
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    value={newPrescription.name}
                    onChange={(e) => setNewPrescription({ ...newPrescription, name: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="剂量"
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    value={newPrescription.dosage}
                    onChange={(e) => setNewPrescription({ ...newPrescription, dosage: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="用法"
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    value={newPrescription.frequency}
                    onChange={(e) => setNewPrescription({ ...newPrescription, frequency: e.target.value })}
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
