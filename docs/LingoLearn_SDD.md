# LingoLearn 軟體需求規格書 (SDD)

## 1. 鐵律 /constitution
/constitution 建立一個以 Chakra UI 為基礎的「行動裝置優先」語言學習應用程式 (LingoLearn)。
- 核心技術：React, Chakra UI, Framer Motion (手勢互動), React.memo (效能優化)。
- 核心設計：溫暖藍綠配色、最小按鈕尺寸 44px、符合 iOS/Android 設計規範。
- 效能標準：大量單字列表需實作虛擬滾動 (Virtual Scrolling)，確保流暢度。
- 資料存取：本地端優先 (Offline-first)，使用 LocalStorage 儲存進度。

---

## 2. 規範 /specify
/specify 構建 LingoLearn 應用程式原型，包含以下模組：

- **介面結構：**
  - **頂部導覽 (TopNav)：** 顯示課程名稱與線性進度條。
  - **底部標籤 (BottomTabs)：** 首頁、練習、進度、設定。
- **單字學習模組：**
  - 支援點擊翻轉、發音播放、左右滑動切換卡片。
- **練習測驗模組：**
  - 提供選擇、填空、聽力題。具備即時回饋、答案計時器與進度指示。
- **學習進度模組：**
  - 展示每日學習統計圖、連續天數、掌握詞彙量與成就徽章。
- **響應式佈局：**
  - 手機 (<768px)：單列全螢幕。
  - 平板 (768px-1024px)：兩列佈局 + 側邊導航。
  - 桌面 (>1024px)：三列佈局，展示更多詳細資訊。
- **深色模式切換：**
  - 支援系統跟隨或手動切換深色/淺色主題，具備持久化存儲功能。
- **後台管理模組：**
  - 提供 `/admin` 頁面，供管理員手動錄入單字，包含單字、釋義、例句、音標、分類與難度。

---

## 3. 澄清 /clarify
/clarify
- Q: 發音功能是否需要介接外部 Web Speech API 或預錄音檔？ (預設：使用 Web Speech API)
- Q: 「練習答案支援拖曳排序」是否僅限於特定題型？ (預設：僅限於排序題)
- Q: 下拉刷新 (Pull-to-refresh) 的資料來源？ (預設：模擬更新本地 Mock 資料)

---

## 4. 計劃 /plan
/plan
- **架構設計：** 使用 React Context 或 Zustand 管理學習狀態。
- **組件策略：**
  - 使用 Chakra UI `Box`, `Flex`, `Grid` 構建響應式 Layout。
  - 引入 `framer-motion` 處理卡片翻轉與滑動手勢。
  - 使用 `react-window` 處理大量單字列表的虛擬滾動。
- **資料模擬：**
  - `vocabList`: `[{id, word, meaning, phonetic, category, difficulty, sentence}]`
  - `userProgress`: `{streak, totalLearned, dailyGoal, dailyStats: []}`
  - `quizData`: `[{type, question, options, answer}]`
- **持久化策略：**
  - 使用 Zustand `persist` 中間件將使用者進度、主題設定與自定義單字儲存於 LocalStorage。

---

## 5. 任務 /tasks
/tasks
- [x] **Phase 1: 基礎架構** - 初始化 Chakra UI Theme (藍綠配色) 與 App Shell (Nav/Tabs)。
- [x] **Phase 2: 單字模組** - 實作 Flashcard 組件，整合點擊翻轉與 Framer Motion 滑動。
- [x] **Phase 3: 練習模組** - 開發 Quiz 引擎，支援計時器、即時回饋與進度條。
- [x] **Phase 4: 進度系統** - 建立統計圖表 (Charts) 與 LocalStorage 持久化邏輯。
- [x] **Phase 5: 優化與細節** - 加入 Skeleton Loading、虛擬滾動與響應式斷點調校。
- [x] **Phase 6: 進階功能** - 實作深色模式切換、150+ 單字擴充與管理員錄入中心。
- [x] **Phase 7: UI 拋光** - 實作動態字體縮放、字體顯示一致化與儀表板互動增強。

---

## 6. 分析 /analyze
/analyze
- **互動衝突分析：** 評估單字卡「左右滑動」與系統預設的「返回手勢」是否衝突，必要時需限制滑動觸發區域。
- **效能分析：** 確保大量單字渲染時，React.memo 能有效避免不必要的 Re-render。
- **無障礙分析：** 確保 Chakra UI 元件符合語意化，且發音按鈕具備適當的 ARIA Label。

---

## 7. 實作 /implement
/implement 啟動專案：請先從 `Theme` 設定與 `App Shell` (頂部與底部導覽) 的基礎結構開始編寫。