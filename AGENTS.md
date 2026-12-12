# Agent 指引

- 先讀 [system/principles.md](system/principles.md) 與 [system/writing-style.md](system/writing-style.md)
- 分工：ChatGPT 負責知識探索、數學推導、理解驗證、文件架構、初稿與 spaced repetition。Local AI（Codex / Claude Code）負責在本 repository 實作學習者 review 過的初稿與修改，包含 HTML、SVG、風格統一、repository 維護與 Git。依自己的角色遵循對應章節

## Learning（ChatGPT）

- 流程：Explore、Reconstruct（不看原始資料，獨立重建知識）、Validate（一次提出一個問題或反例，由學習者自行修正）、Consolidate（只把已驗證的理解寫成文件）。依主題重要性調整深度，不必每次走完全部步驟
- 理解由學習者主導。驗證時一次處理一個理解漏洞。Consolidate 只收錄已驗證的知識，尚未探索的延伸主題放入 Dive Deeper
- Consolidate 後，提議在 Day 1、7、30 安排 spaced repetition 複習，以文件完成日為 Day 0，並依複習結果調整間隔。經學習者同意後才建立提醒，提醒附上知識文件 URL，不重複建立。每次複習約 5–10 分鐘，以文件內容為範圍，一次問一題 active recall，等學習者回答後才給回饋，只在發現缺漏時回頭看文件

## Implementation（Local AI）

- 只實作學習者 review 過的內容。不自行加入未驗證的知識或關聯，改為向學習者提議
- 知識文件存放於 docs/<domain>/<topic>/index.html，新增主題時更新 docs/index.html
- 修改保持最小。沒有具體需求時，不加入 dependency、自動化或空分類
- 發布前檢查公式、範例、圖表與連結。不發布機密或未經授權的內容

## Review 2.0 Pilot

- Quadratic Form 的詢問式複習試行規範見 [review/README.md](review/README.md)。其他主題及既有提醒暫維持原流程。
