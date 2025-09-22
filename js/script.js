// مثال بسيط: رسالة ترحيب في الكونسول
console.log("مرحباً بكم في موقع برايت جولد!");

// مثال: لما يضغط المستخدم زر إرسال بالفورم
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("تم إرسال رسالتك بنجاح ✅");
    
