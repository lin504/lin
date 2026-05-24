import { useState, useEffect } from 'react';
import axios from 'axios';

interface MedicalRecord {
  id: number;
  patientId: number;
  doctorId: number;
  content: string;
  createTime: string;
  updateTime: string;
  patientName: string;
  doctorName: string;
}

const MedicalRecords = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/medicalRecords');
      setRecords(response.data.data);
    } catch (error) {
      console.error('加载病历失败:', error);
    }
  };

  const filteredRecords = records.filter((r) =>
    r.patientName.includes(searchTerm) || (r.content && r.content.includes(searchTerm))
  );

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>
          病历档案
        </h2>
        <div style={{ position: 'relative', width: '320px' }}>
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '18px' }}>
            🔍
          </span>
          <input
            type="text"
            placeholder="搜索患者姓名或病历内容..."
            style={{
              width: '100%',
              padding: '10px 12px 10px 40px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px'
            }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        {filteredRecords.length === 0 ? (
          <div style={{
            gridColumn: '1 / -1',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            padding: '48px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>📄</div>
            <p style={{ color: '#9ca3af', fontSize: '18px', margin: 0 }}>
              {searchTerm ? '未找到相关病历' : '暂无病历记录'}
            </p>
          </div>
        ) : (
          filteredRecords.map((record) => (
            <div key={record.id} style={{
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              padding: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: '#eff6ff',
                    borderRadius: '9999px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px'
                  }}>
                    👤
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '600', fontSize: '18px', margin: '0 0 4px 0' }}>
                      {record.patientName}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                      {new Date(record.createTime).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <span style={{ fontSize: '24px' }}>📄</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#6b7280', fontSize: '14px' }}>
                    接诊医生
                  </span>
                  <span style={{ color: '#374151' }}>
                    {record.doctorName}
                  </span>
                </div>
                <div style={{ paddingTop: '8px', borderTop: '1px solid #e5e7eb', marginTop: '8px' }}>
                  <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 4px 0' }}>
                    病历摘要
                  </p>
                  <p style={{ color: '#374151', fontWeight: '500', margin: 0, fontSize: '14px' }}>
                    {record.content && record.content.length > 100
                      ? record.content.substring(0, 100) + '...'
                      : record.content || '暂无内容'
                    }
                  </p>
                </div>
              </div>

              <button style={{
                width: '100%',
                marginTop: '16px',
                padding: '8px 16px',
                border: '1px solid #1e88e5',
                color: '#1e88e5',
                background: 'white',
                borderRadius: '6px',
                fontSize: '14px',
                cursor: 'pointer'
              }}>
                查看详情
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MedicalRecords;
