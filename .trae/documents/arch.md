
## 1. Architecture Design
```mermaid
graph TB
    Frontend[前端 - React] --> Backend[后端 - Spring Boot]
    Backend --> Database[(MySQL)]
    Backend --> Security[Spring Security]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + TailwindCSS + Vite
- Backend: Spring Boot 3.x + Spring Security + MyBatis Plus
- Database: MySQL 8.0
- Build Tool: Maven 3.x
- Initialization Tool: vite-init

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 - 系统概览 |
| /registration | 患者挂号 |
| /triage | 分诊台 |
| /doctor | 医生工作台 |
| /payment | 收费窗口 |
| /records | 病历档案 |
| /admin | 系统管理 |

## 4. API Definitions
### 4.1 RESTful API
```typescript
// 患者相关
interface Patient {
  id: number;
  name: string;
  idCard: string;
  phone: string;
  gender: string;
  age: number;
  createTime: string;
}

// 挂号相关
interface Registration {
  id: number;
  patientId: number;
  departmentId: number;
  doctorId: number;
  registrationDate: string;
  timeSlot: string;
  status: string;
}

// 处方相关
interface Prescription {
  id: number;
  patientId: number;
  doctorId: number;
  createTime: string;
  status: string;
  items: PrescriptionItem[];
}

interface PrescriptionItem {
  id: number;
  medicineId: number;
  medicineName: string;
  dosage: string;
  frequency: string;
  quantity: number;
}
```

## 5. Server Architecture Diagram
```mermaid
graph TB
    Controller[Controller层] --> Service[Service层]
    Service --> Mapper[Mapper层]
    Mapper --> Database[(MySQL)]
    Security[Spring Security] --> Controller
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    PATIENT ||--o{ REGISTRATION : has
    PATIENT ||--o{ PRESCRIPTION : has
    PATIENT ||--o{ MEDICAL_RECORD : has
    DEPARTMENT ||--o{ DOCTOR : has
    DOCTOR ||--o{ REGISTRATION : sees
    DOCTOR ||--o{ PRESCRIPTION : writes
    DOCTOR ||--o{ MEDICAL_RECORD : writes
    PRESCRIPTION ||--o{ PRESCRIPTION_ITEM : contains
    MEDICINE ||--o{ PRESCRIPTION_ITEM : used_in
    
    PATIENT {
        bigint id PK
        varchar name
        varchar id_card
        varchar phone
        varchar gender
        int age
        datetime create_time
    }
    
    DEPARTMENT {
        bigint id PK
        varchar name
        varchar description
    }
    
    DOCTOR {
        bigint id PK
        varchar name
        varchar title
        bigint department_id FK
    }
    
    REGISTRATION {
        bigint id PK
        bigint patient_id FK
        bigint department_id FK
        bigint doctor_id FK
        date registration_date
        varchar time_slot
        varchar status
        int queue_number
        datetime create_time
    }
    
    PRESCRIPTION {
        bigint id PK
        bigint patient_id FK
        bigint doctor_id FK
        datetime create_time
        varchar status
    }
    
    PRESCRIPTION_ITEM {
        bigint id PK
        bigint prescription_id FK
        bigint medicine_id FK
        varchar dosage
        varchar frequency
        int quantity
    }
    
    MEDICINE {
        bigint id PK
        varchar name
        varchar specification
        decimal price
        int stock
    }
    
    MEDICAL_RECORD {
        bigint id PK
        bigint patient_id FK
        bigint doctor_id FK
        text content
        datetime create_time
        datetime update_time
    }
    
    BILL {
        bigint id PK
        bigint patient_id FK
        varchar type
        decimal total_amount
        varchar status
        datetime create_time
    }
```

### 6.2 Data Definition Language
```sql
-- 患者表
CREATE TABLE patient (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL COMMENT '姓名',
    id_card VARCHAR(18) NOT NULL UNIQUE COMMENT '身份证号',
    phone VARCHAR(20) NOT NULL COMMENT '电话',
    gender VARCHAR(10) COMMENT '性别',
    age INT COMMENT '年龄',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='患者表';

-- 科室表
CREATE TABLE department (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL COMMENT '科室名称',
    description TEXT COMMENT '描述'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='科室表';

-- 医生表
CREATE TABLE doctor (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL COMMENT '医生姓名',
    title VARCHAR(20) COMMENT '职称',
    department_id BIGINT COMMENT '所属科室ID'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='医生表';

-- 挂号表
CREATE TABLE registration (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    patient_id BIGINT NOT NULL COMMENT '患者ID',
    department_id BIGINT NOT NULL COMMENT '科室ID',
    doctor_id BIGINT COMMENT '医生ID',
    registration_date DATE NOT NULL COMMENT '挂号日期',
    time_slot VARCHAR(20) COMMENT '时间段',
    status VARCHAR(20) DEFAULT 'PENDING' COMMENT '状态',
    queue_number INT COMMENT '排队号',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='挂号表';

-- 处方表
CREATE TABLE prescription (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    patient_id BIGINT NOT NULL COMMENT '患者ID',
    doctor_id BIGINT NOT NULL COMMENT '医生ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    status VARCHAR(20) DEFAULT 'UNPAID' COMMENT '状态'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='处方表';

-- 处方明细表
CREATE TABLE prescription_item (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    prescription_id BIGINT NOT NULL COMMENT '处方ID',
    medicine_id BIGINT NOT NULL COMMENT '药品ID',
    medicine_name VARCHAR(100) COMMENT '药品名称',
    dosage VARCHAR(100) COMMENT '剂量',
    frequency VARCHAR(50) COMMENT '频次',
    quantity INT COMMENT '数量'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='处方明细表';

-- 药品表
CREATE TABLE medicine (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL COMMENT '药品名称',
    specification VARCHAR(100) COMMENT '规格',
    price DECIMAL(10,2) COMMENT '价格',
    stock INT DEFAULT 0 COMMENT '库存'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='药品表';

-- 病历表
CREATE TABLE medical_record (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    patient_id BIGINT NOT NULL COMMENT '患者ID',
    doctor_id BIGINT NOT NULL COMMENT '医生ID',
    content TEXT COMMENT '病历内容',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='病历表';

-- 账单表
CREATE TABLE bill (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    patient_id BIGINT NOT NULL COMMENT '患者ID',
    type VARCHAR(20) COMMENT '类型',
    total_amount DECIMAL(10,2) COMMENT '总金额',
    status VARCHAR(20) DEFAULT 'UNPAID' COMMENT '状态',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='账单表';

-- 初始数据
INSERT INTO department (name, description) VALUES
('内科', '内科诊室'),
('外科', '外科诊室'),
('儿科', '儿科诊室'),
('妇科', '妇科诊室');

INSERT INTO doctor (name, title, department_id) VALUES
('张医生', '主任医师', 1),
('李医生', '副主任医师', 1),
('王医生', '主治医师', 2),
('赵医生', '主治医师', 3);

INSERT INTO medicine (name, specification, price, stock) VALUES
('阿莫西林胶囊', '0.5g*24粒', 25.50, 100),
('布洛芬缓释片', '0.3g*20片', 18.80, 100),
('维生素C片', '100mg*100片', 8.50, 200),
('感冒灵颗粒', '10g*9袋', 15.00, 150);
```
