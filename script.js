document.addEventListener("DOMContentLoaded", function () {
  var welcomeBtn = document.getElementById("welcomeBtn");
  var welcomeMsg = document.getElementById("welcomeMsg");
  var themeBtn = document.getElementById("themeBtn");
  var prosBtn = document.getElementById("prosBtn");
  var prosSection = document.getElementById("prosSection");

  // 1) زر رسالة الترحيب
  welcomeBtn.addEventListener("click", function () {
    var hour = new Date().getHours();
    var greeting = hour < 12 ? "صباح الخير" : "مساء الخير";
    welcomeMsg.textContent =
      greeting + "! أهلاً بك في تقرير التجارة الإلكترونية. أتمنى لك قراءة ممتعة.";
    welcomeMsg.hidden = false;
  });

  // 2) تبديل الوضع الليلي
  themeBtn.addEventListener("click", function () {
    var isDark = document.body.classList.toggle("dark");
    themeBtn.textContent = isDark ? "الوضع الفاتح" : "الوضع الليلي";
    themeBtn.setAttribute("aria-pressed", String(isDark));
  });

  // 3) إظهار/إخفاء قسم المزايا والتحديات
  prosBtn.addEventListener("click", function () {
    var willHide = !prosSection.hidden;
    prosSection.hidden = willHide;
    prosBtn.textContent = willHide ? "إظهار المزايا والتحديات" : "إخفاء المزايا والتحديات";
    prosBtn.setAttribute("aria-expanded", String(!willHide));
  });
});
