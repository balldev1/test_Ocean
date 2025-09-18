<!-- npm init -y
npm install express mongoose dotenv cors axios -->

<!-- npm install --save-dev nodemon typescript ts-node @types/node @types/express @types/cors @types/mongoose -->

<!-- npm install node-cron -->

<!-- express → สร้าง REST API

mongoose → MongoDB ODM

dotenv → โหลด environment variables (.env)

cors → อนุญาต cross-origin requests สำหรับ frontend

axios → ดึงข้อมูลจาก OpenAQ API -->

<!-- Cron Job (node-cron)

ทุก 15 นาที (_/15 _ \* \* \*) จะ trigger function

Fetch Data (fetchPM25ChiangMai)

ไปดึงค่า PM2.5 จาก OpenAQ API (locations/{id}/latest)

Loop ผ่านแต่ละ sensor

ยิง API ไปที่ sensors/{sensorId} เพื่อดูว่า parameter คือ pm25 ไหม

ถ้าใช่ → เก็บค่าลง MongoDB (collection SensorReading)

Check Threshold (checkThreshold)

ดูว่า readings ไหนค่า value > 35 (threshold ที่ตั้งไว้)

ถ้าเกิน → สร้าง alert object

Save ลง MongoDB (collection Alert)

Log ผลลัพธ์

ถ้ามี alert เกิดขึ้นก็จะแสดงใน console -->
