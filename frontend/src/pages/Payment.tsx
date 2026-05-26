
import { useState, useEffect } from 'react';
import axios from 'axios';

interface Bill {
  id: number;
  patientId: number;
  patientName?: string;
  type: string;
  totalAmount: number;
  status: string;
  createTime: string;
}

const Payment = () => {
  const [unpaidList, setUnpaidList] = useState<Bill[]>([]);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('微信');

  useEffect(() => {
    loadUnpaidBills();
  }, []);

  const loadUnpaidBills = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/bills');
      const unpaidBills = response.data.data.filter((b: Bill) => b.status === 'UNPAID');
      
      // 补充患者姓名
      const patientsResponse = await axios.get('http://localhost:8081/api/patients');
      const patients = patientsResponse.data.data;
      
      const billsWithNames = unpaidBills.map((bill: Bill) => {
        const patient = patients.find((p: any) => p.id === bill.patientId);
        return {
          ...bill,
          patientName: patient ? patient.name : '未知患者'
        };
      });
      
      setUnpaidList(billsWithNames);
    } catch (error) {
      console.error('加载待缴费列表失败:', error);
    }
  };

  const handlePay = (bill: Bill) => {
    setSelectedBill(bill);
  };

  const confirmPayment = async () => {
    if (!selectedBill) return;
    setLoading(true);
    try {
      await axios.put(`http://localhost:8081/api/bills/${selectedBill.id}/pay`);
      alert('支付成功！');
      setSelectedBill(null);
      loadUnpaidBills();
    } catch (error) {
      console.error('支付失败:', error);
      alert('支付失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '30px', fontWeight: 'bold', margin: 0, color: '#1f2937' }}>待缴费列表</h2>
          <button
            onClick={loadUnpaidBills}
            style={{ padding: '8px 16px', border: '1px solid #d1d5db', background: 'white', borderRadius: '6px', fontSize: '14px', cursor: 'pointer' }}
          >
            🔄 刷新
          </button>
        </div>
        
        {unpaidList.length === 0 ? (
          <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '48px', textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>✅</div>
            <p style={{ color: '#9ca3af', fontSize: '18px', margin: 0 }}>暂无待缴费账单</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {unpaidList.map((bill) => (
              <div key={bill.id} style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>{bill.patientName}</h3>
                  <button
                    onClick={() => handlePay(bill)}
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4b5563' }}>
                    <span>{bill.type}</span>
                    <span>¥{bill.totalAmount.toFixed(2)}</span>
                  </div>
                  <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontWeight: '600' }}>
                    <span>合计</span>
                    <span style={{ fontSize: '18px' }}>
                      ¥{bill.totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '32px', color: '#1f2937' }}>缴费窗口</h2>
        {selectedBill ? (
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
                <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 4px 0' }}>{selectedBill.patientName}</h3>
                <p style={{ color: '#6b7280', margin: 0 }}>缴费清单</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid #e5e7eb' }}>
                <span style={{ color: '#4b5563' }}>{selectedBill.type}</span>
                <span style={{ fontWeight: '500' }}>¥{selectedBill.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div style={{ background: '#f3f4f6', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '18px', fontWeight: '600' }}>总金额</span>
                <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E88E5' }}>
                  ¥{selectedBill.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '12px' }}>支付方式</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                {['微信', '支付宝', '现金'].map((method, i) => (
                  <button
                    key={i}
                    onClick={() => setPaymentMethod(method)}
                    style={{
                      padding: '12px',
                      border: `2px solid ${paymentMethod === method ? '#1E88E5' : '#e5e7eb'}`,
                      borderRadius: '8px',
                      fontWeight: '500',
                      background: paymentMethod === method ? '#eff6ff' : 'white',
                      color: paymentMethod === method ? '#1E88E5' : '#374151',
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
              disabled={loading}
              style={{
                width: '100%',
                padding: '16px',
                background: loading ? '#9ca3af' : '#22c55e',
                color: 'white',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '18px',
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <span>✓</span>
              {loading ? '处理中...' : '确认支付'}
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

