export const week16Info = {
 zh:{title:"AI 程式設計工具（二）",summary:"兩個分頁顯示相同的三筆回饋，下載的分析語言卻不同。用 AI 代理追查 Django 匯出流程，審查修改並驗證舊連結。",tag:"AI 代理 · Django · 測試",outcomes:["用工具紀錄核對代理的推論","用版本號判斷匯出連結是否過期","驗證 Excel 內容並審查程式差異"]},
 en:{title:"AI Coding Tools II",summary:"Two browser tabs show the same IDs but export different languages. Trace a Django request with an agent, review its edits and test stale links.",tag:"Agents · Django · Tests",outcomes:["Check an agent’s reasoning against tool logs","Detect stale export links using revisions","Verify workbook contents and review the diff"]},
 ja:{title:"AIプログラミングツール②",summary:"2つのタブでIDは同じなのに出力言語が違う。エージェントとDjangoの処理を調査し、修正内容と古いリンクの動作を検証する。",tag:"エージェント · Django · テスト",outcomes:["操作ログを根拠に推論を検討する","版番号を使って古いリンクを検出する","Excelの内容とコードの差分を確認する"]}
};
export const week16ResourceNote = {
 zh:"範例包含修正前後的 Django 專案、相同的 45 項測試、程式差異和三語說明。使用 Python 3.12，首次安裝套件需要網路。demo 模式不需要 API 金鑰。",
 en:"The ZIP includes both Django projects, 45 identical tests, the patch and guides in three languages. Use Python 3.12. Package installation needs a connection. Demo mode needs no API key.",
 ja:"修正前後のDjangoプロジェクト、共通のテスト45件、差分、3言語の手順を収録。Python 3.12を使用。初回のインストールには通信が必要です。デモはAPIキーなしで動作します。"
};
export const week16Ranges = [[1, 6], [7, 12], [13, 18], [19, 24], [25, 30], [31, 36], [37, 42]];
export const week16Chapters = {"zh": ["兩個分頁與同一份資料", "開發環境與代理工具", "代理如何追蹤程式", "測試失敗與驗收規格", "代理修改與物件責任", "第二輪除錯與驗證", "審查、復原與交付"], "en": ["Two tabs and one dataset", "Project setup and agent tools", "Tracing code with an agent", "Failing tests and acceptance criteria", "Agent edits and object responsibilities", "A second debugging pass", "Review, recovery and handoff"], "ja": ["2つのタブと1つのデータセット", "開発環境とエージェント", "エージェントによるコード調査", "失敗するテストと受け入れ条件", "エージェントによる変更と責務", "再調査と検証", "レビュー、復元、引き継ぎ"]};
