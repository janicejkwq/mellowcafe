
// LOADING SCREEN: count to 100, then fade out
const loader = document.querySelector(".loader");

if (loader) {

    // CHECK: Is this page being refreshed?
    const navigationType = performance.getEntriesByType("navigation")[0]?.type;

    // Check whether user is returning from another page
    const cameFromAnotherPage = sessionStorage.getItem("cameFromAnotherPage");

    // Show loading when entering homepage directly or refreshing
    if (!cameFromAnotherPage || navigationType === "reload") {

        // Clear previous page record
        sessionStorage.removeItem("cameFromAnotherPage");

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

    } else {

        // Skip loading when returning from another page
        loader.classList.add("done");
        sessionStorage.removeItem("cameFromAnotherPage");

    }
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

if (slider) {

    const track = slider.querySelector(".seller-track");

    if (track) {

        // COPY THE HOLD Card
        const originalCards = Array.from(track.children);

        originalCards.forEach(function(card) {
            const clone = card.cloneNode(true);
            track.appendChild(clone);
        });

        // CARCULATE THE CARD WIDTH
        const loopPoint =
            track.children[originalCards.length].offsetLeft -
            track.children[0].offsetLeft;

        let autoSpeed = 0.6;
        let isDragging = false;
        let isHovering = false;
        let startX = 0;
        let scrollStart = 0;

        // AUTOMATICALLY CHANGE AND LOAD
        function autoSlide() {

            if (!isDragging && !isHovering) {

                slider.scrollLeft += autoSpeed;

                if (slider.scrollLeft >= loopPoint) {
                    slider.scrollLeft -= loopPoint;
                }
            }

            requestAnimationFrame(autoSlide);
        }

        autoSlide();

        // HOVER TO STOP
        slider.addEventListener("mouseenter", function() {
            isHovering = true;
        });

        // HOVER OUT TO CONTINUE
        slider.addEventListener("mouseleave", function() {
            isHovering = false;
        });

        // SLIDERS
        slider.addEventListener("pointerdown", function(e) {
            isDragging = true;
            startX = e.clientX;
            scrollStart = slider.scrollLeft;

            slider.setPointerCapture(e.pointerId);
        });

        // SLIDER TO LEFT AND RIGHT
        slider.addEventListener("pointermove", function(e) {

            if (!isDragging) return;

            const distance = e.clientX - startX;

            slider.scrollLeft = scrollStart - distance;

            // DRAG AND ALSO CONTINUE CHANGING
            if (slider.scrollLeft >= loopPoint) {
                slider.scrollLeft -= loopPoint;
                scrollStart -= loopPoint;
            }

            if (slider.scrollLeft <= 0) {
                slider.scrollLeft += loopPoint;
                scrollStart += loopPoint;
            }
        });

        // STOP FOR DRAG
        slider.addEventListener("pointerup", function() {
            isDragging = false;
        });

        slider.addEventListener("pointercancel", function() {
            isDragging = false;
        });

    }
}


// =====================================================================
// 3. DESSERT PAGE TAB 自动切换（让 Footer 的 Pastries / Ice Cream 链接直接打开对应分页）
// =====================================================================
function openDessertTab() {
  // 1. 抓取当前网址最后面的 #名字（例如 "#tabPastries" 或 "#tabIceCream"）
  const hash = window.location.hash;

  // 2. 如果网址后面有带 #名字，才继续执行
  if (hash) {
    // 3. 在网页里找拥有对应 data-bs-target 的按钮（例如 data-bs-target="#tabPastries"）
    const tabButton = document.querySelector('[data-bs-target="' + hash + '"]');

    // 4. 如果有找到这个按钮，就调用 Bootstrap 内置的 Tab 功能把它切换出来
    if (tabButton) {
      new bootstrap.Tab(tabButton).show();
    }
  }
}

// 情况 A：用户从别的页面（例如 contact.html）点链接跳过来时，网页一加载就自动切换
openDessertTab();

// 情况 B：如果用户人已经在 menu-dessert.html 里面，往下滑点 Footer 链接时，也立刻切换
window.addEventListener("hashchange", openDessertTab);








/*OUR SPACE - INFINITE CAROUSEL*/
document.addEventListener("DOMContentLoaded", function () {
    const spaceSection = document.querySelector("#ourSpaceCarousel");

    if (!spaceSection) return;

    const track = spaceSection.querySelector(".our-space-track");
    const slides = Array.from(spaceSection.querySelectorAll(".space-slide"));
    const prevButton = spaceSection.querySelector(".space-prev");
    const nextButton = spaceSection.querySelector(".space-next");
    const total = slides.length;

    if (!track || total === 0) return;

    let currentIndex = 0;
    let startX = 0;
    let endX = 0;
    let isDragging = false;

    const spaceReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const spaceDesktop = window.matchMedia(
        "(hover: hover) and (pointer: fine) and (min-width: 992px)"
    ).matches;

    function updateSpaceCarousel() {
        const width = track.clientWidth || window.innerWidth;

        const step = width <= 576
            ? 90
            : width <= 991
            ? 145
            : 195;

        slides.forEach((slide, index) => {
            let offset = ((index - currentIndex + 2 + total) % total) - 2;
            let distance = Math.abs(offset);

            let scale =
                distance === 0 ? 1 :
                distance === 1 ? 0.86 : 0.74;

            let opacity =
                distance === 0 ? 1 :
                distance === 1 ? 0.96 : 0.9;

            let rotate =
                offset === 0 ? 0 :
                offset === -1 ? 18 :
                offset === 1 ? -18 :
                offset < -1 ? 26 : -26;

            slide.style.setProperty("--space-x", `${offset * step}px`);
            slide.style.setProperty("--space-scale", scale);
            slide.style.setProperty("--space-rotate", `${rotate}deg`);
            slide.style.setProperty("--space-opacity", opacity);
            slide.style.setProperty("--space-z", 10 - distance);

            slide.classList.remove("is-active");
            slide.setAttribute("aria-hidden", offset === 0 ? "false" : "true");
        });

        requestAnimationFrame(() => {
            slides[currentIndex].classList.add("is-active");
        });
    }

    function nextSpaceSlide() {
        currentIndex = (currentIndex + 1) % total;
        updateSpaceCarousel();
    }

    function prevSpaceSlide() {
        currentIndex = (currentIndex - 1 + total) % total;
        updateSpaceCarousel();
    }

    if (nextButton) nextButton.addEventListener("click", nextSpaceSlide);
    if (prevButton) prevButton.addEventListener("click", prevSpaceSlide);

    track.addEventListener("pointerdown", function (event) {
        startX = event.clientX;
        endX = startX;
        isDragging = true;
        track.classList.add("is-dragging");
        track.setPointerCapture(event.pointerId);
    });

    track.addEventListener("pointermove", function (event) {
        if (!isDragging) return;
        endX = event.clientX;
    });

    function finishSpaceSwipe() {
        if (!isDragging) return;
        const distance = endX - startX;

        if (Math.abs(distance) > 45) {
            if (distance < 0) {
                nextSpaceSlide();
            } else {
                prevSpaceSlide();
            }
        }

        isDragging = false;
        track.classList.remove("is-dragging");
    }

    track.addEventListener("pointerup", finishSpaceSwipe);
    track.addEventListener("pointercancel", finishSpaceSwipe);

    spaceSection.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") nextSpaceSlide();
        if (event.key === "ArrowLeft") prevSpaceSlide();
    });

    const spaceTiltItems = spaceSection.querySelectorAll(".space-slide-inner");

    if (
        spaceDesktop &&
        !spaceReducedMotion &&
        typeof VanillaTilt !== "undefined"
    ) {
        VanillaTilt.init(spaceTiltItems, {
            max: 8,
            reverse: true,
            scale: 1.02,
            speed: 500,
            glare: true,
            "max-glare": 0.15,
            perspective: 1000,
            gyroscope: false
        });
    }

    window.addEventListener("resize", updateSpaceCarousel);
    updateSpaceCarousel();
});