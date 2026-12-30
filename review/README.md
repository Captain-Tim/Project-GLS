# GLS Spaced Repetition

## 查詢與出題

- 查詢待複習項目時讀 main 上的 state.json（不用讀 history.json），執行 scheduler.js 的 queue(state, UTC ISO timestamp)。到期的與尚未複習過的 Concept 分開列
- 不建立固定題庫。一次問一題，不先給答案。題目每次可以換、可以跨來源，難度維持相近，對錯以來源文件為準
- 由 AI 評分：Again=核心錯誤或無法獨立回憶，Hard=獨立正確但明顯困難，Good=獨立正確，Easy=獨立且輕鬆完整。提示後才答對仍為 Again。不根據文字長短或手機輸入速度推估熟悉度。無法判定就追問，不猜。沒答完的題目不評分

## 寫入評分

- 數值一律實際執行 scheduler.js 算出，不由語言模型推算。無法執行或無法寫入時明說，不宣稱已更新
- 每個評分依序：
  1. 取得 main 的 head SHA，從該 commit 讀 state.json 與 history.json
  2. 執行 record(state,id,rating,timestamp) 得到 {state,entry}，把 entry 附加到 history 尾端
  3. 執行 validate.js 的 validateUpdate(oldState,oldHistory,newState,newHistory,record)，失敗就停
  4. 兩檔放進同一個 commit，tree 以原 head 的 tree 為基底，parent 為原 head。update_ref 用 expected_sha=原 head、force=false
  5. 從新 commit 讀回兩檔確認內容
- 提交失敗或 head 已變動就停下來重新讀取，不自動重試或覆寫。讀回確認前不宣稱已保存
- repo 是公開的，只存 Concept、評分、日期與數值，不存回答或對話

## 登錄 Concept

- 學習者同意後才登錄新文件。只收 Core Knowledge，不收 Dive Deeper、索引與研究計畫
- 一個 Concept 只有一份排程。新增前跨文件找既有 Concept，核心理解與驗證目標相同就只在既有 Concept 的 sources 加一筆，需要各自理解與驗證才分開
- ID 建立後不改。新 ID 不用文件前綴命名，既有 ID 的前綴（如 qf-）也不代表它屬於哪份文件
- 合併重複 Concept 時保留已評分的 ID。兩邊都有 History 就不合併，交給學習者決定
- 改完 state 先通過 validate.js 的 validate(state, history) 才 commit

## 文件改版與 Concept 維護

- 排版、圖片及文字精簡若不改變核心知識，保留 Concept 與複習紀錄。章節移動或改名時更新 sources，保留 ID 與 FSRS state
- 刪除知識點時先檢查其他來源。若仍有足夠來源，只移除失效引用。若核心知識或驗證目標改變，先向學習者提議修訂、替換或停用 Concept。新增 Concept 也須經學習者同意
- 停用 Concept 須經學習者同意，設定 `retired: true`。保留 ID、FSRS state 與 history，不再出題或寫入評分。移除失效來源後允許 sources 為空。未設定 retired 或為 false 時照常排程，且須至少有一個有效來源
- 恢復停用的 Concept 前確認核心知識不變且來源有效，移除 retired 欄位或設為 false，沿用原排程與紀錄。改變核心知識時勿直接沿用舊 ID 的評分紀錄
- 修改文件與相關 sources 或停用狀態盡量放入同一個 commit，先執行 validate(state, history)。歷史紀錄不得刪除或改寫
