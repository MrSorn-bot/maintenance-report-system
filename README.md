# ระบบแจ้งซ่อม (Maintenance Report System)

แอปมือถือสำหรับแจ้งปัญหาพร้อมรูปภาพและปักหมุดตำแหน่งบนแผนที่ ช่างรับงานและอัปเดตสถานะได้ ผู้ดูแลมอบหมายงาน จัดการแผนก สถานที่ และหมวดปัญหา มีแดชบอร์ดสรุปผล ระบบแจ้งเตือน และให้คะแนนช่าง ผู้ใช้มี 3 บทบาท

| โฟลเดอร์ | ส่วน | เทคโนโลยี |
|---|---|---|
| [`mobile/`](mobile) | แอปมือถือ | React Native (Expo 54) · TypeScript · Redux Toolkit · RTK Query · Formik · Maps |
| [`api/`](api) | Web API | ASP.NET Core 8 · EF Core · SQL Server · JWT |

## วิธีรัน

### API

```bash
cd api/ReportingMaintenanceIssue
# คัดลอก appsettings.Secrets.example.json เป็น appsettings.Secrets.json แล้วใส่ connection string และ JWT secret
dotnet ef database update
dotnet run
```

### แอปมือถือ

```bash
cd mobile
npm install
# แก้ baseUrl ใน src/common/SD.ts ให้ชี้ไปที่ API
npx expo start
```

## ที่มา

ประวัติ commit เดิมของทั้งสองส่วนยังอยู่ครบ รวมมาจาก repo
[IssueReportClient](https://github.com/MrSorn-bot/IssueReportClient) และ
[maintenance-report-api](https://github.com/MrSorn-bot/maintenance-report-api)
