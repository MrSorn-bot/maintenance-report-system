# ระบบแจ้งซ่อม (Maintenance Report System)

แอปมือถือสำหรับแจ้งปัญหาพร้อมรูปภาพและปักหมุดตำแหน่งบนแผนที่ ช่างรับงานและอัปเดตสถานะได้ ผู้ดูแลมอบหมายงาน จัดการแผนก สถานที่ และหมวดปัญหา มีแดชบอร์ดสรุปผล ระบบแจ้งเตือน และให้คะแนนช่าง ผู้ใช้มี 3 บทบาท

**API บนเซิร์ฟเวอร์:** https://csprojects.kru.ac.th/cs67/reactnative/sorn/ReportingMaintenanceIssue/ (แอปใช้ URL นี้เป็นค่าเริ่มต้น เปลี่ยนได้ด้วย `EXPO_PUBLIC_API_URL`)

| โฟลเดอร์ | ส่วน | เทคโนโลยี |
|---|---|---|
| [`mobile/`](mobile) | แอปมือถือ | React Native (Expo 54) · TypeScript · Redux Toolkit · RTK Query · Formik · Maps |
| [`api/`](api) | Web API | ASP.NET Core 8 · EF Core · SQL Server · JWT |

## ภาพหน้าจอ

**ผู้แจ้งปัญหา**

| หน้าหลัก | งานของฉัน | รายการแจ้งซ่อม | รายละเอียดงาน | แจ้งซ่อมใหม่ |
|---|---|---|---|---|
| <img src="docs/screenshots/01-home.png" width="170"> | <img src="docs/screenshots/02-my-issues.png" width="170"> | <img src="docs/screenshots/03-issue-list.png" width="170"> | <img src="docs/screenshots/04-issue-detail.png" width="170"> | <img src="docs/screenshots/05-new-issue.png" width="170"> |

**ผู้ดูแลระบบ**

| เมนูผู้ดูแล | แจ้งซ่อมทั้งหมด | จัดการใบงาน | รายงานการประเมิน | รายชื่อช่าง |
|---|---|---|---|---|
| <img src="docs/screenshots/06-admin-dashboard.png" width="170"> | <img src="docs/screenshots/07-admin-all-issues.png" width="170"> | <img src="docs/screenshots/08-admin-issue-detail.png" width="170"> | <img src="docs/screenshots/09-admin-report.png" width="170"> | <img src="docs/screenshots/10-admin-technicians.png" width="170"> |

**ช่าง**

| เมนูช่าง | งานของฉัน | ประวัติงาน | รายละเอียดงาน | เข้าสู่ระบบ |
|---|---|---|---|---|
| <img src="docs/screenshots/11-tech-dashboard.png" width="170"> | <img src="docs/screenshots/12-tech-my-jobs.png" width="170"> | <img src="docs/screenshots/13-tech-history.png" width="170"> | <img src="docs/screenshots/14-tech-job-detail.png" width="170"> | <img src="docs/screenshots/00-login.png" width="170"> |

> ภาพถ่ายจาก Expo web ในขนาดหน้าจอมือถือ ใช้ข้อมูลตัวอย่าง (ผู้ใช้และงานซ่อมสมมติ) บนเว็บแผนที่จะแสดงเป็นกล่องพิกัดแทน

## วิธีใช้งาน

ผู้ใช้มี 3 บทบาท: **ผู้แจ้ง (personnel)**, **ช่าง (engineer)** และ **ผู้ดูแลระบบ (admin)**

**ผู้แจ้งปัญหา**
1. สมัครสมาชิกและเข้าสู่ระบบจากแท็บ **โปรไฟล์**
2. ไปที่แท็บ **แจ้งปัญหา → แจ้งซ่อมใหม่** กรอกหัวข้อ รายละเอียด หมวดหมู่ และสถานที่
3. ถ่ายหรือเลือกรูปประกอบ และกด **ปักหมุดบนแผนที่** เพื่อระบุตำแหน่ง แล้วส่งเรื่อง
4. ติดตามงานที่ **กำลังดำเนินการ** ดูความคืบหน้าที่ช่างอัปเดต และแก้ไขหรือยกเลิกได้ขณะยังรอดำเนินการ
5. เมื่อซ่อมเสร็จ งานจะย้ายไปที่ **ประวัติการซ่อม** และให้คะแนนช่างได้

**ช่าง**
1. เข้าสู่ระบบ แล้วไปที่ **โปรไฟล์ → Engineer Dashboard**
2. **จัดการงานของฉัน**: ดูงานที่ได้รับมอบหมาย เปิดดูรายละเอียดและนำทางไปยังจุดเกิดเหตุ
3. อัปเดตสถานะ (รับงาน → กำลังซ่อม → เสร็จสิ้น) พร้อมบันทึกรายละเอียดและรูปหลังซ่อม
4. ดูงานที่ทำเสร็จแล้วที่ **ประวัติงานทั้งหมด**

**ผู้ดูแลระบบ**
1. เข้าสู่ระบบ แล้วไปที่ **โปรไฟล์ → Admin Dashboard**
2. **แจ้งซ่อมทั้งหมด**: ดูงานแยกตามสถานะ เปิด **จัดการใบงาน** เพื่อมอบหมายช่างหรือปฏิเสธงาน
3. จัดการข้อมูลพื้นฐาน: **ผู้ใช้งาน**, **ช่างเทคนิค**, **สถานที่**, **แผนกของช่าง** และ **หมวดหมู่ปัญหา**
4. **รายงานการประเมิน**: ดูคะแนนเฉลี่ยและสถิติตามหมวดหมู่ กรองตามเดือนและปีได้

## วิธีรัน

### 1. API (http://localhost:5100)

```bash
cd api/ReportingMaintenanceIssue
# คัดลอก appsettings.Secrets.example.json เป็น appsettings.Secrets.json แล้วใส่ connection string และ JWT secret
dotnet ef database update
dotnet run --urls http://localhost:5100
```

สร้างบัญชีผ่าน `POST /api/Auth/register` โดยกำหนด `role` เป็น `admin`, `engineer` หรือ `personnel` (ดูได้ที่ `/swagger`)

> ใช้ environment variable แทนไฟล์ได้ เช่น `ConnectionStrings__DefaultConnection="Server=.\SQLEXPRESS;Database=ReportIssue-Native;Trusted_Connection=True;TrustServerCertificate=True"`

### 2. แอปมือถือ

```bash
cd mobile
npm install
# ชี้แอปไปที่ API ของตัวเอง (ถ้าไม่ตั้งจะใช้เซิร์ฟเวอร์มหาวิทยาลัยใน src/common/SD.ts)
# บนมือถือจริงให้ใช้ IP ของเครื่องที่รัน API แทน localhost
EXPO_PUBLIC_API_URL=http://192.168.1.10:5100 npx expo start
```

สแกน QR ด้วยแอป Expo Go หรือกด `w` เพื่อเปิดบนเว็บ (บนเว็บ API ต้องอนุญาต CORS จาก origin ของ Expo)

## ที่มา

ประวัติ commit เดิมของทั้งสองส่วนยังอยู่ครบ รวมมาจาก repo
[IssueReportClient](https://github.com/MrSorn-bot/IssueReportClient) และ
[maintenance-report-api](https://github.com/MrSorn-bot/maintenance-report-api)
