
# 医院管理系统

基于 Spring Boot + React 开发的医院管理系统，实现挂号、分诊、开单、缴费、处方、病历存档等功能。

## 技术栈

### 后端
- Spring Boot 3.x
- MyBatis Plus
- MySQL 8.x
- Maven

### 前端
- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React (图标)

## 项目结构

```
hospital_system/
├── backend/                    # 后端项目
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/hospital/system/
│   │   │   │   ├── controller/  # Controller层
│   │   │   │   ├── service/     # Service层
│   │   │   │   ├── mapper/      # Mapper层
│   │   │   │   ├── entity/      # 实体类
│   │   │   │   └── common/      # 通用类
│   │   │   └── resources/
│   │   │       ├── application.yml
│   │   │       └── schema.sql   # 数据库初始化脚本
│   │   └── pom.xml
├── frontend/                   # 前端项目
│   ├── src/
│   │   ├── components/          # 组件
│   │   ├── pages/              # 页面
│   │   ├── api/                # API接口
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## 快速开始

### 环境要求
- JDK 17+
- Node.js 16+
- MySQL 8.0+
- Maven 3.6+

### 1. 数据库配置

创建数据库并执行初始化脚本：

```bash
# 登录MySQL
mysql -u root -p

# 执行初始化脚本
source backend/src/main/resources/schema.sql
```

修改 `backend/src/main/resources/application.yml` 中的数据库配置：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/hospital_db?useUnicode=true&amp;characterEncoding=utf8&amp;serverTimezone=Asia/Shanghai
    username: root
    password: your_password
```

### 2. 启动后端

```bash
cd backend
mvn spring-boot:run
```

后端服务将在 `http://localhost:8080` 启动

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev
```

前端服务将在 `http://localhost:5173` 启动

## 功能模块

### 1. 首页
- 系统概览
- 待办事项
- 快捷操作

### 2. 患者挂号
- 患者信息录入
- 科室/医生选择
- 挂号时间选择

### 3. 分诊台
- 待分诊患者列表
- 患者分诊操作
- 状态更新

### 4. 医生工作台
- 叫号队列
- 病历书写
- 处方开具

### 5. 收费窗口
- 待缴费列表
- 费用详情
- 支付操作

### 6. 病历档案
- 病历查询
- 病历详情查看

## API 接口

### 患者管理
- `GET /api/patients` - 获取所有患者
- `GET /api/patients/{id}` - 获取患者详情
- `POST /api/patients` - 创建患者
- `PUT /api/patients/{id}` - 更新患者
- `DELETE /api/patients/{id}` - 删除患者

### 挂号管理
- `GET /api/registrations` - 获取所有挂号
- `GET /api/registrations/status/{status}` - 按状态获取
- `POST /api/registrations` - 创建挂号
- `PUT /api/registrations/{id}` - 更新挂号
- `DELETE /api/registrations/{id}` - 删除挂号

### 科室/医生
- `GET /api/departments` - 获取所有科室
- `GET /api/doctors` - 获取所有医生
- `GET /api/doctors/department/{id}` - 按科室获取医生

### 药品/病历
- `GET /api/medicines` - 获取所有药品
- `GET /api/medical-records` - 获取所有病历
- `GET /api/medical-records/patient/{id}` - 获取患者病历
- `POST /api/medical-records` - 创建病历

## 数据库表

- `patient` - 患者表
- `department` - 科室表
- `doctor` - 医生表
- `registration` - 挂号表
- `prescription` - 处方表
- `prescription_item` - 处方明细表
- `medicine` - 药品表
- `medical_record` - 病历表
- `bill` - 账单表

## 开发者

医院管理系统开发团队
