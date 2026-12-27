const birthDateInput = document.querySelector("#birth-date");
const patientAgeInput = document.querySelector("#patient-age");
const domicileAddressInput = document.querySelector("#domicile-address");
const syncAddressButton = document.querySelector("#sync-address");
const registrationForm = document.querySelector("#registration-form");
const formMessage = document.querySelector("#form-message");
const addressSourceFields = [
  { input: document.querySelector("#village"), label: "Desa/Kelurahan" },
  { input: document.querySelector("#rt-rw"), label: "RT/RW" },
  { input: document.querySelector("#district"), label: "Kecamatan" },
  { input: document.querySelector("#city"), label: "Kabupaten/Kota" },
];

let domicileAddressManuallyEdited = false;

const today = new Date();
const todayValue = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

birthDateInput.max = todayValue;

function updateAge() {
  const [year, month, day] = birthDateInput.value.split("-").map(Number);

  if (!year || !month || !day) {
    patientAgeInput.value = "";
    return;
  }

  const birthDate = new Date(year, month - 1, day);
  let age = today.getFullYear() - year;
  const birthdayHasNotPassed =
    today.getMonth() + 1 < month ||
    (today.getMonth() + 1 === month && today.getDate() < day);

  if (birthdayHasNotPassed) {
    age -= 1;
  }

  if (age < 0 || birthDate.getFullYear() !== year || birthDate.getMonth() !== month - 1) {
    patientAgeInput.value = "";
    return;
  }

  patientAgeInput.value = String(age);
}

birthDateInput.addEventListener("input", updateAge);
birthDateInput.addEventListener("change", updateAge);

function copyAddressToDomicile() {
  domicileAddressInput.value = addressSourceFields
    .map(({ input, label }) => {
      const value = input.value.trim();
      return value ? `${label}: ${value}` : "";
    })
    .filter(Boolean)
    .join(", ");
  domicileAddressManuallyEdited = false;
}

for (const { input } of addressSourceFields) {
  input.addEventListener("input", () => {
    if (!domicileAddressManuallyEdited) {
      copyAddressToDomicile();
    }
  });
}

domicileAddressInput.addEventListener("input", () => {
  domicileAddressManuallyEdited = true;
});

syncAddressButton.addEventListener("click", copyAddressToDomicile);

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateAge();

  if (!registrationForm.reportValidity()) {
    return;
  }

  formMessage.textContent =
    "Data sudah lengkap dan siap diperiksa oleh petugas Klinik Sejahtera.";
});
