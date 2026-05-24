
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
});

export interface Patient {
  id?: number;
  name: string;
  idCard: string;
  phone: string;
  gender?: string;
  age?: number;
  createTime?: string;
}

export interface Department {
  id?: number;
  name: string;
  description?: string;
}

export interface Doctor {
  id?: number;
  name: string;
  title?: string;
  departmentId?: number;
}

export interface Registration {
  id?: number;
  patientId: number;
  departmentId: number;
  doctorId?: number;
  registrationDate: string;
  timeSlot?: string;
  status?: string;
  queueNumber?: number;
  createTime?: string;
  patientName?: string;
  departmentName?: string;
  doctorName?: string;
}

export interface Prescription {
  id?: number;
  patientId: number;
  doctorId: number;
  createTime?: string;
  status?: string;
  items?: PrescriptionItem[];
}

export interface PrescriptionItem {
  id?: number;
  prescriptionId?: number;
  medicineId: number;
  medicineName?: string;
  dosage: string;
  frequency: string;
  quantity: number;
}

export interface Medicine {
  id?: number;
  name: string;
  specification?: string;
  price?: number;
  stock?: number;
}

export interface MedicalRecord {
  id?: number;
  patientId: number;
  doctorId: number;
  content: string;
  createTime?: string;
  updateTime?: string;
  patientName?: string;
  doctorName?: string;
}

export interface Bill {
  id?: number;
  patientId: number;
  type?: string;
  totalAmount?: number;
  status?: string;
  createTime?: string;
}

export interface Result&lt;T&gt; {
  code: number;
  message: string;
  data: T;
}

export const patientApi = {
  getAll: () =&gt; api.get&lt;Result&lt;Patient[]&gt;&gt;('/patients'),
  getById: (id: number) =&gt; api.get&lt;Result&lt;Patient&gt;&gt;(`/patients/${id}`),
  create: (data: Patient) =&gt; api.post&lt;Result&lt;Patient&gt;&gt;('/patients', data),
  update: (id: number, data: Patient) =&gt; api.put&lt;Result&lt;Patient&gt;&gt;(`/patients/${id}`, data),
  delete: (id: number) =&gt; api.delete&lt;Result&lt;void&gt;&gt;(`/patients/${id}`),
};

export const departmentApi = {
  getAll: () =&gt; api.get&lt;Result&lt;Department[]&gt;&gt;('/departments'),
};

export const doctorApi = {
  getAll: () =&gt; api.get&lt;Result&lt;Doctor[]&gt;&gt;('/doctors'),
  getByDepartment: (departmentId: number) =&gt; api.get&lt;Result&lt;Doctor[]&gt;&gt;(`/doctors/department/${departmentId}`),
};

export const registrationApi = {
  getAll: () =&gt; api.get&lt;Result&lt;Registration[]&gt;&gt;('/registrations'),
  getByStatus: (status: string) =&gt; api.get&lt;Result&lt;Registration[]&gt;&gt;(`/registrations/status/${status}`),
  create: (data: Registration) =&gt; api.post&lt;Result&lt;Registration&gt;&gt;('/registrations', data),
  update: (id: number, data: Partial&lt;Registration&gt;) =&gt; api.put&lt;Result&lt;Registration&gt;&gt;(`/registrations/${id}`, data),
  delete: (id: number) =&gt; api.delete&lt;Result&lt;void&gt;&gt;(`/registrations/${id}`),
};

export const prescriptionApi = {
  getAll: () =&gt; api.get&lt;Result&lt;Prescription[]&gt;&gt;('/prescriptions'),
  getByPatient: (patientId: number) =&gt; api.get&lt;Result&lt;Prescription[]&gt;&gt;(`/prescriptions/patient/${patientId}`),
  create: (data: Prescription) =&gt; api.post&lt;Result&lt;Prescription&gt;&gt;('/prescriptions', data),
};

export const medicineApi = {
  getAll: () =&gt; api.get&lt;Result&lt;Medicine[]&gt;&gt;('/medicines'),
};

export const medicalRecordApi = {
  getAll: () =&gt; api.get&lt;Result&lt;MedicalRecord[]&gt;&gt;('/medical-records'),
  getByPatient: (patientId: number) =&gt; api.get&lt;Result&lt;MedicalRecord[]&gt;&gt;(`/medical-records/patient/${patientId}`),
  create: (data: MedicalRecord) =&gt; api.post&lt;Result&lt;MedicalRecord&gt;&gt;('/medical-records', data),
  update: (id: number, data: Partial&lt;MedicalRecord&gt;) =&gt; api.put&lt;Result&lt;MedicalRecord&gt;&gt;(`/medical-records/${id}`, data),
};

export const billApi = {
  getAll: () =&gt; api.get&lt;Result&lt;Bill[]&gt;&gt;('/bills'),
  getUnpaid: (patientId: number) =&gt; api.get&lt;Result&lt;Bill[]&gt;&gt;(`/bills/unpaid/${patientId}`),
  create: (data: Bill) =&gt; api.post&lt;Result&lt;Bill&gt;&gt;('/bills', data),
  pay: (id: number) =&gt; api.put&lt;Result&lt;void&gt;&gt;(`/bills/${id}/pay`),
};

export default api;

