// LOADING SCREEN: count to 100, then fade out (first, so nothing below can stop it)
const loader = document.querySelector(".loader");
if (loader) {
const count = loader.querySelector(".loader-count");
let number = 0;
let pageReady = false;
window.addEventListener("load", function () {
pageReady = true;
});
// COUNTER: add 1 every 12 ms; wait at 90 until the page is ready
const timer = setInterval(function () {
if (number < 90 || pageReady) {
number = number + 1;
count.textContent = number;
}
if (number === 100) {
clearInterval(timer);
loader.classList.add("done");
}
}, 12); 
}


// 老师原本 js/script.js 里的代码（不用改，直接保留在 js/script.js 里）：
const form = document.querySelector("#contact-form");
const thanks = document.querySelector("#form-thanks");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // 阻止网页刷新

    if (form.checkValidity()) {
      // 1. 如果用户填好了必填栏，就显示绿色的成功提示框
      thanks.classList.remove("d-none");
      form.reset();
      form.classList.remove("was-validated");

      // 2. 喷出庆祝彩带（canvas-confetti）
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.7 },
        disableForReducedMotion: true
      });
    } else {
      // 3. 如果用户漏填了必填栏，就显示红色提示字
      thanks.classList.add("d-none");
      form.classList.add("was-validated");
    }
  });
}