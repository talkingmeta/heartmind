# Heart & Mind Management Consulting Ltd — 網站

以 `consultancy_core/DESIGN.md` 的設計系統（深海軍藍 `#002045` + 湖水綠 `#13696a`、Manrope + Source Sans 3 字體、柔角、低對比邊框）建立的靜態繁體中文網站。

## 頁面結構

| 檔案 | 頁面 | 內容 |
|------|------|------|
| `index.html` | 首頁 | Hero、配對理念、核心服務概覽、為何選擇我們、關於我們簡介、案例精選、CTA |
| `services.html` | 服務詳情 | 個人服務（`#personal`）＋ 企業服務（`#corporate`）完整內容 |
| `about.html` | 關於我們 | 公司故事、雙軌服務理念、為何選擇我們 |
| `cases.html` | 成功案例 | 個人客戶（Michael、Amy、Max、Becky & Ron）＋ 企業客戶（Ron、Mary） |
| `faq.html` | 常見問題 | 個人 / 企業 FAQ（可展開手風琴） |
| `contact.html` | 聯絡我們 | 個人 / 企業聯絡渠道、電話、查詢表格 |

## 共用資源 `assets/`

- `tailwind-config.js` — Tailwind Play CDN 主題設定（所有設計 token，全站共用）
- `styles.css` — 自訂樣式（hero 漸變、卡片懸停、品牌項目符號、手風琴、手機選單、捲動淡入）
- `main.js` — 手機選單、FAQ 手風琴、捲動淡入互動

## 本機預覽

直接用瀏覽器開啟 `index.html` 即可；或啟動簡易伺服器：

```powershell
cd website
python -m http.server 8000   # 然後開 http://localhost:8000
```

## 上線前需要更新的項目（placeholder）

1. **電郵地址** — 目前用佔位值，請改為真實電郵：
   - 個人：`info@heartmind-consulting.hk`
   - 企業：`corporate@heartmind-consulting.hk`
2. **電話 / WhatsApp** — 已套用 `+852 6181 2846`（`wa.me/85261812846`），如有更改請一併更新。
3. **Hero / 內文圖片** — 現使用 Unsplash 高解析度相片（亞洲面孔，免費可商用），透過 CDN 直接載入：
   - 首頁 Hero：`photo-1601513042740`（亞洲團隊合照）
   - 首頁企業卡：`photo-1565688427897`（同事協作）
   - 服務頁畢業生：`photo-1496317899792`（畢業歡呼）
   - 服務頁中年轉行：`photo-1676694138510`（專業人士工作）
   如需完全離線／自家版權，可下載後放入 `assets/` 並改 `src`。
4. **查詢表格** — 現以 `mailto:` 方式運作（無需後端）。如需直接收件，可接上 Formspree、Netlify Forms 或自家後端。
5. **版權年份** — 頁尾為 2026，每年更新。

## 字體備註

Manrope / Source Sans 3 不含中文字符，已加入 **Noto Sans TC** 作中文備援字體，確保繁體中文正常顯示。
