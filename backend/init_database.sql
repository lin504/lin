-- 创建数据库
CREATE DATABASE IF NOT EXISTS hospital_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE hospital_db;

-- 删除已存在的表（按依赖关系倒序）
DROP TABLE IF EXISTS bill;
DROP TABLE IF EXISTS medical_record;
DROP TABLE IF EXISTS prescription_item;
DROP TABLE IF EXISTS prescription;
DROP TABLE IF EXISTS registration;
DROP TABLE IF EXISTS medicine;
DROP TABLE IF EXISTS doctor;
DROP TABLE IF EXISTS department;
DROP TABLE IF EXISTS patient;

-- 患者表
CREATE TABLE patient (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
    name VARCHAR(50) NOT NULL COMMENT '姓名',
    id_card VARCHAR(18) NOT NULL UNIQUE COMMENT '身份证号',
    phone VARCHAR(20) NOT NULL COMMENT '电话',
    gender VARCHAR(10) COMMENT '性别',
    age INT COMMENT '年龄',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='患者表';

-- 科室表
CREATE TABLE department (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
    name VARCHAR(50) NOT NULL COMMENT '科室名称',
    description TEXT COMMENT '描述'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='科室表';

-- 医生表
CREATE TABLE doctor (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
    name VARCHAR(50) NOT NULL COMMENT '医生姓名',
    title VARCHAR(20) COMMENT '职称',
    department_id BIGINT COMMENT '所属科室ID'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='医生表';

-- 挂号表
CREATE TABLE registration (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
    patient_id BIGINT NOT NULL COMMENT '患者ID',
    department_id BIGINT NOT NULL COMMENT '科室ID',
    doctor_id BIGINT COMMENT '医生ID',
    registration_date DATE NOT NULL COMMENT '挂号日期',
    time_slot VARCHAR(20) COMMENT '时间段',
    status VARCHAR(20) DEFAULT 'PENDING' COMMENT '状态',
    queue_number INT COMMENT '排队号',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='挂号表';

-- 药品表
CREATE TABLE medicine (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
    name VARCHAR(100) NOT NULL COMMENT '药品名称',
    specification VARCHAR(100) COMMENT '规格',
    price DECIMAL(10,2) COMMENT '价格',
    stock INT DEFAULT 0 COMMENT '库存'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='药品表';

-- 处方表
CREATE TABLE prescription (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
    patient_id BIGINT NOT NULL COMMENT '患者ID',
    doctor_id BIGINT NOT NULL COMMENT '医生ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    status VARCHAR(20) DEFAULT 'UNPAID' COMMENT '状态'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='处方表';

-- 处方明细表
CREATE TABLE prescription_item (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
    prescription_id BIGINT NOT NULL COMMENT '处方ID',
    medicine_id BIGINT NOT NULL COMMENT '药品ID',
    medicine_name VARCHAR(100) COMMENT '药品名称',
    dosage VARCHAR(100) COMMENT '剂量',
    frequency VARCHAR(50) COMMENT '频次',
    quantity INT COMMENT '数量'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='处方明细表';

-- 病历表
CREATE TABLE medical_record (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
    patient_id BIGINT NOT NULL COMMENT '患者ID',
    doctor_id BIGINT NOT NULL COMMENT '医生ID',
    content TEXT COMMENT '病历内容',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='病历表';

-- 账单表
CREATE TABLE bill (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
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

-- 示例患者数据
INSERT INTO patient (name, id_card, phone, gender, age) VALUES
('张三', '110101199001011234', '13800138001', '男', 34),
('李四', '110101199202025678', '13800138002', '女', 32),
('王五', '110101198503039012', '13800138003', '男', 40),
('赵六', '110101198804047890', '13800138004', '女', 36),
('孙七', '110101199505053456', '13800138005', '男', 29);

-- 示例挂号数据
INSERT INTO registration (patient_id, department_id, doctor_id, registration_date, time_slot, status, queue_number) VALUES
(1, 1, 1, CURDATE(), '上午', 'CALLED', 1),
(2, 1, 1, CURDATE(), '上午', 'TRIAGED', 2),
(3, 2, 3, CURDATE(), '上午', 'PENDING', 1),
(4, 3, 4, CURDATE(), '下午', 'PENDING', 1),
(5, 1, 2, CURDATE(), '下午', 'PENDING', 3);

-- 示例病历数据
INSERT INTO medical_record (patient_id, doctor_id, content) VALUES
(1, 1, '主诉：发热、咳嗽3天。\n现病史：患者3天前受凉后出现发热，体温最高38.5℃，伴咳嗽、咳白痰，无胸闷、气促。\n查体：咽部红肿，扁桃体无肿大，双肺呼吸音清，未闻及干湿性啰音。\n诊断：急性上呼吸道感染。\n医嘱：1. 注意休息，多饮水；2. 阿莫西林胶囊 0.5g tid；3. 布洛芬缓释片 0.3g prn；4. 随诊。'),
(2, 1, '主诉：反复头晕1周。\n现病史：患者1周来无明显诱因出现头晕，无头痛、恶心、呕吐，无视物旋转。\n查体：血压135/85mmHg，心率78次/分，心律齐，神经系统检查阴性。\n诊断：头晕查因，高血压待排。\n医嘱：1. 监测血压；2. 完善相关检查；3. 随诊。'),
(3, 3, '主诉：右踝扭伤1天。\n现病史：患者1天前下楼时不慎扭伤右踝，当即感疼痛、肿胀，活动受限。\n查体：右踝肿胀，外踝压痛明显，活动受限，肢端血运感觉正常。\n辅助检查：X线示未见骨折。\n诊断：右踝关节软组织损伤。\n医嘱：1. 制动，抬高患肢；2. 布洛芬缓释片 0.3g bid；3. 随诊。');

-- 示例处方数据
INSERT INTO prescription (patient_id, doctor_id, status) VALUES
(1, 1, 'UNPAID'),
(3, 3, 'PAID');

-- 示例处方明细数据
INSERT INTO prescription_item (prescription_id, medicine_id, medicine_name, dosage, frequency, quantity) VALUES
(1, 1, '阿莫西林胶囊', '0.5g', '每日3次', 2),
(1, 2, '布洛芬缓释片', '0.3g', '每日2次', 1),
(2, 2, '布洛芬缓释片', '0.3g', '每日2次', 2);

-- 示例账单数据
INSERT INTO bill (patient_id, type, total_amount, status) VALUES
(1, '诊疗费', 50.00, 'PAID'),
(1, '药费', 70.30, 'UNPAID'),
(3, '诊疗费', 50.00, 'PAID'),
(3, '药费', 37.60, 'PAID');
