# เที่ยวสวนสนุกญี่ปุ่น: USJ และ Tokyo Disneyland

เว็บวางแผนเที่ยวและเดินชมสวนสนุกแบบ 3 มิติ เปิดหน้าแรกแล้วเลือกสถานที่ที่ต้องการ

| ที่อยู่ | เนื้อหา |
|---|---|
| `index.html` | หน้าเลือกสถานที่ |
| `usj/` | Universal Studios Japan (`plan.pdf` คือแผนวันที่ 30 ธ.ค. 2026) |
| `disney/` | Tokyo Disneyland (`plan.pdf` คือแผนวันที่ 2 ม.ค. 2027) |
| `images/` | ภาพหน้าแรก |

## วิธีเปิด

ดับเบิลคลิก `index.html` ได้เลย ไม่ต้องติดตั้งอะไร แต่ต้องต่ออินเทอร์เน็ต เพราะโหลด three.js และฟอนต์จาก CDN

## เปิดเป็นเว็บด้วย GitHub Pages

Settings → Pages → Deploy from a branch → เลือก `main` และ `/ (root)` → Save

เวลาคิวเป็นค่าประมาณ ไม่ใช่คิวสด

## เครดิตและลิขสิทธิ์

เว็บแฟนเมดสำหรับวางแผนส่วนตัว ไม่ได้ทำเพื่อการค้า ไม่เกี่ยวข้องและไม่ได้รับการรับรองจาก Universal Studios Japan, Disney หรือ Oriental Land ชื่อสวน เครื่องเล่น ตัวละคร และเครื่องหมายการค้าเป็นของเจ้าของแต่ละราย

- แผนที่: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) ข้อมูลแผนที่ใน `usj/data.js` และ `disney/data.js` ใช้ภายใต้ [ODbL](https://opendatacommons.org/licenses/odbl/)
- สถิติคิว: [Powered by Queue-Times.com](https://queue-times.com/)
- คิวในแผน PDF ของ USJ: usjreal.asumirai.info
- โมเดล 3 มิติ: [three.js](https://threejs.org/) (MIT)
- ฟอนต์: Anuphan และ Mitr จาก Google Fonts (SIL OFL)
- แหล่งข้อมูลอื่น เช่น คะแนนโหวต ราคา และส่วนสูง ระบุไว้ในหน้าของแต่ละสวน
