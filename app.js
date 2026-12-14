const countElement = document.getElementById("count");
let count = 0;

function renderCount() {
  countElement.textContent = count;
}

document.getElementById("increase").addEventListener("click", () => {
  count += 1;
  renderCount();
});

document.getElementById("decrease").addEventListener("click", () => {
  count -= 1;
  renderCount();
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  renderCount();
});

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message");

  if (name.length < 2) {
    message.textContent = "Please enter at least two characters.";
    return;
  }

  message.textContent = `Thanks, ${name}. The form was validated locally.`;
});
