# Nostraculum

**ภาษาไทย** · [English](#nostraculum-english)

แอปดูดวงหลายศาสตร์ ภาษาไทยและอังกฤษ ใช้บนมือถือเป็นหลัก ติดตั้งเป็นแอปได้ เปิดครั้งแรกแล้วใช้ต่อได้โดยไม่ต้องต่อเน็ต และไม่ส่งข้อมูลวันเกิดออกนอกเครื่อง

**เปิดแอป:** https://baboonbotdev.github.io/Nostraculum/

รุ่นล่าสุด **1.8.1** (27 ธ.ค. 2569) · Built by JinJin

## ทำอะไรได้
- **แบบง่าย** (หน้าแรกของผู้ใช้ใหม่) — ใส่แค่วันเกิด อ่านจบในหน้าเดียว: นิสัย การเงิน ความรัก การงาน สุขภาพ และวันนี้ ไม่มีศัพท์โหราศาสตร์ กด "เพราะอะไร" ดูเหตุผลได้ทุกข้อ
- **การ์ดแชร์** — ดวงวันนี้เป็นสภาพอากาศ (ฟ้าใส เมฆลอย ฝนพรำ) และการ์ดนิสัย 12 แบบ กับเพื่อนประจำตัว 5 ตัว ไม่มีชื่อและวันเกิดบนภาพ
- **แบบละเอียด** — ทุกอย่างข้างล่างนี้ สลับได้จากด้านบนของหน้าแรกหรือจากเมนู
- **ดวงวันนี้** — ป้ายดี / ปานกลาง / ต้องระวัง พร้อมคำแนะนำ และแถบ 7 วัน
- **ดวงบุคคล** — พื้นดวง การงาน ความสัมพันธ์ การเงิน และจังหวะชีวิต บอกว่าแต่ละระดับมาจากกี่ศาสตร์
- **ดวงคู่ (สมพงษ์)** — เทียบสองดวงด้วยกฎของปโตเลมี ปาจื้อ และอัษฏกูฏ
- **ดวงเมืองและประเทศ / สถานการณ์โลก** — ดาวจร คราส จุดเปลี่ยนปี และผังตลาด (หุ้น น้ำมัน ทองคำ โลหะ Bitcoin Ethereum) แยกข้อเท็จจริงกับคำตีความ
- **ปฏิทินไทยและวันดี** — ข้างขึ้นข้างแรม วันพระ วันสำคัญทางพุทธศาสนา กาลโยค ฤกษ์บน สีตามสวัสดิรักษา และหาวันมงคลตามงาน
- **สมุดบันทึก** — บันทึกคำทำนาย แล้วกลับมาตอบว่าเกิดจริงไหม

ใช้ 7 ศาสตร์: โหราศาสตร์ตะวันตก · โหราศาสตร์ไทย · ปาจื้อ · โชยติษ · โหราศาสตร์ยุคอิสลาม · เลขศาสตร์ชื่อแบบไทย · เลขศาสตร์พีทาโกรัส

## เริ่มใช้
- **ใช้งาน:** เปิดลิงก์ด้านบนบนมือถือ แล้วเลือก "เพิ่มไปยังหน้าจอโฮม" ถ้าอยากใช้แบบแอป
- **ขึ้น GitHub Pages เอง:** วางไฟล์ทั้งหมดในโฟลเดอร์นี้ไว้ที่ราก (root) ของ branch `main` แล้วไปที่ Settings → Pages → Deploy from a branch → เลือก `main` และ `/ (root)`
  - ต้องมีครบทั้ง `index.html`, `sw.js`, `manifest.webmanifest`, `fonts/`, `icons/` และ `.nojekyll`
  - อัปเดตรุ่นใหม่ ให้แทนที่ทุกไฟล์แล้ว commit ผู้ที่เคยเปิดแอปจะเห็นแถบ "มีรุ่นใหม่ของแอปแล้ว"

## ข้อมูลส่วนตัว
- ไม่มีบัญชี ไม่มีเซิร์ฟเวอร์ ทดสอบแล้วว่าใช้งานทุกหน้าโดยไม่มีคำขอใดออกนอกเครื่อง
- หน้าแอปตั้งกฎให้เบราว์เซอร์ห้ามติดต่อเว็บอื่น (Content-Security-Policy ตั้งแต่ 1.4.2)
- แอปบันทึกลงเครื่องเฉพาะเมื่อผู้ใช้อนุญาต ส่งออก นำเข้า และลบข้อมูลทั้งหมดได้จากเมนู "ข้อมูลของคุณ"
- ปุ่มแชร์ลิงก์ไป LINE, Facebook, X เปิดหน้าของเว็บนั้นเมื่อกดเท่านั้น และส่งไปแค่ที่อยู่ของแอปกับคำบนการ์ด
- ข้อความและการ์ดที่ผู้ใช้กดแชร์เองมีลิงก์แอป ไม่มีวันเกิด และไม่แสดงชื่อเว้นแต่ผู้ใช้เลือก

## ความถูกต้องและข้อจำกัด
- **คำพยากรณ์ไม่ได้รับการพิสูจน์ทางวิทยาศาสตร์** แอปไม่อ้างเปอร์เซ็นต์ความแม่น
- ตำแหน่งดาวคำนวณด้วย Astronomy Engine · ชุดตรวจการคำนวณผ่าน 274/274 ข้อตอนสร้างรุ่น 0.13
- ปฏิทินจันทรคติตรงกับปฏิทินวันพระที่เผยแพร่ ปี 2569 ครบ 49 วัน และวันสำคัญปี 2567–2569 ตรงทุกวัน
- เวลาเถลิงศกตรงประกาศสงกรานต์ถึงวินาที · เวลามหาสงกรานต์ต่างจากประกาศได้ราว 12 นาที แอปบอกไว้ที่หน้าจอ
- ทดสอบอัตโนมัติบน Chromium หน้าจอโทรศัพท์จำลอง และบน WebKitGTK ซึ่งเป็นเครื่องยนต์ตระกูลเดียวกับ Safari **ยังไม่ได้ทดสอบบนโทรศัพท์จริงหรือ Safari ตัวจริง**

## รุ่น
| รุ่น | สาระสำคัญ |
|---|---|
| 1.8.1 | ข้อความท้ายการ์ดแชร์สั้นลง |
| 1.8 | การ์ดภาพไว้แชร์: ดวงวันนี้เป็นสภาพอากาศ และการ์ดนิสัย 12 แบบ · เลือกเพื่อนประจำตัวได้ 5 ตัว · ภาพประจำวันในแบบง่าย |
| 1.7 | แบบง่ายหน้าเดียว 6 การ์ด ใส่แค่วันเกิด สำหรับผู้ใช้ใหม่ · แบบละเอียดคือของเดิมทั้งหมด สลับได้ตลอด ผู้ใช้เดิมอยู่แบบละเอียดเหมือนเดิม |
| 1.6 | หัวข้อใหม่ "เรื่องที่อยากรู้ · 12 เดือนข้างหน้า": การเงินและมีกินมีใช้ ความรัก สุขภาพ อุบัติเหตุ ลาภลอย พร้อมเหตุผลและโศลกที่อ้าง · เศรษฐกิจของเมืองและประเทศทีละเดือน · สมุดบันทึกตรวจได้ว่าเดือนที่ชี้เกิดเรื่องนั้นบ่อยกว่าจริงไหม · ไม่ให้เลข ไม่บอกจังหวะซื้อขาย และไม่วินิจฉัยโรค |
| 1.5.1 | คำทายดวงจันทร์ตามภพเขียนใหม่ 7 จาก 12 ข้อให้ตรงกับผลทีปิกา 26.12 และบอกที่มาไว้ข้างคำแนะนำ · ป้ายและกฎไม่เปลี่ยน |
| 1.5 | ดวงรายปีและรายเดือนขึ้นต้นด้วยเรื่องที่ยังไม่ผ่าน และบอกทุกรอบของดาวที่ถอยกลับมา · คำทายของดวงจันทร์เจาะจงตามจุดที่สัมผัส · **เปลี่ยนกฎ:** ดวงจันทร์จรไม่มีแต้มบวก ป้ายรายวันเปลี่ยนราว 17% ของวัน สถิติในสมุดบันทึกแยกก่อนและหลัง · พาดหัวบอกว่าเป็นวันของเรื่องอะไร · พื้นดวงที่มีปัจจัยแค่ 1–2 ข้อไม่ขึ้นป้ายใหญ่ |
| 1.4.4 | กลับหน้าแรกได้หลังกด "ดูวันดีของฉัน" หรือ "ดูตัวอย่างก่อน" ทั้งจากโลโก้ ปุ่มบ้าน ปุ่ม "‹ กลับ" และปุ่ม back ของมือถือ |
| 1.4.3 | ปุ่ม back ของมือถือถอยทีละขั้นแทนการออกจากแอป · ปุ่ม "‹ กลับ" และปุ่มบ้านทุกหน้า |
| 1.4.2 | ไฟล์สำรองที่ถูกแก้มารันโค้ดไม่ได้ และหน้าแอปส่งคำขอไปเว็บอื่นไม่ได้ · คำทายที่บันทึกล่วงหน้าเปลี่ยนตามเวลาเกิดที่แก้ · โหมดปิดตาซ่อนวันนี้ทันที · ย้ายเครื่องแล้วตัวเลือกการคำนวณตามไปด้วย · บอกว่าเวลาเกิดมีผลกับป้ายแค่ไหน · ปุ่มดวงทั้งปีในเดือน ธ.ค.–ม.ค. |
| 1.4.1 | เปิดหลายแท็บแล้วข้อมูลไม่ทับกัน · "วันนี้" ขึ้นวันใหม่เองเมื่อเปิดค้างไว้ · "สูงกว่าการเดาสุ่ม" ให้เฉพาะจากวันที่ตอบแบบปิดตาอย่างน้อย 30 วัน · เตือนพื้นที่เก็บตามเบราว์เซอร์ที่ใช้ (รวม Safari) · ลิงก์แอปในข้อความและการ์ดแชร์ |
| 1.4 | สมุดบันทึกสรุปทีละแถวว่าแยกจากการเดาสุ่มได้หรือยัง (เกณฑ์เข้มที่ 30/90/180/365 รายการ) · แสดงทีละ 30 รายการ · เตือนก่อนพื้นที่เต็ม · ดวงตลาดย้ายคำเตือนการลงทุนขึ้นเหนือระดับ |
| 1.3 | สงกรานต์/เถลิงศก · เลือกเขตเวลาได้ทุกเขตพร้อมคำเตือน · ข้อมูลเสียไม่ทำให้แอปเปิดไม่ขึ้น · วันอัฏฐมีบูชาและลอยกระทง · รับเลขไทย |
| 1.2 | บอกว่าแต่ละหัวข้อมีระดับจากกี่ศาสตร์ · แก้การค้างรุ่นเก่าบน GitHub Pages · หน้าจอโหลด · ปรับการเข้าถึง |
| 1.1 | ฤกษ์บนแยกช่วงกลางวัน/กลางดึก · "ดวงวันนั้น" ในวันดี · หน้าแรกสั้นลง |
| 1.0 | รุ่นแรกที่ล็อกไว้ |

เลขรุ่นดูได้ที่ท้ายหน้าแอป เช่น "Nostraculum · เวอร์ชัน 1.8.1 · Built by JinJin"

## ไฟล์หลัก
- `index.html` — ตัวแอป (หน้าที่ GitHub Pages เปิด)
- `sw.js` — ทำให้ใช้ออฟไลน์ได้และแจ้งเมื่อมีรุ่นใหม่
- `manifest.webmanifest`, `icons/` — ชื่อและไอคอนตอนติดตั้งเป็นแอป และภาพตัวอย่างตอนแชร์ลิงก์
- `fonts/` — ฟอนต์พร้อมไฟล์สัญญาอนุญาต
- `_headers` — ตั้งค่าแคชสำหรับ Cloudflare Pages / Netlify (GitHub Pages ไม่ใช้)

SHA-256 ของ `index.html` รุ่น 1.8.1: `f9098b3f63e0c379c2782f15b9d2bea0a5aba3bd9261dafd5283922faedd7a1a`

## เครดิตและสัญญาอนุญาต
- Astronomy Engine 2.1.19 — Don Cross (MIT)
- ค่าคงที่บางส่วนของสุริยยาตร์จาก Kongesque thai-astrology 0.3.1 (MIT)
- ฟอนต์ Anuphan, Taviraj, Cormorant Garamond, IBM Plex Mono, Noto Sans Symbols — SIL Open Font License 1.1 (ไฟล์สัญญาอยู่ใน `fonts/`)
- แหล่งอ้างอิงของแต่ละศาสตร์แสดงในแอป
- ตัวแอปเองยังไม่ได้กำหนดสัญญาอนุญาต (ยังไม่มีไฟล์ `LICENSE`)

---

# Nostraculum (English)

[ภาษาไทย](#nostraculum) · **English**

A multi-system astrology app in Thai and English, made for phones. It installs like an app, works offline after the first visit, and never sends birth data off the device.

**Open the app:** https://baboonbotdev.github.io/Nostraculum/

Latest version **1.8.1** (27 Dec 2026) · Built by JinJin

## What it does
- **Basic** (what a new visitor sees) — enter a birth date and read one page: what you are like, money, love, work, health and today, in plain words, with a "Why" link on every card
- **Cards to share** — your day as weather (clear skies, drifting clouds, light rain) and twelve type cards, with five companions to choose from; no name or birth date on the picture
- **Advanced** — everything below; switch at the top of the home page or from the menu
- **Today** — a Favourable / Mixed / Challenging label with advice, and a 7-day strip
- **A person** — foundations, career, relationships, money and timing, showing how many systems each rating rests on
- **Compatibility** — two charts compared by the rules of Ptolemy, BaZi and Ashtakoota
- **Cities & countries / World sky** — ingresses, eclipses, turning points and market charts (stocks, oil, gold, metals, Bitcoin, Ethereum), with facts kept apart from readings
- **Thai calendar & good days** — lunar dates, holy days, Buddhist observances, กาลโยค, auspicious hours (ฤกษ์บน), day colours, and a good-day finder by task
- **Journal** — save predictions, then record what actually happened

Seven systems: Western · Thai · BaZi · Jyotish · Islamic-era astrology · Thai name numerology · Pythagorean numerology

## Getting started
- **Use it:** open the link above on your phone, then "Add to Home Screen" if you want it as an app.
- **Host it on GitHub Pages:** put every file in this folder at the root of the `main` branch, then Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
  - All of these are needed: `index.html`, `sw.js`, `manifest.webmanifest`, `fonts/`, `icons/` and `.nojekyll`.
  - To update, replace every file and commit. People who have opened the app before see a "new version is ready" bar.

## Privacy
- No account and no server. Tested: using every page sends no request off the device.
- The page tells the browser not to contact any other site (Content-Security-Policy, since 1.4.2).
- The app stores data only after the user allows it. Export, import and delete-all are under "Your data".
- The link buttons for LINE, Facebook and X open that site only when tapped, and pass on just the app's address and the word on the card.
- Text and cards the user chooses to share carry the app's address. They hold no birth data, and no name unless the user ticks it.

## Accuracy and limits
- **Predictions are not scientifically proven.** The app makes no accuracy claims.
- Planet positions come from Astronomy Engine. The calculation checks passed 274/274 when version 0.13 was built.
- The lunar calendar matches the published 2026 holy-day calendar on all 49 days, and every Buddhist holy day of 2024–2026.
- Thaloeng Sok times match the Songkran announcement to the second. Maha Songkran can differ from it by about 12 minutes; the app says so on screen.
- Automated tests run in Chromium with a phone-sized screen, and in WebKitGTK, the engine family Safari uses. **Not yet tested on a real phone or in Safari itself.**

## Versions
| Version | Highlights |
|---|---|
| 1.8.1 | Shorter footer on the share cards |
| 1.8 | Picture cards to share: your day as weather, and twelve type cards · five companions to choose from · a picture of the day in Basic |
| 1.7 | A one-page Basic view with six cards from a birth date alone, for new visitors · Advanced is everything as before; switch at any time, and existing users stay in Advanced |
| 1.6 | New: "What people ask · next 12 months" — money and enough to live on, love, health, accidents, windfall, each with its reasons and the verse cited · the economy of cities and countries month by month · the journal checks whether the months pointed to really do better · no lucky numbers, trading signals or diagnoses |
| 1.5.1 | Seven of the twelve texts for the Moon by house rewritten to follow Phaladeepika 26.12, which is now named next to the advice · levels and rules unchanged |
| 1.5 | Year and month readings lead with what is not over yet and name every pass of a planet that turns back · the Moon's texts depend on the point it touches · **rule change:** no bonus for the transiting Moon; about 17% of day labels change, and the journal keeps results before and after apart · the verdict starts with what the day is about · natal areas with only 1–2 rated factors get no level |
| 1.4.4 | From "Show my good days" or the sample, the logo, Home, "‹ Back" and the phone's back return to the first page |
| 1.4.3 | The phone's back goes one step back instead of leaving the app · "‹ Back" and Home buttons on every page |
| 1.4.2 | A changed backup file cannot run code, and the page cannot contact other sites · predictions logged ahead follow a corrected birth time · blind mode hides today at once · calculation options move to a new device · says how much the birth time matters · a button to the year's reading in December and January |
| 1.4.1 | Several open tabs no longer overwrite each other · "today" moves on by itself when the app is left open · "better than chance" only from 30 or more days judged blind · storage warning fits the browser in use, Safari included · the app's address in shared text and cards |
| 1.4 | Journal says row by row whether a system is distinguishable from chance yet (strict check at 30/90/180/365 entries) · 30 entries at a time · warning before storage fills · market charts put the investment note above the rating |
| 1.3 | Songkran / Thaloeng Sok · every time zone, with a mismatch warning · damaged data no longer stops the app · Atthami Bucha and Loy Krathong · Thai digits accepted |
| 1.2 | Shows how many systems each topic rating rests on · fixes stale versions on GitHub Pages · loading screen · accessibility fixes |
| 1.1 | Auspicious hours split into daytime / late-night · "your day" on good days · shorter home page |
| 1.0 | First locked release |

The version number is at the foot of the app, e.g. "Nostraculum · Version 1.8.1 · Built by JinJin".

## Main files
- `index.html` — the app (the page GitHub Pages serves)
- `sw.js` — makes it work offline and announces new versions
- `manifest.webmanifest`, `icons/` — name and icon when installed, and the picture shown with a shared link
- `fonts/` — fonts with their licence texts
- `_headers` — cache settings for Cloudflare Pages / Netlify (GitHub Pages ignores it)

SHA-256 of `index.html` 1.8.1: `f9098b3f63e0c379c2782f15b9d2bea0a5aba3bd9261dafd5283922faedd7a1a`

## Credits and licences
- Astronomy Engine 2.1.19 — Don Cross (MIT)
- Some Suriyayatra constants from Kongesque thai-astrology 0.3.1 (MIT)
- Fonts Anuphan, Taviraj, Cormorant Garamond, IBM Plex Mono, Noto Sans Symbols — SIL Open Font License 1.1 (licence texts in `fonts/`)
- Sources for each system are listed inside the app
- The app itself has no licence yet (no `LICENSE` file)
