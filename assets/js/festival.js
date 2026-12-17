document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement; // 對應 <html>，若你的 CSS 綁在 body 可改為 document.body
    const toggleBtn = document.getElementById("festival-toggle"); // 若是 class 請改用 document.querySelector(".festival-toggle")
const STORAGE_KEY = "festival";

// 1. 初始化：讀取 localStorage，沒有紀錄時預設為 "true"（可依需求改為 "false"）
const saved = localStorage.getItem(STORAGE_KEY);
const initialState = saved === "false" ? "false" : "true";
root.dataset.festival = initialState;

if (!toggleBtn) return;

// 2. 點擊切換 data-festival 並儲存
toggleBtn.addEventListener("click", () => {
    const isCurrentlyOn = root.dataset.festival === "true";
    const nextState = isCurrentlyOn ? "false" : "true";

    root.dataset.festival = nextState;
    localStorage.setItem(STORAGE_KEY, nextState);
});
});
