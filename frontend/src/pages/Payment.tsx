
import { useState } from 'react';

const Payment = () => {
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  const unpaidList = [
    {
      id: 1,
      name: '张三',
      items: [
        { name: '挂号费', amount: 50 },
        { name: '诊疗费', amount: 100 },
      ],
    },
    {
      id: 2,
      name: '李四',
      items: [
        { name: '挂号费', amount: 50 },
        { name: '阿莫西林胶囊', amount: 25.5 },
        { name: '布洛芬缓释片', amount: 18.8 },
      ],
    },
  ];

  const handlePay = (patient: any) => {
    setSelectedPatient(patient);
  };

  const confirmPayment = () => {
    alert('支付成功！');
    setSelectedPatient(null);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '32px', color: '#1f2937' }}>待缴费列表</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {unpaidList.map((patient) => (
            <div key={patient.id} style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>{patient.name}</h3>
                <button
                  onClick={() => handlePay(patient)}
                  style={{
                    padding: '10px 20px',
                    background: '#1E88E5',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  去缴费
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {patient.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', color: '#4b5563' }}>
                    <span>{item.name}</span>
                    <span>¥{item.amount.toFixed(2)}</span>
                  </div>
                ))}
                <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontWeight: '600' }}>
                  <span>合计</span>
                  <span style={{ fontSize: '18px' }}>
                    ¥{patient.items.reduce((sum: number, item: any) => sum + item.amount, 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '32px', color: '#1f2937' }}>缴费窗口</h2>
        {selectedPatient ? (
          <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: '#eff6ff',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px'
              }}>
                🧾
              </div>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 4px 0' }}>{selectedPatient.name}</h3>
                <p style={{ color: '#6b7280', margin: 0 }}>缴费清单</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              {selectedPatient.items.map((item: any, i: number) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: i < selectedPatient.items.length - 1 ? '1px solid #e5e7eb' : 'none' }}>
                  <span style={{ color: '#4b5563' }}>{item.name}</span>
                  <span style={{ fontWeight: '500' }}>¥{item.amount.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div style={{ background: '#f3f4f6', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '18px', fontWeight: '600' }}>总金额</span>
                <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E88E5' }}>
                  ¥{selectedPatient.items.reduce((sum: number, item: any) => sum + item.amount, 0).toFixed(2)}
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '12px' }}>支付方式</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                {['微信', '支付宝', '现金'].map((method, i) => (
                  <button
                    key={i}
                    style={{
                      padding: '12px',
                      border: `2px solid ${i === 0 ? '#1E88E5' : '#e5e7eb'}`,
                      borderRadius: '8px',
                      fontWeight: '500',
                      background: i === 0 ? '#eff6ff' : 'white',
                      color: i === 0 ? '#1E88E5' : '#374151',
                      cursor: 'pointer'
                    }}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={confirmPayment}
              style={{
                width: '100%',
                padding: '16px',
                background: '#22c55e',
                color: 'white',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '18px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <span>✓</span>
              确认支付
            </button>
          </div>
        ) : (
          <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '48px', textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>💳</div>
            <p style={{ color: '#6b7280', fontSize: '18px', margin: 0 }}>请选择患者进行缴费</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;
