// ============================================================
// Firebase 設定檔（手機頁 index.html 和大螢幕 screen.html 共用）
// Realtime Database 只需要 databaseURL 就能連線。
// ============================================================
export const firebaseConfig = {
  databaseURL: "https://gift-a448f-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "gift-a448f"
};

// 資料在資料庫中的根目錄名稱。每場演出換一個名字，就能保留上一場的資料。
export const ROOT = "christmas2026";
