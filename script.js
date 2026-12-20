
// نمایش پیام خوش‌آمدگویی
console.log("Welcome to AMIR Website!");

// افکت ورود بخش‌ها هنگام اسکرول
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.15
});

sections.forEach(section => {
  observer.observe(section);
});

// نمایش سال جاری
const footer = document.querySelector("footer");

if (footer) {
  footer.innerHTML =
    `© ${new Date().getFullYear()} AMIR - All Rights Reserved`;
}
