var display = document.getElementById("display");
function append(value) {
  display.value += value;
}
function clearDisplay() {
  display.value = "";
}
function delChar() {
  display.value = display.value.slice(0, -1);
}
function calculate() {
    //I have used eval here to evaluate the expression in the display.
    //This has allowed me to perform calculations based on the user input.
    //It has reduced the need for If Conditions and Switch Cases.
  display.value = eval(display.value);
}
