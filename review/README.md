# GLS Review 2.0 Pilot

- 使用 review/state.json 作為唯一狀態來源（Pilot 期間限本 branch）。history 同檔保存，避免跨檔更新不一致。
- 所有 Concept 均納入，不建立固定題庫。來源為 state 中的文件及 section anchor。未複習狀態為 null，不捏造歷史評分。
- 使用者詢問待複習項目時，讀取最新 state，執行 scheduler.js 的 queue(state, UTC ISO timestamp)，列出到期及尚未初始化的 Concept。分開標示兩類。
- 開始複習時一次問一題，不先給答案。變換題目但維持相近難度，依文件內容驗證。Again=核心錯誤或無法獨立回憶，Hard=獨立正確但明顯困難，Good=獨立正確，Easy=獨立且輕鬆完整。AI 評分，不根據文字長短或手機輸入速度推估熟悉度。提示後才答對仍為 Again。無法判定時追問，不猜評分。
- 每個已完成 Concept 的評分用 record(state,id,rating,timestamp) 更新，同步寫回 state.json，使用最新 blob SHA 防止覆寫。寫入後重新讀取確認。中斷時已確認的進度仍存在。未完成題目不評分。
- 必須實際執行 scheduler 的數值運算（可使用同等 JavaScript 執行環境），不得由語言模型猜測結果。若不能執行或保存，明確告知，不能宣稱已更新。
- Target Retention 95%，永久追蹤，不設政策性最大間隔。日級排程，無 fuzzing、無分鐘級 learning steps。這是 FSRS 6 核心公式的改編，尚未與官方套件逐筆比對。
- 公開 repo 僅保存 Concept、評分、日期與數值，不保存回答或對話。既有固定提醒於 Pilot 期間保留，避免把提醒本身當成複習紀錄。
- 目前只測試 Quadratic Form，跨 Session 驗證後再整合其他文件。
