# GLS Spaced Repetition 2.0

- 使用 review/state.json 作為目前狀態的唯一來源（正式資料位於 main branch）。review/history.json 保存 append-only 複習紀錄，查詢 queue 時不需讀取 History。
- 已登錄文件的 Core Knowledge 均納入，不建立固定題庫。schema 3 採 Concept-centric：頂層 sources 為文件索引（source key → path、sha），每個 Concept 的 sources 為非空陣列，每筆包含 document（source key）與 section（anchor）。一個 Concept 只有一份 FSRS 狀態，可有多個來源。未複習狀態為 null，不捏造歷史評分。
- 使用者詢問待複習項目時，讀取最新 state，執行 scheduler.js 的 queue(state, UTC ISO timestamp)，列出到期及尚未初始化的 Concept。分開標示兩類。
- 開始複習時一次問一題，不先給答案。變換題目但維持相近難度，依文件內容驗證。Again=核心錯誤或無法獨立回憶，Hard=獨立正確但明顯困難，Good=獨立正確，Easy=獨立且輕鬆完整。AI 評分，不根據文字長短或手機輸入速度推估熟悉度。提示後才答對仍為 Again。無法判定時追問，不猜評分。
- 每個已完成 Concept 的評分依 Read → Calculate → Validate → Commit → Verify 更新。先取得最新 branch head SHA，從該 commit 讀取 state 與 history。執行 scheduler.js 的 record(state,id,rating,timestamp)，取得 {state,entry}，將 entry 附加至原 history。
- 執行 validate.js 的 validateUpdate(oldState,oldHistory,newState,newHistory,record)，確認數值、歷史保留及排程結果。驗證失敗即停止。
- 以同一 Git tree、commit 更新 state.json 與 history.json，保留其他檔案，parent 為原 head。update_ref 使用 expected_sha=原 head，force=false。若版本不一致或提交失敗，停止並重新讀取，不自動覆寫或重試。成功後從新 commit 讀回兩檔確認內容與 branch head。未確認不得宣稱保存成功。未完成題目不評分。
- 必須實際執行 scheduler 的數值運算（可使用同等 JavaScript 執行環境），不得由語言模型猜測結果。若不能執行或保存，明確告知，不能宣稱已更新。
- Target Retention 95%，永久追蹤，不設政策性最大間隔。日級排程，無 fuzzing、無分鐘級 learning steps。這是 FSRS 6 核心公式的改編，尚未與官方套件逐筆比對。
- 公開 repo 僅保存 Concept、評分、日期與數值，不保存回答或對話。FSRS queue 為唯一複習排程，不再使用固定提醒。
- 已納入 Communications 全部 8 份正式知識文件的 Core Knowledge，Finance 暫不納入。未來新增文件須經學習者同意後登錄。新增前跨文件檢查既有 Concept，若核心理解與驗證目標相同，只增加 sources，不新增 Concept。不同應用若需要獨立理解與驗證才分開。ID 是穩定知識識別碼，舊 ID 的文件前綴不代表知識歸屬，新增 ID 不依文件命名。出題可跨來源，但不將不同來源當成獨立複習項目。合併未複習的重複 Concept 時保留既有已評分 ID；若雙方有 History，不自動合併或覆寫評分。排除 Dive Deeper、索引及研究計畫。新增 Concept 的 d、s、last、due 為 null，保留既有 ID、狀態及 History。
