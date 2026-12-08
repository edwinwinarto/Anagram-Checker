const form = document.querySelector("#checker-form");
const firstInput = document.querySelector("#word-one");
const secondInput = document.querySelector("#word-two");
const result = document.querySelector("#result");
const popup = document.querySelector("#result-popup");
const closePopup = document.querySelector("#close-popup");

function sortLetters(word) {
  return Array.from(
    word.toLocaleLowerCase("id-ID").normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "")
  ).sort().join("");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const first = firstInput.value.trim();
  const second = secondInput.value.trim();
  const firstLetters = sortLetters(first);
  const secondLetters = sortLetters(second);

  if (!firstLetters || !secondLetters) {
    result.textContent = "Masukkan kata yang berisi huruf atau angka.";
  } else if (firstLetters === secondLetters) {
    result.textContent = "Ya, kedua kata adalah anagram.";
  } else {
    result.textContent = "Bukan anagram.";
  }

  popup.hidden = false;
  closePopup.focus();
});

function hidePopup() {
  popup.hidden = true;
}

closePopup.addEventListener("click", hidePopup);

popup.addEventListener("click", function (event) {
  if (event.target === popup) hidePopup();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !popup.hidden) hidePopup();
});
