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

interface Department {
  id: number;
  name: string;
}

const Triage = () => {
  const [waitingList, setWaitingList] = useState<Registration[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadRegistrations();
    loadDepartments();
  }, []);

  const loadRegistrations = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/registrations');
      const pendingList = response.data.data.filter((r: Registration) => r.status === 'PENDING');
      const triagedList = response.data.data.filter((r: Registration) => r.status === 'TRIAGED');
      setWaitingList([...pendingList, ...triagedList]);
    } catch (error) {
      console.error('加载挂号记录失败:', error);
    }
  };

  const loadDepartments = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/departments');
      setDepartments(response.data.data);
    } catch (error) {
      console.error('加载科室失败:', error);
    }
  };

  const handleTriage = async (id: number, departmentId: number) => {
    setLoading(true);
    try {
      await axios.put(`http://localhost:8081/api/registrations/${id}`, {
        status: 'TRIAGED'
      });
      alert('分诊成功！');
      loadRegistrations();
    } catch (error) {
      console.error('分诊失败:', error);
      alert('分诊失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const pendingPatients = waitingList.filter(r => r.status === 'PENDING');
  const triagedPatients = waitingList.filter(r => r.status === 'TRIAGED');

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '30px', fontWeight: 'bold', margin: 0, color: '#1f2937' }}>
          分诊台
        </h2>
        <button
          onClick={loadRegistrations}
          style={{ padding: '8px 16px', border: '1px solid #d1d5db', background: 'white', borderRadius: '6px', fontSize: '14px', cursor: 'pointer' }}
        >
          🔄 刷新
        </button>
      </div>

      {pendingPatients.length > 0 && (
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '600', color: '#374151' }}>
            📋 待分诊
          </h3>
          <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
            {pendingPatients.map((patient, index) => (
              <div key={patient.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 0',
                borderBottom: '1px solid #eee'
              }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>
                    {patient.patientName} - {patient.departmentName}
                  </div>
                  <div style={{ color: '#666', fontSize: '14px' }}>
                    {patient.registrationDate} {patient.timeSlot}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <select
                    id={`dept-${patient.id}`}
                    style={{ padding: '6px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                    defaultValue={patient.departmentId}
                  >
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      const select = document.getElementById(`dept-${patient.id}`) as HTMLSelectElement;
                      handleTriage(patient.id, parseInt(select.value));
                    }}
                    disabled={loading}
                    style={{
                      padding: '6px 12px',
                      background: loading ? '#9ca3af' : '#1E88E5',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      fontWeight: '500'
                    }}
                  >
                    {loading ? '处理中...' : '✓ 分诊'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {triagedPatients.length > 0 && (
        <div>
          <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '600', color: '#166534' }}>
            ✓ 已分诊（等待叫号）
          </h3>
          <div style={{ background: '#f0fdf4', borderRadius: '8px', padding: '24px' }}>
            {triagedPatients.map((patient) => (
              <div key={patient.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: '1px solid #bbf7d0'
              }}>
                <div style={{ fontWeight: 'bold', color: '#166534' }}>
                  {patient.patientName} - {patient.departmentName}
                </div>
                <span style={{
                  padding: '4px 12px',
                  background: '#bbf7d0',
                  color: '#166534',
                  borderRadius: '9999px',
                  fontSize: '12px'
                }}>
                  已分诊
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {waitingList.length === 0 && (
        <div style={{ background: 'white', borderRadius: '8px', padding: '48px', textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🏥</div>
          <p style={{ color: '#9ca3af', fontSize: '18px', margin: 0 }}>
            暂无待分诊患者
          </p>
        </div>
      )}
    </div>
  );
};

export default Triage;
