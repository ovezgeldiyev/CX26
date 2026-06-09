// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var menuClose = document.getElementById("menuClose");
var main = document.getElementById("main");

var body = document.body;
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  main.classList.toggle("active");
};
menuClose.onclick = function () {
  menu.classList.remove("active");
  menuBtn.classList.remove("active");
  body.classList.remove("active");
  main.classList.remove("active");
};
// menu end

// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.pageYOffset >= 200) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
const links = document.querySelectorAll(".link");
const sections = document.querySelectorAll(".anchor");
function changeLinkState() {
  let index = sections.length;
  while (--index && window.scrollY + 100 < sections[index].offsetTop) {}
  links.forEach((link) => link.classList.remove("active"));
  links[index]?.classList.add("active");
}
links.forEach((e) => {
  onLinkClick(e);
});
function onLinkClick(linkItem) {
  linkItem.addEventListener("click", function () {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    main.classList.remove("active");
  });
}
window.onscroll = function () {
  changeLinkState();
  scrollFunc();
};
// scroll end
// tab start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      console.log("now active");
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// tab end
// modal start
const modallBtns = document.querySelectorAll(".modallBtn");
const modallItems = document.querySelectorAll(".modall");

document.querySelectorAll(".modallClose").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const modalId = e.target.dataset.modal;
    document.querySelector("#" + modalId).classList.remove("active");
    document.body.classList.remove("active");
    lenis.start();
  });
});

modallBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    const tabId = btn.getAttribute("data-tab");
    const currentTab = document.querySelector(tabId);
    modallBtns.forEach((b) => b.classList.remove("active"));
    modallItems.forEach((m) => m.classList.remove("active"));
    currentTab.classList.add("active");
    document.body.classList.add("active");

    lenis.stop();
  });
});

window.addEventListener("click", (event) => {
  modallItems.forEach((modal) => {
    if (modal === event.target) {
      modal.classList.remove("active");
      document.body.classList.remove("active");
      lenis.start();
    }
  });
});
// modal end

// rotate start
// const text = document.getElementById("image-text");
// const originalText = text.innerText;
// const spacedText = originalText + " ";
// const chars = spacedText.split("");
// const totalChars = chars.length;
// const angleIncrement = 360 / totalChars;

// text.innerHTML = chars
//   .map(
//     (char, i) =>
//       `<span class="char" style="transform: rotate(${
//         i * angleIncrement
//       }deg);">${char}</span>`
//   )
//   .join("");
// rotate end

// slider start
var productThumbs = new Swiper(".quotes__slider", {
  spaceBetween: 0,
  slidesPerView: 1,
  effect: "fade",
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});
// slider end

// timer start
const countdowns = document.querySelectorAll(".countdown__row");
countdowns.forEach((countdown) => {
  let endDate = new Date(countdown.getAttribute("data-date"));
  let upgradeTime = endDate - Date.now();
  let seconds = upgradeTime / 1000;

  const timer = () => {
    let days = Math.floor(seconds / 86400);
    let hoursLeft = seconds - days * 86400;
    let hours = Math.floor(hoursLeft / 3600);
    let minutesLeft = hoursLeft - hours * 3600;
    let minutes = Math.floor(minutesLeft / 60);
    let remainingSeconds = Math.floor(seconds % 60);

    const pad = (n) => (n < 10 ? "0" + n : n);

    countdown.innerHTML =
      "<span><b>" +
      pad(days) +
      "</b><small>Days</small></span>" +
      "<span><b>" +
      pad(hours) +
      "</b><small>Hours</small></span>" +
      "<span><b>" +
      pad(minutes) +
      "</b><small>Minutes</small></span>" +
      "<span><b>" +
      pad(remainingSeconds) +
      "</b><small>Seconds</small></span>";

    if (seconds <= 0) {
      clearInterval(countdownTimer);
      countdown.innerHTML = "Completed";
    } else {
      seconds--;
    }
  };

  timer();
  let countdownTimer = setInterval(timer, 1000);
});
// timer end

// truck animation start
document.addEventListener("DOMContentLoaded", function () {
  const truck = document.querySelector(".truck");
  const heroFoot = document.querySelector(".heroFoot");

  if (!truck || !heroFoot) return;

  truck.className = "truck";
  const stopOffset = 220;

  function getBreakpointValues() {
    const width = window.innerWidth;

    if (width <= 540) {
      return { startLeft: 50, endOffset: 115 };
    } else if (width <= 750) {
      return { startLeft: 60, endOffset: 155 };
    } else if (width <= 930) {
      return { startLeft: 68, endOffset: 190 };
    } else {
      return { startLeft: 68, endOffset: 205 };
    }
  }

  function updateTruckPosition() {
    const heroRect = heroFoot.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const containerWidth = heroFoot.offsetWidth;

    const { startLeft, endOffset } = getBreakpointValues();
    const endLeft = containerWidth - endOffset;

    let progress = 0;
    const heroBottomFromTop = heroRect.bottom;

    if (heroBottomFromTop < stopOffset) {
      progress = 1;
    } else if (heroBottomFromTop < windowHeight) {
      progress =
        1 - (heroBottomFromTop - stopOffset) / (windowHeight - stopOffset);
    } else {
      progress = 0;
    }

    progress = Math.max(0, Math.min(1, progress));
    const newLeft = startLeft + (endLeft - startLeft) * progress;
    truck.style.left = `${newLeft}px`;
  }

  window.addEventListener("scroll", updateTruckPosition);
  window.addEventListener("resize", updateTruckPosition);
  updateTruckPosition();
});
// truck animation end
