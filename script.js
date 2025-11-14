const selectorContainer = document.querySelector(".selector-container");
const screen = document.querySelector(".screen");
const copy = document.querySelector(".copy");
const charLength = document.querySelector(".charLength");
const showStrength = document.querySelector(".show-strength");
const range = document.querySelector(".range");
const bars = document.querySelectorAll(".bar");
const generate = document.querySelector(".generate");

const selections = [
  "Include Uppercase Letters",
  "Include Lowercase Letters",
  "Include Numbers",
  "Include Symbols",
];
for (let i = 0; i < selections.length; i++) {
  selectorContainer.innerHTML += `<div class="selectors"><input id="checkbox-${i}" value="${selections[i]}" type="checkbox"><p>${selections[i]}</p></div>`;
}

const strengths = ["WAEK", "GOOD", "MEDIUM", "STRONG"];
const checkboxes = selectorContainer.querySelectorAll('input[type="checkbox"]');
function updateBars() {
  let checkedCount = 0;
  checkboxes.forEach(checkbox => {
    if (selections.includes(checkbox.value) && checkbox.checked) checkedCount++;
  });

  bars.forEach((bar, i) => {
    if (i < checkedCount) {
      bar.style.backgroundColor = "rgb(255, 174, 24)";
    } else {
      bar.style.backgroundColor = "";
    }
  });

  if (checkedCount === 0) {
    showStrength.textContent = "";
  } else {
    const idx = Math.min(checkedCount - 1, strengths.length - 1);
    showStrength.textContent = strengths[idx];
  }
}
checkboxes.forEach(checkbox => checkbox.addEventListener("change", updateBars));
updateBars();

function updateCharLength() {
  charLength.textContent = range.value;
}
range.addEventListener("input", updateCharLength);

const CHARSETS = {
  "Include Uppercase Letters": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  "Include Lowercase Letters": "abcdefghijklmnopqrstuvwxyz",
  "Include Numbers": "0123456789",
  "Include Symbols": "!@#$%^&*()_+-=[]{}|;:,.<>/?~",
};
function randFrom(str) {
  return str[Math.floor(Math.random() * str.length)];
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
screen.textContent = "P4$5W0rD!";
screen.style.color = "rgba(255, 255, 255, 0.3)";

generate.addEventListener("click", () => {
  const length = parseInt(range.value, 10) || 1;
  const activeBoxes = Array.from(checkboxes).filter(
    cb => cb.checked && selections.includes(cb.value),
  );

  if (activeBoxes.length === 0) {
    screen.textContent = "P4$5W0rD!";
    screen.style.color = "rgba(255, 255, 255, 0.3)";
    return;
  }

  let pool = "";
  const guaranteed = [];
  activeBoxes.forEach(cb => {
    const set = CHARSETS[cb.value];
    if (set) {
      pool += set;
      guaranteed.push(randFrom(set));
    }
  });

  if (guaranteed.length > length) {
    guaranteed.length = length;
  }

  const remaining = Math.max(0, length - guaranteed.length);
  const result = guaranteed.slice();
  for (let i = 0; i < remaining; i++) {
    result.push(randFrom(pool));
  }

  const password = shuffleArray(result).slice(0, length).join("");
  screen.textContent = password;
  screen.style.color = "white";
});

copy.addEventListener("click", () => {
  const password = screen.textContent;
  if (password && password !== "P4$5W0rD!") {
    navigator.clipboard
      .writeText(password)
      .then(() => {
        console.log("Password copied!");
        copy.style.opacity = "0.5";
        setTimeout(() => {
          copy.style.opacity = "1";
        }, 200);
      })
      .catch(err => {
        console.error("Failed to copy:", err);
      });
  }
});
