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
      const response = await axios.get('http://localhost:8080/api/registrations');
      setWaitingList(response.data.data.filter((r: Registration) => r.status === 'PENDING'));
    } catch (error) {
      console.error('加载挂号记录失败:', error);
    }
  };

  const loadDepartments = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/departments');
      setDepartments(response.data.data);
    } catch (error) {
      console.error('加载科室失败:', error);
    }
  };

  const handleTriage = async (id: number, departmentId: number) => {
    setLoading(true);
    try {
      await axios.put(`http://localhost:8080/api/registrations/${id}`, {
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

  return (
    <div>
      <h2 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '32px', color: '#1f2937' }}>
        分诊台
      </h2>

      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f9fafb' }}>
              <tr>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  排队号
                </th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  患者姓名
                </th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  就诊科室
                </th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  预约时间
                </th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  状态
                </th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  操作
                </th>
              </tr>
            </thead>
            <tbody style={{ borderTop: '1px solid #e5e7eb' }}>
              {waitingList.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '48px', textAlign: 'center', color: '#9ca3af' }}>
                    暂无待分诊患者
                  </td>
                </tr>
              ) : (
                waitingList.map((patient, index) => (
                  <tr key={patient.id} style={{
                    borderBottom: '1px solid #e5e7eb',
                    background: patient.status === 'TRIAGED' ? '#f0fdf4' : 'white'
                  }}>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#111827' }}>
                      {patient.queueNumber || index + 1}
                    </td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#111827', fontWeight: '500' }}>
                      {patient.patientName}
                    </td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#4b5563' }}>
                      {patient.departmentName}
                    </td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#4b5563' }}>
                      {patient.registrationDate} {patient.timeSlot}
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '9999px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: patient.status === 'PENDING' ? '#fef3c7' : '#dcfce7',
                        color: patient.status === 'PENDING' ? '#92400e' : '#166534'
                      }}>
                        {patient.status === 'PENDING' ? '待分诊' : '已分诊'}
                      </span>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      {patient.status === 'PENDING' && (
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <select
                            id={`dept-${patient.id}`}
                            style={{
                              padding: '6px 12px',
                              border: '1px solid #d1d5db',
                              borderRadius: '6px',
                              fontSize: '14px'
                            }}
                          >
                            <option value={patient.departmentId}>{patient.departmentName}</option>
                            {departments.map(dept => dept.id !== patient.departmentId && (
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
                              background: loading ? '#9ca3af' : '#1e88e5',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '14px',
                              cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                          >
                            {loading ? '处理中...' : '分诊'}
                          </button>
                        </div>
                      )}
                      {patient.status === 'TRIAGED' && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#166534' }}>
                          ✓ 已完成
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Triage;
