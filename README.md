# Nostraculum

**ภาษาไทย** · [English](#nostraculum-english)

แอปดูดวงหลายศาสตร์ ภาษาไทยและอังกฤษ ใช้บนมือถือเป็นหลัก ทั้งแอปอยู่ในไฟล์ HTML ไฟล์เดียว เปิดได้โดยไม่ต้องต่อเน็ต และไม่ส่งข้อมูลวันเกิดออกนอกเครื่อง

รุ่นล่าสุด **1.3** (1 ธ.ค. 2569) · Built by JinJin

## ทำอะไรได้
- **ดวงวันนี้** — ป้ายดี / ปานกลาง / ต้องระวัง พร้อมคำแนะนำ และแถบ 7 วัน
- **ดวงบุคคล** — พื้นดวง การงาน ความสัมพันธ์ การเงิน และจังหวะชีวิต บอกว่าแต่ละระดับมาจากกี่ศาสตร์
- **ดวงคู่ (สมพงษ์)** — เทียบสองดวงด้วยกฎของปโตเลมี ปาจื้อ และอัษฏกูฏ
- **ดวงเมืองและประเทศ / สถานการณ์โลก** — ดาวจร คราส จุดเปลี่ยนปี และผังตลาด (หุ้น น้ำมัน ทองคำ โลหะ Bitcoin Ethereum) แยกข้อเท็จจริงกับคำตีความ
- **ปฏิทินไทยและวันดี** — ข้างขึ้นข้างแรม วันพระ วันสำคัญทางพุทธศาสนา กาลโยค ฤกษ์บน สีตามสวัสดิรักษา และหาวันมงคลตามงาน
- **สมุดบันทึก** — บันทึกคำทำนาย แล้วกลับมาตอบว่าเกิดจริงไหม

ใช้ 7 ศาสตร์: โหราศาสตร์ตะวันตก · โหราศาสตร์ไทย · ปาจื้อ · โชยติษ · โหราศาสตร์ยุคอิสลาม · เลขศาสตร์ชื่อแบบไทย · เลขศาสตร์พีทาโกรัส

## เริ่มใช้
- **ไฟล์เดียว:** ดาวน์โหลด `Nostraculum.html` แล้วเปิดในเบราว์เซอร์ ใช้ออฟไลน์ได้
- **ขึ้นเว็บ / ติดตั้งเป็นแอป:** นำไฟล์ทั้งหมดในโฟลเดอร์ `web/` ไปไว้ที่รากของเว็บ
  - GitHub Pages: ใส่ไฟล์ใน `web/` ไว้ที่รากของ branch ที่ Pages ใช้ (หรือโฟลเดอร์ `/docs`) แล้วเลือก branch นั้นใน Settings → Pages
  - Cloudflare Pages / Netlify: ใช้ `web/` เป็นโฟลเดอร์ปล่อย ไฟล์ `_headers` ตั้งค่าแคชให้แล้ว
  - เมื่อมีรุ่นใหม่ แอปจะขึ้นแถบ "มีรุ่นใหม่ของแอปแล้ว" (ตั้งแต่ 1.2)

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
| 1.3 | สงกรานต์/เถลิงศก · เลือกเขตเวลาได้ทุกเขตพร้อมคำเตือน · ข้อมูลเสียไม่ทำให้แอปเปิดไม่ขึ้น · วันอัฏฐมีบูชาและลอยกระทง · รับเลขไทย |
| 1.2 | บอกว่าแต่ละหัวข้อมีระดับจากกี่ศาสตร์ · แก้การค้างรุ่นเก่าบน GitHub Pages · หน้าจอโหลด · ปรับการเข้าถึง |
| 1.1 | ฤกษ์บนแยกช่วงกลางวัน/กลางดึก · "ดวงวันนั้น" ในวันดี · หน้าแรกสั้นลง |
| 1.0 | master ที่ล็อกไว้ (branch `master`, แท็ก `v1.0`) |

รายละเอียดอยู่ใน `docs/CHANGELOG-1.x.md` และผลทดสอบใน `docs/TEST-REPORT-1.x.md`

## โครงสร้าง
```
Nostraculum.html            แอปทั้งหมดในไฟล์เดียว
Nostraculum-artifact.html   ชุดสำหรับ claude.ai artifact
web/                        ชุดขึ้นเว็บ (index.html, sw.js, manifest, ฟอนต์, ไอคอน)
SHA256-1.x.txt              ค่า SHA-256 ของแต่ละรุ่น
docs/                       changelog, ผลทดสอบ, บันทึกการ build (BUILD.md)
tools/                      แพตช์ สคริปต์ทดสอบ และสคริปต์วัดผล
```
ซอร์สของรุ่น 0.13 หายไปตอนเครื่องทำงานรีเซ็ต รุ่น 1.0–1.3 จึงสร้างด้วยแพตช์บนไฟล์ที่ build แล้ว ดู `docs/BUILD.md`

## เครดิตและสัญญาอนุญาต
- Astronomy Engine 2.1.19 — Don Cross (MIT)
- ค่าคงที่บางส่วนของสุริยยาตร์จาก Kongesque thai-astrology 0.3.1 (MIT)
- ฟอนต์ Anuphan, Taviraj, Cormorant Garamond, IBM Plex Mono, Noto Sans Symbols — SIL Open Font License (ไฟล์สัญญาอยู่ใน `web/fonts/`)
- แหล่งอ้างอิงของแต่ละศาสตร์แสดงในแอป
- ตัวแอปเองยังไม่ได้กำหนดสัญญาอนุญาต (ยังไม่มีไฟล์ `LICENSE`)

---

# Nostraculum (English)

[ภาษาไทย](#nostraculum) · **English**

A multi-system astrology app in Thai and English, made for phones. The whole app is one HTML file. It works offline and never sends birth data off the device.

Latest version **1.3** (1 Dec 2026) · Built by JinJin

## What it does
- **Today** — a Favourable / Mixed / Challenging label with advice, and a 7-day strip
- **A person** — foundations, career, relationships, money and timing, showing how many systems each rating rests on
- **Compatibility** — two charts compared by the rules of Ptolemy, BaZi and Ashtakoota
- **Cities & countries / World sky** — ingresses, eclipses, turning points and market charts (stocks, oil, gold, metals, Bitcoin, Ethereum), with facts kept apart from readings
- **Thai calendar & good days** — lunar dates, holy days, Buddhist observances, กาลโยค, auspicious hours (ฤกษ์บน), day colours, and a good-day finder by task
- **Journal** — save predictions, then record what actually happened

Seven systems: Western · Thai · BaZi · Jyotish · Islamic-era astrology · Thai name numerology · Pythagorean numerology

## Getting started
- **Single file:** download `Nostraculum.html` and open it in a browser. Works offline.
- **On the web / install as an app:** serve everything in `web/` from the site root.
  - GitHub Pages: put the contents of `web/` at the root (or `/docs`) of the branch Pages serves, then pick that branch under Settings → Pages.
  - Cloudflare Pages / Netlify: deploy `web/`; `_headers` already sets caching.
  - When a new version is out, the app shows a "new version is ready" bar (since 1.2).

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
| 1.3 | Songkran / Thaloeng Sok · every time zone, with a mismatch warning · damaged data no longer stops the app · Atthami Bucha and Loy Krathong · Thai digits accepted |
| 1.2 | Shows how many systems each topic rating rests on · fixes stale versions on GitHub Pages · loading screen · accessibility fixes |
| 1.1 | Auspicious hours split into daytime / late-night · "your day" on good days · shorter home page |
| 1.0 | Locked master (branch `master`, tag `v1.0`) |

Details are in `docs/CHANGELOG-1.x.md` and test results in `docs/TEST-REPORT-1.x.md`.

## Layout
```
Nostraculum.html            the whole app in one file
Nostraculum-artifact.html   copy for a claude.ai artifact
web/                        copy for a web host (index.html, sw.js, manifest, fonts, icons)
SHA256-1.x.txt              SHA-256 of each release
docs/                       changelogs, test reports, build notes (BUILD.md)
tools/                      patches, test and measurement scripts
```
The 0.13 source tree was lost in a workspace reset, so versions 1.0–1.3 are made by patching the built files. See `docs/BUILD.md`.

## Credits and licences
- Astronomy Engine 2.1.19 — Don Cross (MIT)
- Some Suriyayatra constants from Kongesque thai-astrology 0.3.1 (MIT)
- Fonts Anuphan, Taviraj, Cormorant Garamond, IBM Plex Mono, Noto Sans Symbols — SIL Open Font License (licence texts in `web/fonts/`)
- Sources for each system are listed inside the app
- The app itself has no licence yet (no `LICENSE` file)
