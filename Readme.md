<!-- docker-compose up --build -->
<!-- docker-compose down --volumes --rmi all -->

<!-- Cron Job (node-cron)

Flow การทำงาน

Boot server → fetch ครั้งแรก → save ลง DB

Cron job ทุก 15 นาที → fetch → save readings + check threshold → save alerts ถ้าเกิน

API → client/frontend query readings หรือ alerts ได้ทันที
