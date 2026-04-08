const nicknameInput = document.querySelector("#nickname");
const greetButton = document.querySelector("#greet-button");
const greetResult = document.querySelector("#greet-result");

const bulb = document.querySelector("#bulb");
const bulbButton = document.querySelector("#bulb-button");

const counterValue = document.querySelector("#counter-value");
const plusButton = document.querySelector("#plus-button");
const minusButton = document.querySelector("#minus-button");
const plus5Button = document.querySelector("#plus-5-button");
const resetButton = document.querySelector("#reset-button");

let count = 0;
let isBulbOn = false;

function renderCounter() {
  counterValue.textContent = String(count);
}

function renderBulb() {
  bulb.classList.toggle("is-on", isBulbOn);
  bulbButton.textContent = isBulbOn ? "关灯，省点电费" : "开灯，点亮页面";
}

greetButton.addEventListener("click", () => {
  const nickname = nicknameInput.value.trim();

  if (!nickname) {
    greetResult.textContent = "先输入一个名字，不然我不知道该叫你什么。";
    return;
  }

  greetResult.textContent = `你好，${nickname}。欢迎来到 JavaScript 的游乐场。(当前输入的字符长度：${nickname.length})`;
});

bulbButton.addEventListener("click", () => {
  isBulbOn = !isBulbOn;
  renderBulb();
});

plusButton.addEventListener("click", () => {
  count += 1;
  renderCounter();
});

minusButton.addEventListener("click", () => {
  count -= 1;
  renderCounter();
});

plus5Button.addEventListener("click", () => {
  count += 5;
  renderCounter();
});

resetButton.addEventListener("click", () => {
  count = 0;
  renderCounter();
});

renderCounter();
renderBulb();
