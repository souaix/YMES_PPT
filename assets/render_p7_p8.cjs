(async () => {
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

const base = path.resolve(__dirname, '..');
const branded = path.join(base, 'branded');
const toBase64 = async (name) => (await fs.readFile(path.join(base, 'assets', name))).toString('base64');
const [rack, pda, workstation, logo] = await Promise.all([
  toBase64('P7_Rack_Scanning.png'),
  toBase64('P7_Handheld_PDA.png'),
  toBase64('P8_RPA_Workstation.png'),
  toBase64('..' + path.sep + 'Yakuyama_Logo.png'),
]);

const p7 = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080" fill="#183a5a">',
  '<defs><style>',
  'text{font-family:"Microsoft JhengHei","Noto Sans CJK TC",sans-serif}',
  '.title{font-size:46px;font-weight:700;letter-spacing:1px}',
  '.subtitle{font-size:25px;font-weight:400;fill:#52697b}',
  '.section{font-size:25px;font-weight:700}',
  '.body{font-size:21px;fill:#30485d}',
  '.small{font-size:17px;fill:#536879}',
  '.tableHead{font-size:18px;font-weight:700;fill:#264c69}',
  '.tableText{font-size:19px;fill:#233b51}',
  '</style><clipPath id="rackClip"><rect x="70" y="178" width="1000" height="625" rx="18"/></clipPath></defs>',
  '<rect width="1920" height="1080" fill="#ffffff"/>',
  '<text class="title" x="76" y="68">既有料架升級為電子料架</text>',
  '<text class="subtitle" x="78" y="107">保留現有料架，導入 ESL 電子紙標籤與 Barcode／RFID 管理，降低智慧倉儲導入門檻</text>',
  '<image href="data:image/png;base64,' + logo + '" x="1632" y="25" width="220" height="74" preserveAspectRatio="xMidYMid meet"/>',
  '<rect x="68" y="130" width="446" height="5" fill="#285071"/><rect x="514" y="130" width="446" height="5" fill="#306862"/><rect x="960" y="130" width="446" height="5" fill="#537b5f"/><rect x="1406" y="130" width="446" height="5" fill="#6e5a47"/>',
  '<image href="data:image/png;base64,' + rack + '" x="70" y="178" width="1000" height="625" preserveAspectRatio="xMidYMid slice" clip-path="url(#rackClip)"/>',
  '<rect x="70" y="178" width="1000" height="625" rx="18" fill="none" stroke="#d8e1e7" stroke-width="2"/>',
  '<rect x="94" y="746" width="520" height="38" rx="8" fill="#143958" fill-opacity="0.88"/>',
  '<text x="116" y="772" font-size="20" font-weight="700" fill="#ffffff">既有金屬料架｜ESL 標籤｜條碼掃描</text>',
  '<text x="78" y="858" font-size="26" font-weight="700" fill="#285071">沿用現有料架</text><text x="333" y="858" font-size="26" fill="#6e5a47">＋</text>',
  '<text x="378" y="858" font-size="26" font-weight="700" fill="#306862">ESL 電子紙標籤</text><text x="646" y="858" font-size="26" fill="#6e5a47">＋</text>',
  '<text x="694" y="858" font-size="26" font-weight="700" fill="#537b5f">Barcode／RFID 讀取</text>',
  '<text x="78" y="901" font-size="21" fill="#536879">物料、儲位與每次進出紀錄，都能在同一套管理流程中掌握。</text>',
  '<rect x="1095" y="178" width="755" height="625" rx="18" fill="#f7f9fa" stroke="#d8e1e7" stroke-width="2"/>',
  '<image href="data:image/png;base64,' + pda + '" x="1110" y="190" width="250" height="375" preserveAspectRatio="xMidYMid meet"/>',
  '<rect x="1180" y="232" width="111" height="157" rx="7" fill="#ffffff" stroke="#d9e0e5"/>',
  '<rect x="1180" y="232" width="111" height="22" rx="7" fill="#285071"/><text x="1235" y="247" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">物料進出</text>',
  '<text x="1187" y="271" font-size="9" font-weight="700" fill="#285071">掃描條碼</text><rect x="1187" y="277" width="97" height="24" rx="3" fill="#f4f7f8" stroke="#cbd7df"/>',
  '<text x="1193" y="293" font-size="9" fill="#52697b">已讀取物料</text><text x="1187" y="317" font-size="9" fill="#52697b">儲位 R02-03</text>',
  '<rect x="1187" y="326" width="44" height="23" rx="4" fill="#306862"/><text x="1209" y="342" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">入庫</text>',
  '<rect x="1240" y="326" width="44" height="23" rx="4" fill="#ffffff" stroke="#285071"/><text x="1262" y="342" text-anchor="middle" font-size="9" font-weight="700" fill="#285071">出庫</text>',
  '<text x="1190" y="369" font-size="8" fill="#536879">掃描完成，可確認作業</text>',
  '<rect x="1364" y="194" width="466" height="360" rx="14" fill="#ffffff" stroke="#e1e7ea" stroke-width="1.5"/>',
  '<text class="section" x="1390" y="232">PDA 物料進出作業</text><text class="small" x="1390" y="265">掃描條碼後確認物料與儲位，再選擇進出類型</text><line x1="1390" y1="284" x2="1804" y2="284" stroke="#d9e2e7"/>',
  '<text class="small" x="1390" y="316">物料</text><text class="body" x="1495" y="316" font-weight="700">軸承組件</text>',
  '<text class="small" x="1390" y="353">儲位</text><text class="body" x="1495" y="353" font-weight="700">R02-03</text>',
  '<text class="small" x="1390" y="390">辨識方式</text><text class="body" x="1495" y="390">Barcode／RFID</text>',
  '<rect x="1390" y="418" width="178" height="48" rx="8" fill="#306862"/><text x="1479" y="449" text-anchor="middle" font-size="21" font-weight="700" fill="#ffffff">入庫確認</text>',
  '<rect x="1582" y="418" width="222" height="48" rx="8" fill="#ffffff" stroke="#285071" stroke-width="2"/><text x="1693" y="449" text-anchor="middle" font-size="21" font-weight="700" fill="#285071">出庫確認</text>',
  '<text class="small" x="1390" y="510">作業結果同步留存，方便查詢進出紀錄</text>',
  '<text class="section" x="1118" y="596">物料進出清單</text><rect x="1110" y="612" width="720" height="42" rx="6" fill="#eaf0f3"/>',
  '<text class="tableHead" x="1128" y="639">物料</text><text class="tableHead" x="1323" y="639">儲位</text><text class="tableHead" x="1452" y="639">進出類型</text><text class="tableHead" x="1645" y="639">狀態</text>',
  '<line x1="1110" y1="654" x2="1830" y2="654" stroke="#d9e2e7"/>',
  '<text class="tableText" x="1128" y="690">軸承組件</text><text class="tableText" x="1323" y="690">R02-03</text><text class="tableText" x="1452" y="690">入庫</text><text x="1645" y="690" font-size="19" font-weight="700" fill="#306862">已完成</text>',
  '<line x1="1110" y1="706" x2="1830" y2="706" stroke="#e2e8eb"/>',
  '<text class="tableText" x="1128" y="742">鋁件半成品</text><text class="tableText" x="1323" y="742">R03-01</text><text class="tableText" x="1452" y="742">出庫</text><text x="1645" y="742" font-size="19" font-weight="700" fill="#306862">已完成</text>',
  '<line x1="1110" y1="758" x2="1830" y2="758" stroke="#e2e8eb"/>',
  '<text class="tableText" x="1128" y="790">包裝耗材</text><text class="tableText" x="1323" y="790">R01-04</text><text class="tableText" x="1452" y="790">入庫</text><text x="1645" y="790" font-size="19" font-weight="700" fill="#6e5a47">待確認</text>',
  '<rect y="1010" width="1920" height="70" fill="#173b5c"/><text x="960" y="1055" text-anchor="middle" font-size="28" font-weight="700" fill="#ffffff">低成本改造既有料架，讓物料進出管理更容易</text>',
  '</svg>',
].join('');

const p8 = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080" fill="#183a5a">',
  '<defs><style>',
  'text{font-family:"Microsoft JhengHei","Noto Sans CJK TC",sans-serif}',
  '.title{font-size:46px;font-weight:700;letter-spacing:1px}',
  '.subtitle{font-size:25px;font-weight:400;fill:#52697b}',
  '.stepTitle{font-size:27px;font-weight:700}',
  '.stepBody{font-size:23px;fill:#536879}',
  '.tableHead{font-size:20px;font-weight:700;fill:#264c69}',
  '.tableText{font-size:21px;fill:#233b51}',
  '</style><clipPath id="rpaClip"><rect x="70" y="178" width="700" height="470" rx="18"/></clipPath>',
  '<marker id="downArrow" markerWidth="10" markerHeight="10" refX="5" refY="8" orient="auto"><path d="M0,0 L5,8 L10,0" fill="none" stroke="#9aabb7" stroke-width="1.7"/></marker></defs>',
  '<rect width="1920" height="1080" fill="#ffffff"/>',
  '<text class="title" x="76" y="68">RPA 自動完成固定作業，釋放人力並降低人工作業差異</text><text class="subtitle" x="78" y="107">軟體依規則擷取資料、更新內容、產出報表並發送通知</text>',
  '<image href="data:image/png;base64,' + logo + '" x="1632" y="25" width="220" height="74" preserveAspectRatio="xMidYMid meet"/>',
  '<rect x="68" y="130" width="446" height="5" fill="#285071"/><rect x="514" y="130" width="446" height="5" fill="#306862"/><rect x="960" y="130" width="446" height="5" fill="#537b5f"/><rect x="1406" y="130" width="446" height="5" fill="#6e5a47"/>',
  '<image href="data:image/png;base64,' + workstation + '" x="70" y="178" width="700" height="470" preserveAspectRatio="xMidYMid slice" clip-path="url(#rpaClip)"/><rect x="70" y="178" width="700" height="470" rx="18" fill="none" stroke="#d8e1e7" stroke-width="2"/>',
  '<text x="814" y="211" font-size="24" font-weight="700" fill="#285071">固定規則，由軟體依序執行</text>',
  '<line x1="858" y1="290" x2="858" y2="380" stroke="#9aabb7" stroke-width="2" marker-end="url(#downArrow)"/><line x1="858" y1="402" x2="858" y2="492" stroke="#9aabb7" stroke-width="2" marker-end="url(#downArrow)"/><line x1="858" y1="514" x2="858" y2="604" stroke="#9aabb7" stroke-width="2" marker-end="url(#downArrow)"/>',
  '<circle cx="858" cy="267" r="34" fill="#285071"/><text x="858" y="276" text-anchor="middle" font-size="21" font-weight="700" fill="#ffffff">01</text>',
  '<text class="stepTitle" x="916" y="262">擷取資料</text><text class="stepBody" x="1110" y="262">登入系統、下載所需資料</text><line x1="916" y1="301" x2="1838" y2="301" stroke="#e1e7ea"/>',
  '<circle cx="858" cy="379" r="34" fill="#306862"/><text x="858" y="388" text-anchor="middle" font-size="21" font-weight="700" fill="#ffffff">02</text>',
  '<text class="stepTitle" x="916" y="374">整理與更新</text><text class="stepBody" x="1110" y="374">依固定規則整理並搬移資料</text><line x1="916" y1="413" x2="1838" y2="413" stroke="#e1e7ea"/>',
  '<circle cx="858" cy="491" r="34" fill="#537b5f"/><text x="858" y="500" text-anchor="middle" font-size="21" font-weight="700" fill="#ffffff">03</text>',
  '<text class="stepTitle" x="916" y="486">產出報表</text><text class="stepBody" x="1110" y="486">彙整固定格式報表</text><line x1="916" y1="525" x2="1838" y2="525" stroke="#e1e7ea"/>',
  '<circle cx="858" cy="603" r="34" fill="#9a7252"/><text x="858" y="612" text-anchor="middle" font-size="21" font-weight="700" fill="#ffffff">04</text>',
  '<text class="stepTitle" x="916" y="598">發送通知</text><text class="stepBody" x="1110" y="598">回報執行結果，提醒異常事項</text>',
  '<rect x="70" y="690" width="1780" height="286" rx="16" fill="#ffffff" stroke="#d8e1e7" stroke-width="2"/>',
  '<text x="100" y="733" font-size="27" font-weight="700" fill="#285071">執行紀錄</text><text x="1798" y="733" text-anchor="end" font-size="18" fill="#6b7d89">可查詢作業狀態與處理結果</text>',
  '<rect x="96" y="752" width="1728" height="46" rx="5" fill="#eaf0f3"/><text class="tableHead" x="120" y="782">作業名稱</text><text class="tableHead" x="690" y="782">狀態</text><text class="tableHead" x="1000" y="782">執行紀錄</text>',
  '<line x1="96" y1="798" x2="1824" y2="798" stroke="#d9e2e7"/>',
  '<text class="tableText" x="120" y="835">固定格式報表產出</text><text x="690" y="835" font-size="20" font-weight="700" fill="#306862">已完成</text><text class="tableText" x="1000" y="835">報表已產出</text>',
  '<line x1="96" y1="852" x2="1824" y2="852" stroke="#e2e8eb"/>',
  '<text class="tableText" x="120" y="889">跨系統資料更新</text><text x="690" y="889" font-size="20" font-weight="700" fill="#306862">已完成</text><text class="tableText" x="1000" y="889">資料已更新</text>',
  '<line x1="96" y1="906" x2="1824" y2="906" stroke="#e2e8eb"/>',
  '<text class="tableText" x="120" y="943">異常通知追蹤</text><text x="690" y="943" font-size="20" font-weight="700" fill="#306862">已完成</text><text class="tableText" x="1000" y="943">提醒已發送</text>',
  '<rect y="1010" width="1920" height="70" fill="#173b5c"/><text x="960" y="1055" text-anchor="middle" font-size="28" font-weight="700" fill="#ffffff">減少重複工時，讓每次執行都有紀錄</text>',
  '</svg>',
].join('');

await (async () => {
  await fs.mkdir(branded, { recursive: true });
  await fs.writeFile(path.join(branded, 'P7_智慧料架.svg'), p7, 'utf8');
  await fs.writeFile(path.join(branded, 'P8_RPA流程自動化.svg'), p8, 'utf8');
  await sharp(Buffer.from(p7)).png({ compressionLevel: 9 }).toFile(path.join(branded, 'P7_智慧料架.png'));
  await sharp(Buffer.from(p8)).png({ compressionLevel: 9 }).toFile(path.join(branded, 'P8_RPA流程自動化.png'));
  const outputs = [];
  for (const name of ['P7_智慧料架.png', 'P8_RPA流程自動化.png', 'P7_智慧料架.svg', 'P8_RPA流程自動化.svg']) {
    const stat = await fs.stat(path.join(branded, name));
    outputs.push({ name, bytes: stat.size });
  }
  process.stdout.write(JSON.stringify(outputs));
})();
})();
