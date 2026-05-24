
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Registration from './pages/Registration';
import Triage from './pages/Triage';
import DoctorWorkbench from './pages/DoctorWorkbench';
import Payment from './pages/Payment';
import MedicalRecords from './pages/MedicalRecords';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/triage" element={<Triage />} />
          <Route path="/doctor" element={<DoctorWorkbench />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/records" element={<MedicalRecords />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
