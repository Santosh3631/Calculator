let display = document.getElementById("display-text");
let buttons = document.querySelectorAll("button");
let str = "";

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    let value = e.target.innerText;
    if (value == "=") {
      str = eval(str);
      display.value = str;
    } 
    else if (value == "AC") {
      str = "";
      display.value = str;
    }
     else if (value == "DEL") {
      str = str.slice(0, -1);
      display.value = str;
    }
     else {
      str += value;
      display.value = str;
    }
  });
});
