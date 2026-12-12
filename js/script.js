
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

// 如果当前网页有这个表单，才执行里面的代码（这样其他页面共用同一个 script.js 也不会报错）
if (form) {
  // 当用户点击 "Book Now"（submit 提交表单）时触发
  form.addEventListener("submit", function (event) {
    // 阻止浏览器默认刷新页面（不然提示框和彩带一闪就没了）
    event.preventDefault();

    // form.checkValidity() 会自动检查 HTML 里所有写了 required 的格子有没有填对
    if (form.checkValidity()) {
      // 【情况 A：全部必填资料都填好了】
      // 1. 删掉 d-none，让绿色的 "Thank you! Your reservation..." 成功提示框显示出来
      thanks.classList.remove("d-none");

      // 2. 清空表单里刚刚填的文字，并移除红色错误边框
      form.reset();
      form.classList.remove("was-validated");

      // 3. 喷出庆祝彩带烟花（调用 HTML 底部引入的 canvas-confetti 库）
      confetti({
        particleCount: 120,           // 彩带数量（想多一点可以改 150）
        spread: 70,                   // 散开角度
        origin: { y: 0.7 },           // 从屏幕偏下方 70% 的高度往上喷
        disableForReducedMotion: true // 尊重系统“减少动画”设置（老师原本的设定）
      });

    } else {
      // 【情况 B：有资料没填，或 Email 格式不对】
      // 1. 确保绿色成功提示框保持隐藏
      thanks.classList.add("d-none");

      // 2. 加上 Bootstrap 的 was-validated 类，HTML 里写的红字（invalid-feedback）就会自动跳出来
      form.classList.add("was-validated");
    }
  });
}

// =====================================================================
// 2. TOOLTIPS 鼠标悬停小提示（完全照搬老师 script.js）
// =====================================================================
// 开启地图图片和 Book Now 按钮上的 data-bs-toggle="tooltip" 黑色小气泡提示
const tips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tips.forEach(function (tip) {
  new bootstrap.Tooltip(tip);
});



/*///////////////////////////*/
/*TOP SELLER SCRIPT*/
const slider = document.getElementById("sellerSlider");
const track = slider.querySelector(".seller-track");

// 複製原本的四張 Card
const originalCards = Array.from(track.children);

originalCards.forEach(function(card) {
    const clone = card.cloneNode(true);
    track.appendChild(clone);
});

// 計算原本四張 Card 的總距離
const loopPoint = track.children[originalCards.length].offsetLeft;

let autoSpeed = 0.6;
let isDragging = false;
let isHovering = false;
let startX = 0;
let scrollStart = 0;

// 自動滑動
function autoSlide() {

    if (!isDragging && !isHovering) {
        slider.scrollLeft += autoSpeed;

        // 到達複製 Card 的起點時，無縫接回第一組
        if (slider.scrollLeft >= loopPoint) {
            slider.scrollLeft -= loopPoint;
        }
    }

    requestAnimationFrame(autoSlide);
}

autoSlide();

// Mouse 移進 Slider 時暫停
slider.addEventListener("mouseenter", function() {
    isHovering = true;
});

// Mouse 離開 Slider 時繼續
slider.addEventListener("mouseleave", function() {
    isHovering = false;
});

// 開始拖曳
slider.addEventListener("pointerdown", function(e) {
    isDragging = true;
    startX = e.clientX;
    scrollStart = slider.scrollLeft;

    slider.setPointerCapture(e.pointerId);
});

// 左右拖曳
slider.addEventListener("pointermove", function(e) {
    if (!isDragging) return;

    const distance = e.clientX - startX;
    slider.scrollLeft = scrollStart - distance;
});

// 放開滑鼠
slider.addEventListener("pointerup", function() {
    isDragging = false;
});

slider.addEventListener("pointercancel", function() {
    isDragging = false;
});