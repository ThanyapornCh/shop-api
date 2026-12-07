# shop-api

Backend ระบบร้านค้า (Product / Order) — TypeScript + Express + MongoDB (Mongoose)

## Stack

| ส่วน | Library |
|---|---|
| Server / Router | express |
| Database | mongoose (MongoDB) |
| Upload file | multer |
| Hash password | bcrypt |
| Token | jsonwebtoken (JWT) |
| CORS | cors |
| Env | dotenv |
| Dev | nodemon + ts-node |

## เริ่มต้น

```bash
npm install
cp .env.example .env   # ถ้ายังไม่มี .env
npm run dev            # nodemon รีสตาร์ทอัตโนมัติเมื่อแก้ไฟล์ใน src/
# http://localhost:3000/health
```

## ต่อ MongoDB (ทำเองทีหลัง)

1. ใส่ `MONGO_URI` ใน `.env`
2. เปิด `src/config/db.ts` แล้วเอาคอมเมนต์ใน `connectDB()` ออก
3. เขียน logic ใน `src/controllers/*` ตาม `TODO` (model พร้อมใช้ใน `src/models/`)

## โครงสร้าง

```
src/
├── index.ts                  จุดเริ่ม: connectDB แล้ว listen
├── app.ts                    express app + cors + json + static /uploads
├── config/
│   ├── env.ts                อ่านค่าจาก .env
│   └── db.ts                 เชื่อม MongoDB (ยังปิดไว้)
├── routes/                   index / auth / product / order
├── controllers/              logic ของแต่ละ endpoint (TODO)
├── models/                   Mongoose schema: User, Product, Order
├── middlewares/
│   ├── auth.middleware.ts    ตรวจ JWT (authenticate, requireAdmin)
│   ├── upload.middleware.ts  multer เก็บรูปที่ uploads/ (≤5MB, jpg/png/webp)
│   └── error.middleware.ts   404 + error handler
└── utils/
    ├── response.ts           {status, message, data}
    ├── password.ts           bcrypt hash / compare
    └── jwt.ts                sign / verify token
```

## Endpoints

| Method | Path | Auth | หน้าที่ |
|---|---|---|---|
| POST | /api/v1/register | - | สมัครสมาชิก |
| POST | /api/v1/login | - | เข้าสู่ระบบ ได้ token |
| PUT | /api/v1/users/:id/approve | admin | Approve ผู้ใช้ |
| GET | /api/v1/products | ✓ | แสดง Product ทั้งหมด |
| GET | /api/v1/products/:id | ✓ | ดู Product 1 รายการ |
| POST | /api/v1/products | ✓ | เพิ่ม Product (form-data, field รูป `image`) |
| PUT | /api/v1/products/:id | ✓ | แก้ไข Product |
| DELETE | /api/v1/products/:id | ✓ | ลบ Product |
| GET | /api/v1/orders | ✓ | แสดง Order ทุกรายการ |
| GET | /api/v1/products/:id/orders | ✓ | แสดง Order ของ Product |
| POST | /api/v1/products/:id/orders | ✓ | เพิ่ม Order (ต้องไม่เกิน stock) |

Auth ✓ = ส่ง header `Authorization: Bearer <token>`

## Response

| กรณี | data | status |
|---|---|---|
| ไม่มีรายการ | `[]` | 200 |
| มีหลายรายการ | `[{...}, {...}]` | 200 |
| ไม่พบรายการเดียว | `null` | 400 |
| พบรายการเดียว | `{...}` | 200 |
| บันทึกสำเร็จ | `{...}` | 201 |

## Postman

Import `shop-api.postman_collection.json` — request **Login** จะเก็บ token ลงตัวแปร `{{token}}` ให้อัตโนมัติ
