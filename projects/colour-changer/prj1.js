const buttons = document.querySelectorAll(".button");
const body = document.querySelector("body");

buttons.forEach(function (button) {
  // console.log(button);
  button.addEventListener("click", function (e) {
    // console.log(e);
    // console.log(e.target);

    if (e.target === red) {
      // body.style.backgroundColor = e.target.id
      body.style.backgroundColor = "#991b1b";
    } else if (e.target === yellow) {
      body.style.backgroundColor = "#f59e0b";
    } else if (e.target === green) {
      body.style.background = "#166534";
    } else {
      body.style.backgroundColor = "#334155";
    }
  });
});
