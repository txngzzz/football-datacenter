FOOTBALL DATA CENTER - วิธีติดตั้งแบบ iPhone

ไฟล์นี้เป็น Cloudflare Worker แบบไฟล์เดียว มีหน้าเว็บและ API proxy ในตัว

สิ่งที่ต้องมี:
1) บัญชี Cloudflare ฟรี
2) API key จาก https://dashboard.api-football.com/ (แผนฟรีระบุ 100 requests/day)
3) GitHub account (แนะนำสำหรับ deploy ผ่าน Git integration)

วิธีติดตั้ง:
1. สร้างบัญชี/เข้าสู่ระบบ GitHub แล้วสร้าง repository ใหม่ชื่อ football-data-center (Public หรือ Private ก็ได้)
2. อัปโหลด worker.js และ wrangler.toml ไว้ที่ root ของ repository
3. เข้า Cloudflare Dashboard > Workers & Pages > Create > Workers > Connect to Git
4. เลือก repository football-data-center
5. ตั้งค่า deploy: Build command เว้นว่าง, Deploy command: npx wrangler deploy
   ถ้าหน้า UI ต้องการ build configuration ให้ใช้ Framework preset: None
6. กด Deploy
7. เปิด Worker > Settings > Variables and Secrets > Add > Secret
   ชื่อ: API_FOOTBALL_KEY
   ค่า: API key ที่ได้จาก API-Football dashboard
8. Save แล้วกด Deploy อีกครั้ง
9. เปิด URL ของ Worker ที่ลงท้าย .workers.dev บน iPhone Safari

เมนูที่มี:
- สกอร์สด / โปรแกรม: fixtures
- ตารางคะแนน: standings (เริ่มต้น League ID 39 = Premier League)
- ทีม: ค้นหาชื่อทีม
- นักเตะ: ใช้ Team ID และ season
- ไลน์อัพ: ใช้ Fixture ID (ข้อมูลอาจยังไม่ประกาศก่อนแข่ง)
- ข่าว: BBC Sport และ The Guardian RSS

ข้อจำกัด:
- แพ็กเกจ API-Football ฟรีมีโควตาจำกัด (หน้า pricing ปัจจุบันแสดง 100 requests/day) จึงเปิด cache ลดการเรียกซ้ำ
- API-Football ระบุ coverage มากกว่า 1,200 ลีก/ถ้วย แต่รายละเอียดและฤดูกาลที่เข้าถึงได้แตกต่างกัน
- ข่าวเป็นหัวข้อและลิงก์ไปยังต้นทาง ไม่คัดลอกเนื้อหาข่าวเต็ม
- ข้อมูลนักเตะ/สถิติ/ไลน์อัพอาจไม่ครบทุกลีกหรือทุกแมตช์
- ไม่ควรใส่ API key ในหน้าเว็บหรือส่งให้บุคคลอื่น; ให้เก็บเป็น Cloudflare Secret เท่านั้น
