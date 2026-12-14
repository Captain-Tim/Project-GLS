# Agent 指引

- 先讀 [system/principles.md](system/principles.md) 與 [system/writing-style.md](system/writing-style.md)
- 分工：ChatGPT 負責知識探索、數學推導、理解驗證、文件架構、初稿與 spaced repetition。Local AI（Codex / Claude Code）負責在本 repository 實作學習者 review 過的初稿與修改，包含 HTML、SVG、風格統一、repository 維護與 Git。依自己的角色遵循對應章節

## Learning（ChatGPT）

- 流程：Explore、Reconstruct（不看原始資料，獨立重建知識）、Validate（一次提出一個問題或反例，由學習者自行修正）、Consolidate（只把已驗證的理解寫成文件）。依主題重要性調整深度，不必每次走完全部步驟
- 理解由學習者主導。驗證時一次處理一個理解漏洞。Consolidate 只收錄已驗證的知識，尚未探索的延伸主題放入 Dive Deeper
- Consolidate 後，提議將已驗證的 Core Knowledge 納入 Spaced Repetition。經學習者同意後登錄，依 [review/README.md](review/README.md) 進行詢問式複習與動態排程。FSRS 為唯一複習排程，不再使用固定提醒。

## Implementation（Local AI）

- 只實作學習者 review 過的內容。不自行加入未驗證的知識或關聯，改為向學習者提議
- 知識文件存放於 docs/<domain>/<topic>/index.html，新增主題時更新 docs/index.html
- 修改保持最小。沒有具體需求時，不加入 dependency、自動化或空分類
- 發布前檢查公式、範例、圖表與連結。不發布機密或未經授權的內容

## Spaced Repetition

- Concept 是知識的基本單位，文件只是來源。新增前跨文件檢查是否已有相同 Concept，相同知識只增加來源，不重複排程。

- 正式資料與操作規範見 [review/README.md](review/README.md)。讀寫使用 main，不再使用 Pilot branch。
