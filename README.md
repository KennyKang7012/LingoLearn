# LingoLearn 原型專案

這是一個使用 React、TypeScript 和 Chakra UI 構建的語言學習應用程式原型。

## 專案功能

*   **單字學習**：使用翻轉卡片和語音播放功能學習新單字。
*   **互動測驗**：透過選擇題和填空題測試您的學習成果。
*   **進度追蹤**：查看您的學習連續天數（Streak）、經驗值和統計圖表。
*   **響應式設計**：支援行動裝置（底部導航）和桌面裝置（側邊欄）佈局。

## 快速開始

### 1. 環境需求

請確保您的電腦已安裝以下軟體：

*   [Node.js](https://nodejs.org/) (建議 v18 或更高版本)
*   npm (通常隨附於 Node.js)

### 2. 安裝套件

在專案根目錄下執行以下指令以安裝所需依賴套件：

```bash
npm install
```

### 3. 啟動開發伺服器

安裝完成後，使用以下指令啟動本地開發伺服器：

```bash
npm run dev
```

啟動後，瀏覽器通常會自動開啟 `http://localhost:5173/`。如果沒有，請手動點擊終端機顯示的連結。

### 4. 建置專案

若要建置生產環境版本，請執行：

```bash
npm run build
```

建置完成的檔案將位於 `dist` 資料夾中。

### 5. 預覽建置結果

若要預覽建置後的生產版本：

```bash
npm run preview
```

## 常見問題

*   **無法播放語音？**
    請確保您的瀏覽器支援 Web Speech API（Chrome, Edge, Safari 通常皆支援）。

*   **Chakra UI 樣式問題？**
    本專案已針對 Chakra UI v3 進行相容性調整，請確認您已執行 `npm install` 更新所有套件。

## 專案結構

*   `src/components`: UI 元件 (Learning, Quiz, Layout, Profile)
*   `src/pages`: 核心頁面 (Dashboard, Practice, Progress, Admin, Settings)
*   `src/store`: 全域狀態管理與 LocalStorage 持久化 (Zustand)
*   `src/hooks`: 自定義功能鉤子 (ColorMode, Audio, QuizEngine)
*   `src/data`: 精選單字庫 (Mock Data)
*   `specs/`: 專案設計規範與實作計劃文件
