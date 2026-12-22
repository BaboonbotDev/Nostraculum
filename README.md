# Nostraculum

**ภาษาไทย** · [English](#nostraculum-english)

แอปดูดวงหลายศาสตร์ ภาษาไทยและอังกฤษ ใช้บนมือถือเป็นหลัก ทั้งแอปอยู่ในไฟล์ HTML ไฟล์เดียว เปิดได้โดยไม่ต้องต่อเน็ต และไม่ส่งข้อมูลวันเกิดออกนอกเครื่อง

รุ่นล่าสุด **1.4** (16 ธ.ค. 2569) · Built by JinJin

## ทำอะไรได้
- **ดวงวันนี้** — ป้ายดี / ปานกลาง / ต้องระวัง พร้อมคำแนะนำ และแถบ 7 วัน
- **ดวงบุคคล** — พื้นดวง การงาน ความสัมพันธ์ การเงิน และจังหวะชีวิต บอกว่าแต่ละระดับมาจากกี่ศาสตร์
- **ดวงคู่ (สมพงษ์)** — เทียบสองดวงด้วยกฎของปโตเลมี ปาจื้อ และอัษฏกูฏ
- **ดวงเมืองและประเทศ / สถานการณ์โลก** — ดาวจร คราส จุดเปลี่ยนปี และผังตลาด (หุ้น น้ำมัน ทองคำ โลหะ Bitcoin Ethereum) แยกข้อเท็จจริงกับคำตีความ
- **ปฏิทินไทยและวันดี** — ข้างขึ้นข้างแรม วันพระ วันสำคัญทางพุทธศาสนา กาลโยค ฤกษ์บน สีตามสวัสดิรักษา และหาวันมงคลตามงาน
- **สมุดบันทึก** — บันทึกคำทำนาย แล้วกลับมาตอบว่าเกิดจริงไหม

ใช้ 7 ศาสตร์: โหราศาสตร์ตะวันตก · โหราศาสตร์ไทย · ปาจื้อ · โชยติษ · โหราศาสตร์ยุคอิสลาม · เลขศาสตร์ชื่อแบบไทย · เลขศาสตร์พีทาโกรัส

## เริ่มใช้
- **เปิดในเครื่อง:** ดาวน์โหลด `index.html` แล้วเปิดในเบราว์เซอร์ แอปทั้งหมดอยู่ในไฟล์นี้ไฟล์เดียว (รวมฟอนต์) ใช้ออฟไลน์ได้
- **GitHub Pages:** Settings → Pages → Deploy from a branch → เลือก `main` และ `/ (root)` แล้วเปิดลิงก์ที่ Pages ให้
  - อัปเดตรุ่นใหม่ ให้แทนที่ `index.html` แล้ว commit · GitHub Pages แคชไว้ราว 10 นาที ถ้ายังเห็นรุ่นเก่าให้รีเฟรชอีกครั้ง

## ข้อมูลส่วนตัว
- ไม่มีบัญชี ไม่มีเซิร์ฟเวอร์ ทดสอบแล้วว่าใช้งานทุกหน้าโดยไม่มีคำขอใดออกนอกเครื่อง
- แอปบันทึกลงเครื่องเฉพาะเมื่อผู้ใช้อนุญาต ส่งออก นำเข้า และลบข้อมูลทั้งหมดได้จากเมนู "ข้อมูลของคุณ"

## ความถูกต้องและข้อจำกัด
- **คำพยากรณ์ไม่ได้รับการพิสูจน์ทางวิทยาศาสตร์** แอปไม่อ้างเปอร์เซ็นต์ความแม่น
- ตำแหน่งดาวคำนวณด้วย Astronomy Engine · ชุดตรวจการคำนวณผ่าน 274/274 ข้อตอนสร้างรุ่น 0.13
- ปฏิทินจันทรคติตรงกับปฏิทินวันพระที่เผยแพร่ ปี 2569 ครบ 49 วัน และวันสำคัญปี 2567–2569 ตรงทุกวัน
- เวลาเถลิงศกตรงประกาศสงกรานต์ถึงวินาที · เวลามหาสงกรานต์ต่างจากประกาศได้ราว 12 นาที แอปบอกไว้ที่หน้าจอ
- ทดสอบอัตโนมัติบน Chromium หน้าจอโทรศัพท์จำลอง **ยังไม่ได้ทดสอบบนโทรศัพท์จริง**

## รุ่น
| รุ่น | สาระสำคัญ |
|---|---|
| 1.4 | สมุดบันทึกสรุปทีละแถวว่าแยกจากการเดาสุ่มได้หรือยัง (เกณฑ์เข้มที่ 30/90/180/365 รายการ) · แสดงทีละ 30 รายการ · เตือนก่อนพื้นที่เต็ม · ดวงตลาดย้ายคำเตือนการลงทุนขึ้นเหนือระดับ |
| 1.3 | สงกรานต์/เถลิงศก · เลือกเขตเวลาได้ทุกเขตพร้อมคำเตือน · ข้อมูลเสียไม่ทำให้แอปเปิดไม่ขึ้น · วันอัฏฐมีบูชาและลอยกระทง · รับเลขไทย |
| 1.2 | บอกว่าแต่ละหัวข้อมีระดับจากกี่ศาสตร์ · แก้การค้างรุ่นเก่าบน GitHub Pages · หน้าจอโหลด · ปรับการเข้าถึง |
| 1.1 | ฤกษ์บนแยกช่วงกลางวัน/กลางดึก · "ดวงวันนั้น" ในวันดี · หน้าแรกสั้นลง |
| 1.0 | รุ่นแรกที่ล็อกไว้ |

เลขรุ่นดูได้ที่ท้ายหน้าแอป เช่น "Nostraculum · เวอร์ชัน 1.4 · Built by JinJin"

## ไฟล์หลัก
- `index.html` — แอปทั้งหมดในไฟล์เดียว (หน้าที่ GitHub Pages เปิด)
- `README.md` — ไฟล์นี้

SHA-256 ของ `index.html` รุ่น 1.4: `ba65288b4f571a723419e8a967f61b1be274e10cf8b14979db353ee75d882499`

## เครดิตและสัญญาอนุญาต
- Astronomy Engine 2.1.19 — Don Cross (MIT)
- ค่าคงที่บางส่วนของสุริยยาตร์จาก Kongesque thai-astrology 0.3.1 (MIT)
- ฟอนต์ Anuphan, Taviraj, Cormorant Garamond, IBM Plex Mono, Noto Sans Symbols — SIL Open Font License 1.1 (ฝังอยู่ใน `index.html`)
- แหล่งอ้างอิงของแต่ละศาสตร์แสดงในแอป
- ตัวแอปเองยังไม่ได้กำหนดสัญญาอนุญาต (ยังไม่มีไฟล์ `LICENSE`)

---

# Nostraculum (English)

[ภาษาไทย](#nostraculum) · **English**

A multi-system astrology app in Thai and English, made for phones. The whole app is one HTML file. It works offline and never sends birth data off the device.

Latest version **1.4** (16 Dec 2026) · Built by JinJin

## What it does
- **Today** — a Favourable / Mixed / Challenging label with advice, and a 7-day strip
- **A person** — foundations, career, relationships, money and timing, showing how many systems each rating rests on
- **Compatibility** — two charts compared by the rules of Ptolemy, BaZi and Ashtakoota
- **Cities & countries / World sky** — ingresses, eclipses, turning points and market charts (stocks, oil, gold, metals, Bitcoin, Ethereum), with facts kept apart from readings
- **Thai calendar & good days** — lunar dates, holy days, Buddhist observances, กาลโยค, auspicious hours (ฤกษ์บน), day colours, and a good-day finder by task
- **Journal** — save predictions, then record what actually happened

Seven systems: Western · Thai · BaZi · Jyotish · Islamic-era astrology · Thai name numerology · Pythagorean numerology

## Getting started
- **On your device:** download `index.html` and open it in a browser. The whole app, fonts included, is in this one file. Works offline.
- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main`, `/ (root)`, then open the link Pages gives you.
  - To update, replace `index.html` and commit. GitHub Pages caches for about 10 minutes; if the old version still shows, refresh again.

## Privacy
- No account and no server. Tested: using every page sends no request off the device.
- The app stores data only after the user allows it. Export, import and delete-all are under "Your data".

## Accuracy and limits
- **Predictions are not scientifically proven.** The app makes no accuracy claims.
- Planet positions come from Astronomy Engine. The calculation checks passed 274/274 when version 0.13 was built.
- The lunar calendar matches the published 2026 holy-day calendar on all 49 days, and every Buddhist holy day of 2024–2026.
- Thaloeng Sok times match the Songkran announcement to the second. Maha Songkran can differ from it by about 12 minutes; the app says so on screen.
- Automated tests run in Chromium with a phone-sized screen. **Not yet tested on a real phone.**

## Versions
| Version | Highlights |
|---|---|
| 1.4 | Journal says row by row whether a system is distinguishable from chance yet (strict check at 30/90/180/365 entries) · 30 entries at a time · warning before storage fills · market charts put the investment note above the rating |
| 1.3 | Songkran / Thaloeng Sok · every time zone, with a mismatch warning · damaged data no longer stops the app · Atthami Bucha and Loy Krathong · Thai digits accepted |
| 1.2 | Shows how many systems each topic rating rests on · fixes stale versions on GitHub Pages · loading screen · accessibility fixes |
| 1.1 | Auspicious hours split into daytime / late-night · "your day" on good days · shorter home page |
| 1.0 | First locked release |

The version number is at the foot of the app, e.g. "Nostraculum · Version 1.4 · Built by JinJin".

## Main files
- `index.html` — the whole app in one file (the page GitHub Pages serves)
- `README.md` — this file

SHA-256 of `index.html` 1.4: `ba65288b4f571a723419e8a967f61b1be274e10cf8b14979db353ee75d882499`

## Credits and licences
- Astronomy Engine 2.1.19 — Don Cross (MIT)
- Some Suriyayatra constants from Kongesque thai-astrology 0.3.1 (MIT)
- Fonts Anuphan, Taviraj, Cormorant Garamond, IBM Plex Mono, Noto Sans Symbols — SIL Open Font License 1.1 (embedded in `index.html`)
- Sources for each system are listed inside the app
- The app itself has no licence yet (no `LICENSE` file)
