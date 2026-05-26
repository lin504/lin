import { useState, useEffect } from 'react';
import axios from 'axios';

interface Patient {
  id?: number;
  name: string;
  idCard: string;
  phone: string;
  gender?: string;
  age?: number;
}

interface Department {
  id: number;
  name: string;
}

interface Doctor {
  id: number;
  name: string;
  title: string;
}

const Registration = () => {
  const [step, setStep] = useState(1);
  const [patientForm, setPatientForm] = useState<Patient>({
    name: '',
    idCard: '',
    phone: '',
    gender: '',
    age: 0,
  });
  const [registrationForm, setRegistrationForm] = useState({
    patientId: 0,
    departmentId: 0,
    doctorId: 0,
    registrationDate: new Date().toISOString().split('T')[0],
    timeSlot: '上午',
  });
  const [departments, setDepartments] = useState<Department[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);

  // 初始化数据
  useEffect(() => {
    loadDepartments();
    loadPatients();
  }, []);

  const loadDepartments = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/departments');
      setDepartments(response.data.data);
    } catch (error) {
      console.error('加载科室失败:', error);
    }
  };

  const loadPatients = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/patients');
      setPatients(response.data.data);
    } catch (error) {
      console.error('加载患者失败:', error);
    }
  };

  const handleDepartmentChange = async (departmentId: number) => {
    setRegistrationForm({ ...registrationForm, departmentId, doctorId: 0 });
    if (departmentId) {
      try {
        const response = await axios.get(`http://localhost:8081/api/doctors/department/${departmentId}`);
        setDoctors(response.data.data);
      } catch (error) {
        console.error('加载医生失败:', error);
      }
    }
  };

  const handlePatientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8081/api/patients', patientForm);
      const newPatient = response.data.data;
      setRegistrationForm({ ...registrationForm, patientId: newPatient.id });
      setStep(2);
      loadPatients();
      alert('患者信息保存成功！');
    } catch (error) {
      console.error('保存患者信息失败:', error);
      alert('保存失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectExistingPatient = (patientId: number) => {
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
      setPatientForm(patient);
      setRegistrationForm({ ...registrationForm, patientId: patient.id! });
      setStep(2);
    }
  };

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8081/api/registrations', registrationForm);
      alert('挂号成功！');
      setStep(1);
      setPatientForm({ name: '', idCard: '', phone: '', gender: '', age: 0 });
      setRegistrationForm({
        patientId: 0,
        departmentId: 0,
        doctorId: 0,
        registrationDate: new Date().toISOString().split('T')[0],
        timeSlot: '上午',
      });
    } catch (error) {
      console.error('挂号失败:', error);
      alert('挂号失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '672px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '32px', color: '#1f2937' }}>
        患者挂号
      </h2>

      <div style={{ display: 'flex', marginBottom: '32px', justifyContent: 'center' }}>
        {[1, 2].map((s) => (
          <div key={s} style={{ flex: 1, textAlign: 'center', maxWidth: '200px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '40px',
              height: '40px',
              borderRadius: '9999px', marginBottom: '8px', background: s <= step ? '#1e88e5' : '#e5e7eb',
              color: s <= step ? 'white' : '#6b7280',
              fontWeight: 'bold'
            }}>
              {s}
            </div>
            <p style={{ margin: 0, fontSize: '14px', color: s <= step ? '#1e88e5' : '#9ca3af' }}>
              {s === 1 ? '患者信息' : '选择号源'}
            </p>
          </div>
        ))}
      </div>

      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '32px' }}>
        {step === 1 && (
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '24px' }}>
              选择患者或添加新患者
            </h3>

            {/* 选择现有患者 */}
            {patients.length > 0 && (
              <div style={{ marginBottom: '24px', padding: '16px', background: '#f3f4f6', borderRadius: '8px' }}>
                <p style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '12px' }}>
                  快速选择：
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {patients.slice(0, 5).map(patient => (
                    <button
                      key={patient.id}
                      onClick={() => handleSelectExistingPatient(patient.id!)}
                      style={{
                        padding: '8px 16px',
                        background: 'white',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}
                    >
                      {patient.name} - {patient.idCard.slice(-4)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handlePatientSubmit}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                    姓名 *
                  </label>
                  <input
                    type="text"
                    required
                    style={{
                      width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    value={patientForm.name}
                    onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                      身份证号 *
                    </label>
                    <input
                      type="text"
                      required
                      style={{
                        width: '100%', padding: '8px 12px', border: '1px solid #d1d5db',
                        borderRadius: '6px', fontSize: '14px'
                      }}
                      value={patientForm.idCard}
                      onChange={(e) => setPatientForm({ ...patientForm, idCard: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                      联系电话 *
                    </label>
                    <input
                      type="tel"
                      required
                      style={{
                        width: '100%', padding: '8px 12px', border: '1px solid #d1d5db',
                        borderRadius: '6px', fontSize: '14px'
                      }}
                      value={patientForm.phone}
                      onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                      性别
                    </label>
                    <select
                      style={{
                        width: '100%', padding: '8px 12px', border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                      value={patientForm.gender}
                      onChange={(e) => setPatientForm({ ...patientForm, gender: e.target.value })}
                    >
                      <option value="">请选择</option>
                      <option value="男">男</option>
                      <option value="女">女</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                      年龄
                    </label>
                    <input
                      type="number"
                      style={{
                        width: '100%', padding: '8px 12px', border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                      value={patientForm.age || ''}
                      onChange={(e) => setPatientForm({ ...patientForm, age: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                </div>
                <div style={{ paddingTop: '16px' }}>
                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width: '100%',
                      padding: '12px 24px',
                      background: loading ? '#9ca3af' : '#1e88e5',
                      color: 'white', border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {loading ? '处理中...' : '下一步'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleRegistrationSubmit}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '24px' }}>
              选择就诊信息
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '16px', background: '#f3f4f6', borderRadius: '6px', marginBottom: '16px' }}>
                <p style={{ fontSize: '14px', color: '#4b5563', margin: 0 }}>患者：{patientForm.name}</p>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                  就诊科室 *
                </label>
                <select
                  required
                  style={{
                    width: '100%', padding: '8px 12px', border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}
                  value={registrationForm.departmentId}
                  onChange={(e) => handleDepartmentChange(parseInt(e.target.value))}
                >
                  <option value={0}>请选择科室</option>
                  {departments.map(dept => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                  就诊医生
                </label>
                <select
                  style={{
                    width: '100%', padding: '8px 12px', border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}
                  value={registrationForm.doctorId}
                  onChange={(e) => setRegistrationForm({ ...registrationForm, doctorId: parseInt(e.target.value) })}
                >
                  <option value={0}>请选择医生</option>
                  {doctors.map(doc => (
                    <option key={doc.id} value={doc.id}>{doc.name} - {doc.title}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                    就诊日期 *
                  </label>
                  <input
                    type="date"
                    required
                    style={{
                      width: '100%', padding: '8px 12px', border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    value={registrationForm.registrationDate}
                    onChange={(e) => setRegistrationForm({ ...registrationForm, registrationDate: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                    时间段
                  </label>
                  <select
                    style={{
                      width: '100%', padding: '8px 12px', border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    value={registrationForm.timeSlot}
                    onChange={(e) => setRegistrationForm({ ...registrationForm, timeSlot: e.target.value })}
                  >
                    <option value="上午">上午</option>
                    <option value="下午">下午</option>
                  </select>
                </div>
              </div>
              <div style={{ paddingTop: '16px', display: 'flex', gap: '16px' }}>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  style={{
                    flex: 1,
                    padding: '12px 24px',
                    background: '#e5e7eb',
                    color: '#374151',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  上一步
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    flex: 1,
                    padding: '12px 24px',
                    background: loading ? '#9ca3af' : '#1e88e5',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: loading ? 'not-allowed' : 'pointer'
                  }}
                >
                  {loading ? '处理中...' : '确认挂号'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Registration;
