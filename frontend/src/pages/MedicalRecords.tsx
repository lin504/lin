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

interface PrescriptionItem {
  id: number;
  prescriptionId: number;
  medicineId: number;
  medicineName: string;
  dosage: string;
  frequency: string;
  quantity: number;
}

interface Prescription {
  id: number;
  patientId: number;
  doctorId: number;
  createTime: string;
  status: string;
  items: PrescriptionItem[];
}

const MedicalRecords = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/medicalRecords');
      setRecords(response.data.data);
    } catch (error) {
      console.error('加载病历失败:', error);
    }
  };

  const handleViewDetail = async (record: MedicalRecord) => {
    setSelectedRecord(record);
    setShowDetailModal(true);
    
    // 加载该患者的处方信息
    try {
      const response = await axios.get(`http://localhost:8081/api/prescriptions/patient/${record.patientId}`);
      setPrescriptions(response.data.data || []);
    } catch (error) {
      console.error('加载处方失败:', error);
      setPrescriptions([]);
    }
  };

  const handleDelete = async (id: number) => {
    // 先显示确认对话框
    const confirmed = window.confirm('确定要删除这条病历吗？此操作不可恢复。');
    
    // 只有在用户点击确定后才执行删除
    if (confirmed) {
      setDeletingId(id);
      try {
        await axios.delete(`http://localhost:8081/api/medicalRecords/${id}`);
        await loadRecords();
        alert('删除成功！');
      } catch (error) {
        console.error('删除病历失败:', error);
        alert('删除失败，请重试');
      } finally {
        setDeletingId(null);
      }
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

              <div style={{
                display: 'flex',
                gap: '8px',
                marginTop: '16px'
              }}>
                <button
                  onClick={() => handleViewDetail(record)}
                  style={{
                  flex: 1,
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
                <button
                  onClick={() => handleDelete(record.id)}
                  disabled={deletingId === record.id}
                  style={{
                    flex: 1,
                    padding: '8px 16px',
                    border: '1px solid #ef4444',
                    color: '#ef4444',
                    background: deletingId === record.id ? '#fef2f2' : 'white',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: deletingId === record.id ? 'not-allowed' : 'pointer',
                    opacity: deletingId === record.id ? 0.6 : 1
                  }}
                >
                  {deletingId === record.id ? '删除中...' : '删除'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 详情弹窗 */}
      {showDetailModal && selectedRecord && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            width: '90%',
            maxWidth: '800px',
            maxHeight: '90vh',
            overflow: 'auto',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'
          }}>
            {/* 弹窗头部 */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '20px 24px',
              borderBottom: '1px solid #e5e7eb'
            }}>
              <div>
                <h2 style={{ fontSize: '22px', fontWeight: 'bold', margin: 0, color: '#1f2937' }}>
                  病历详情
                </h2>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: '4px 0 0 0' }}>
                  {selectedRecord.patientName} · {new Date(selectedRecord.createTime).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                style={{
                  width: '32px',
                  height: '32px',
                  border: 'none',
                  background: '#f3f4f6',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '18px'
                }}
              >
                ✕
              </button>
            </div>

            {/* 弹窗内容 */}
            <div style={{ padding: '24px' }}>
              {/* 基本信息 */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                marginBottom: '24px',
                padding: '16px',
                background: '#f9fafb',
                borderRadius: '8px'
              }}>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '14px' }}>患者姓名</span>
                  <p style={{ fontWeight: '600', fontSize: '16px', margin: '4px 0 0 0' }}>
                    {selectedRecord.patientName}
                  </p>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '14px' }}>接诊医生</span>
                  <p style={{ fontWeight: '600', fontSize: '16px', margin: '4px 0 0 0' }}>
                    {selectedRecord.doctorName}
                  </p>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '14px' }}>创建时间</span>
                  <p style={{ fontSize: '16px', margin: '4px 0 0 0' }}>
                    {new Date(selectedRecord.createTime).toLocaleString()}
                  </p>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '14px' }}>更新时间</span>
                  <p style={{ fontSize: '16px', margin: '4px 0 0 0' }}>
                    {new Date(selectedRecord.updateTime).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* 病历内容 */}
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', margin: '0 0 12px 0', color: '#1f2937' }}>
                  📋 病历内容
                </h3>
                <div style={{
                  padding: '16px',
                  background: '#fffbeb',
                  border: '1px solid #fbbf24',
                  borderRadius: '8px',
                  whiteSpace: 'pre-wrap',
                  lineHeight: '1.6'
                }}>
                  {selectedRecord.content || '暂无病历内容'}
                </div>
              </div>

              {/* 处方（开药）内容 */}
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', margin: '0 0 12px 0', color: '#1f2937' }}>
                  💊 处方（开药）
                </h3>
                
                {prescriptions.length === 0 ? (
                  <div style={{
                    padding: '32px',
                    textAlign: 'center',
                    color: '#9ca3af',
                    background: '#f9fafb',
                    borderRadius: '8px'
                  }}>
                    暂无处方记录
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {prescriptions.map((prescription, index) => (
                      <div key={prescription.id} style={{
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        overflow: 'hidden'
                      }}>
                        {/* 处方头部 */}
                        <div style={{
                          padding: '12px 16px',
                          background: '#eff6ff',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}>
                          <span style={{ fontWeight: '600', color: '#1e40af' }}>
                            处方 #{index + 1}
                          </span>
                          <span style={{ fontSize: '14px', color: '#6b7280' }}>
                            {new Date(prescription.createTime).toLocaleString()}
                          </span>
                        </div>
                        
                        {/* 药品列表 */}
                        <div style={{ padding: '16px' }}>
                          {prescription.items && prescription.items.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                              {prescription.items.map((item) => (
                                <div key={item.id} style={{
                                  padding: '12px',
                                  background: '#f9fafb',
                                  borderRadius: '6px',
                                  border: '1px solid #e5e7eb'
                                }}>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ flex: 1 }}>
                                      <p style={{ fontWeight: '600', fontSize: '16px', margin: '0 0 4px 0', color: '#1f2937' }}>
                                        {item.medicineName}
                                      </p>
                                      <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: '#6b7280' }}>
                                        <span>剂量：{item.dosage || '-'}</span>
                                        <span>频次：{item.frequency || '-'}</span>
                                        <span>数量：{item.quantity}盒</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p style={{ color: '#9ca3af', margin: 0 }}>无药品</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 弹窗底部 */}
            <div style={{
              padding: '16px 24px',
              borderTop: '1px solid #e5e7eb',
              display: 'flex',
              justifyContent: 'flex-end'
            }}>
              <button
                onClick={() => setShowDetailModal(false)}
                style={{
                  padding: '10px 24px',
                  background: '#1e88e5',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicalRecords;
