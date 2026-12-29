# playground — บ่นซูเม่

เว็บเล่าเรื่องของ repo นี้ (และประวัติส่วนตัวของ 8818x เท่าที่มีหลักฐานให้ตรวจ)
แนว lyrics / Spotify ธีมขาวดำ minimal — static ล้วน ไม่มี build step

**Live:** https://8818x.github.io/playground/

## อ่านยังไง

เลื่อนลงไปเรื่อย ๆ บรรทัดที่อยู่กลางจอจะเป็นบรรทัดที่สว่างขึ้น
กดปุ่มเล่นที่แถบล่างเพื่อให้หน้าเว็บเลื่อนอัตโนมัติ (หยุดเองเมื่อเลื่อนมือ)
ปุ่มธีมมุมขวาบนสลับขาว/ดำ — ค่าเริ่มต้นตามระบบ แล้วจำที่เลือกไว้ใน `localStorage`

## ไฟล์

| ไฟล์ | หน้าที่ |
| --- | --- |
| `docs/index.html` | เนื้อหาเรื่องเล่าทั้งหมด — hero, tracklist, 7 tracks + outro, releases, credits |
| `docs/styles.css` | ธีมขาว/ดำ, ไทโปกราฟี (Bai Jamjuree), เลย์เอาต์ |
| `docs/app.js` | ไฮไลต์บรรทัดตามการเลื่อน, ตัวเล่น/เลื่อนอัตโนมัติ, สลับธีม |
| `docs/assets/fonts/` | ฟอนต์ Bai Jamjuree (ไทย/ละติน, OFL — ดู `OFL.txt`) |
| `docs/assets/og.png` | ภาพ preview ตอนแชร์ลิงก์ (1200×630) |
| `docs/.nojekyll` | ปิด Jekyll ของ GitHub Pages |

## แก้เรื่องเล่า

เนื้อหาอยู่ใน `docs/index.html` โดยตรง:

- แต่ละท่อนคือ `<section class="track" id="track-N" data-title="...">`
- ข้อความแต่ละบรรทัดคือ `<p class="lyric">...</p>` — บรรทัดที่อยู่กลางจอจะได้ class `is-current`
- ข้อความย่อย/ที่มาใช้ `<p class="lyric lyric--note">` (ไม่นับเวลาในการอ่าน)
- บรรทัดที่แยก stanza ใช้ `<div class="verse">...</div>`
- เพิ่ม/ลบเพลงต้องแก้ 2 ที่: รายการใน `<ol class="tracks">` และ `<section class="track">` ของท่อนนั้น

ระยะเวลาใน tracklist กับ player คำนวณอัตโนมัติจากจำนวนตัวอักษรของแต่ละท่อน
(ไม่ต้องกรอกเอง)

## ดูในเครื่อง

```powershell
python -m http.server 8000 --directory docs
# หรือ
npx serve docs
```

เปิด http://127.0.0.1:8000/ — ไม่มี dependencies ให้ติดตั้ง

## หมายเหตุ

- ไม่มี analytics ไม่มีคุกกี้ ไม่มี network call ภายนอก (ฟอนต์ self-host)
- GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `docs`
- ข้อมูลในเรื่องอ้างอิง git log ของ repo นี้ (34 commits ถึง 20 ธ.ค. 2026) และ repo สาธารณะบน GitHub ณ 30 ธ.ค. 2026
