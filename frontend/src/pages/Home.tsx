
const Home = () => {
  return (
    <div>
      <h2 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '32px', color: '#1f2937' }}>系统概览</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>今日挂号</p>
              <p style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>45</p>
            </div>
            <div style={{ background: '#3b82f6', padding: '12px', borderRadius: '9999px' }}>
              <span style={{ color: 'white', fontSize: '24px' }}>📋</span>
            </div>
          </div>
        </div>
        
        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>待分诊</p>
              <p style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>12</p>
            </div>
            <div style={{ background: '#eab308', padding: '12px', borderRadius: '9999px' }}>
              <span style={{ color: 'white', fontSize: '24px' }}>⏰</span>
            </div>
          </div>
        </div>
        
        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>待缴费</p>
              <p style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>23</p>
            </div>
            <div style={{ background: '#22c55e', padding: '12px', borderRadius: '9999px' }}>
              <span style={{ color: 'white', fontSize: '24px' }}>💳</span>
            </div>
          </div>
        </div>
        
        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>今日病历</p>
              <p style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>38</p>
            </div>
            <div style={{ background: '#a855f7', padding: '12px', borderRadius: '9999px' }}>
              <span style={{ color: 'white', fontSize: '24px' }}>📄</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>待办事项</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#fef9c3', borderRadius: '8px', marginBottom: '12px' }}>
              <div style={{ width: '8px', height: '8px', background: '#eab308', borderRadius: '9999px' }}></div>
              <span>张三 - 等待分诊</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#dbeafe', borderRadius: '8px', marginBottom: '12px' }}>
              <div style={{ width: '8px', height: '8px', background: '#3b82f6', borderRadius: '9999px' }}></div>
              <span>李四 - 等待就诊</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#dcfce7', borderRadius: '8px' }}>
              <div style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '9999px' }}></div>
              <span>王五 - 待缴费</span>
            </li>
          </ul>
        </div>

        <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>快捷操作</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <button style={{
              padding: '16px',
              border: '2px dashed #d1d5db',
              borderRadius: '8px',
              background: 'white',
              cursor: 'pointer'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>👤</div>
              <span style={{ color: '#4b5563' }}>新建挂号</span>
            </button>
            <button style={{
              padding: '16px',
              border: '2px dashed #d1d5db',
              borderRadius: '8px',
              background: 'white',
              cursor: 'pointer'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>📄</div>
              <span style={{ color: '#4b5563' }}>查看病历</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
