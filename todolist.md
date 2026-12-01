# YMES PPT 待辦清單

更新日期：2026-12-01

## 已完成

- P1：製造資訊系統整體架構圖。
- P2：MES Dashboard 戰情室頁。
- MES 模組頁：工單流程、生產執行、物料追溯、人員與設備管控、品質異常處置（目前檔名為 P3–P7）。
- 設備自動控制與資料擷取架構圖：呈現 EAP／SECS-GEM、PLC／OPC UA、錶頭與感測器的多協定接入方式。
- 將本次 P3 圖與交接文件同步至 GitHub `souaix/YMES_PPT`。
- 客戶提案 P7「智慧料架」：沿用料架、ESL 標籤、Barcode／RFID、PDA 操作畫面與物料進出清單。
- 客戶提案 P8「RPA 流程自動化」：呈現資料擷取、整理更新、報表產出、通知與執行紀錄。
- P7／P8 已輸出 PNG 與內含圖片的 SVG，沿用 Yakuyama 母片品牌色與深藍頁尾。

## 待辦

- 確認整份客戶提案的最終頁序與頁面銜接；P7／P8 檔案已完成，既有 MES 模組 P7 不覆寫。
- 完成後逐頁檢查文字、箭頭方向、協定名稱、可讀性與 16:9 版面。

## P7／P8 檔案

- `branded/P7_智慧料架.png`：可直接貼入 PowerPoint。
- `branded/P7_智慧料架.svg`：可編修向量文字與版面，圖片已內嵌。
- `branded/P8_RPA流程自動化.png`：可直接貼入 PowerPoint。
- `branded/P8_RPA流程自動化.svg`：可編修向量文字與版面，圖片已內嵌。
- 根目錄 `assets/` 保留生成主視覺與重製腳本；重製需 Node.js 與 sharp。

## 本次設備架構圖重點

- 半導體設備 ↔ SECS/GEM ↔ EAP；EAP 可雙向回報狀態並下發控制／配方。
- PLC 機台 ↔ OPC UA ↔ SCADA；呈現雙向控制與狀態回報。
- 錶頭／感測器由 SCADA 採集，包含 Modbus RTU、Modbus TCP 與 MQTT；介面標示 RS-485／RS-232／Ethernet。
- EAP／SCADA 與 MES 整合，MES 資料提供 Dashboard 檢視。
