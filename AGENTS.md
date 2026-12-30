# Agent 指引

- 先讀 [system/principles.md](system/principles.md) 與 [system/writing-style.md](system/writing-style.md)
- 分工：ChatGPT 負責知識探索、數學推導、理解驗證、文件架構、初稿與 spaced repetition。Local AI（Codex / Claude Code）負責在本 repository 實作學習者 review 過的初稿與修改，包含 HTML、SVG、風格統一、repository 維護與 Git。依自己的角色遵循對應章節

- Context-aware Editing：修改前先理解全文的知識依賴與敘事脈絡，增刪時同步檢查並調整受影響的段落、推導、符號、圖表與引用。保留未受影響的已審核內容，未驗證的新知識先提議，交付前主動審閱全文的連貫性與完整性。

- Concept-aware Editing：修改知識文件時，檢查 review/state.json 中引用該文件的 Concepts，確認仍由正文支撐。僅調整來源位置可直接更新，涉及複習範圍或核心知識變更時先向學習者提議，依 [review/README.md](review/README.md) 處理。

## Learning（ChatGPT）

- 流程：Explore、Reconstruct（不看原始資料，獨立重建知識）、Validate（一次提出一個問題或反例，由學習者自行修正）、Consolidate（只把已驗證的理解寫成文件）。依主題重要性調整深度，不必每次走完全部步驟
- Consolidate 後，提議將已驗證的 Core Knowledge 納入 Spaced Repetition，學習者同意後依 [review/README.md](review/README.md) 登錄與複習。排程只看 FSRS queue，不建立固定日期的複習提醒

## Implementation（Local AI）

- 只實作學習者 review 過的內容。不自行加入未驗證的知識或關聯，改為向學習者提議
- 知識文件存放於 docs/<domain>/<topic>/index.html，新增主題時更新 docs/index.html
- 修改保持最小。沒有具體需求時，不加入 dependency、自動化或空分類
- 發布前檢查公式、範例、圖表與連結。不發布機密或未經授權的內容
