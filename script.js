// 平滑滚动：点击导航链接或按钮时滚动到对应区域
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    var targetId = link.getAttribute("href");
    var targetElement = document.querySelector(targetId);

    if (targetElement) {
      event.preventDefault();
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// 返回顶部按钮：页面向下滚动后显示，点击回到 Hero 区域
var backToTopButton = document.querySelector(".back-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 500) {
    backToTopButton.classList.add("show");
  } else {
    backToTopButton.classList.remove("show");
  }
});

backToTopButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// 按钮交互：点击主要按钮时添加短暂的按压反馈
document.querySelectorAll(".btn").forEach(function (button) {
  button.addEventListener("mousedown", function () {
    button.style.transform = "translateY(-1px) scale(0.98)";
  });

  button.addEventListener("mouseup", function () {
    button.style.transform = "";
  });

  button.addEventListener("mouseleave", function () {
    button.style.transform = "";
  });
});
