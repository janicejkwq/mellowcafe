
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



// contact



const form = document.querySelector("#contact-form");
const thanks = document.querySelector("#form-thanks");

// only website have this form will be working
if (form) {
  // Book Now
  form.addEventListener("submit", function (event) {
    // avoid refresh page
    event.preventDefault();

    // form.checkValidity() will check write required in box (in html)
    if (form.checkValidity()) {
      // all form be fill
      // Thank you! Your reservation...
      thanks.classList.remove("d-none");

      // reset and remove alert
      form.reset();
      form.classList.remove("was-validated");

      //effect canvas-confetti
      confetti({
        particleCount: 120,          
        spread: 70,                  
        origin: { y: 0.7 },           
        disableForReducedMotion: true
      });

    } else {
      // fill incorrect hide green feedback
      thanks.classList.add("d-none");


      form.classList.add("was-validated");
    }
  });
}

// tips for book now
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



// 3. DESSERT PAGE TAB , Footer Pastries Ice Cream 

function openDessertTab() {
  // 1. exp: "#tabPastries" or "#tabIceCream"）
  const hash = window.location.hash;

  // 2. only have (tab) only can work
  if (hash) {
    // 3. data-bs-target="#tabPastries"）
    const tabButton = document.querySelector('[data-bs-target="' + hash + '"]');

    // 4. if have have tab，will use Bootstrap inside Tab funtion to pop up (show page)
    if (tabButton) {
      new bootstrap.Tab(tabButton).show();
    }
  }
}

// exp a: contact.html clicl link ，page auto switch
openDessertTab();

// exp b：if user in menu-dessert.html，click footer link，also will switch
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