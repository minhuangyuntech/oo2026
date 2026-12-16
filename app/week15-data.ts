export const week15Info = {
  zh:{title:"AI 程式設計工具（一）",summary:"以 Django 回饋分析器示範 AI 補全、代理分工與程式審查。用 Git 保存修改、合併分支，再找出選錯三筆回饋的提交。",tag:"AI 工具 · Git · GitHub",outcomes:["為補全、調查與跨檔案修改選擇工具","用 Git 與 GitHub 審查、測試及整合改動","比較多代理的工作範圍，透過 git bisect 追查錯誤"]},
  en:{title:"AI Coding Tools I",summary:"Trace an Excel export in Django, review AI edits and coordinate coding agents. Use Git history to find the change that selected the wrong three rows.",tag:"AI tools · Git · GitHub",outcomes:["Choose tools for completion, investigation and multi-file edits","Review and integrate tested changes with Git and GitHub","Coordinate agents and find a regression with git bisect"]},
  ja:{title:"AIプログラミングツール①",summary:"Djangoの出力処理を追い、AIの変更と複数エージェントの分担を確認します。Gitの履歴から、誤った3件を抽出した原因を探ります。",tag:"AIツール · Git · GitHub",outcomes:["補完・調査・複数ファイル編集の手段を選ぶ","GitとGitHubで変更を検証・統合する","エージェントの作業を分担しgit bisectで不具合を追跡する"]}
};
export const week15Ranges = [[1,7],[8,14],[15,21],[22,27],[28,33],[34,42],[43,52],[53,57],[58,68],[69,76],[77,84]];
export const week15Chapters = {
  zh:["程式設計思維與開發現況","AI 開發工具比較","編輯器補全與提示詞","Django 匯出案例","Git 版本控制","代理修改與測試","GitHub 協作與衝突處理","終端機與雲端代理","Orca 與 Oh My Pi","Git 深入解析：三份內容","Git 深入解析：合併與除錯"],
  en:["Design and industry trends","Comparing AI tools","Editor and prompt techniques","Tracing a Django export","Git basics","Agent edits and tests","GitHub and merge conflicts","Terminal and cloud agents","Orca and Oh My Pi","Git in depth · Three states","Git in depth · Merges and debugging"],
  ja:["設計と開発の現状","AI開発ツールの比較","補完とプロンプト","Djangoの出力処理","Gitの基礎","変更とテスト","GitHubと競合解決","端末とクラウド","OrcaとOh My Pi","Git詳解・三つの状態","Git詳解・統合と調査"]
};
export const week15ResourceNote = {
  zh:"第 69–84 頁使用 Git 離線範例庫。解壓縮後依 README.zh-TW.md 操作，需 Git 2.28 以上與 Python 3.8 以上，不需 GitHub 帳號。第 22 頁起的 Django 案例沿用第 14 週專案。",
  en:"Slides 69–84 use the offline Git lab. Unzip it and open README.en.md. Git 2.28+ and Python 3.8+ are required. No GitHub account is needed. The Django case starting on slide 22 uses the Week 14 project.",
  ja:"69〜84枚目はGitオフライン教材を使います。展開してREADME.ja.mdを開きます。Git 2.28以上とPython 3.8以上が必要です。GitHubアカウントは不要です。22枚目からのDjango例は第14週のプロジェクトを使います。"
};
