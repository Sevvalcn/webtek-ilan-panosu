const form = document.querySelector("#basvuru");
const telefonAlani = document.querySelector("#telefon");
const iletiAlani = document.querySelector("#basvuru-ileti");

const TELEFON_MESAJI =
  "Cep telefonu 05 ile başlayan 11 rakam olmalıdır (ör. 05321234567).";

function telefonDogrula() {
  telefonAlani.setCustomValidity("");

  if (telefonAlani.validity.valueMissing) {
    return;
  }

  if (!/^05\d{9}$/.test(telefonAlani.value.trim())) {
    telefonAlani.setCustomValidity(TELEFON_MESAJI);
  }
}

telefonAlani.addEventListener("input", telefonDogrula);
telefonAlani.addEventListener("invalid", telefonDogrula);

form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  telefonDogrula();

  if (!form.reportValidity()) {
    return;
  }

  iletiAlani.textContent = "Başvurunuz alındı.";
  form.reset();
  telefonAlani.setCustomValidity("");
});