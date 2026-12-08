const $ = id => document.getElementById(id);
const form = $("bookingForm");

// Each validator returns an error message, or "" when valid
function validateName(v) {
  if (v.trim() === "") return "Name is required (spaces only is not allowed).";
  return "";
}
function validateEmail(v) {
  if (v.trim() === "") return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return "Enter a valid email address.";
  return "";
}
function validateAge(v) {
  if (v.trim() === "") return "Age is required.";
  const n = Number(v);
  if (!Number.isInteger(n) || n < 16 || n > 65) return "Age must be a whole number from 16 to 65.";
  return "";
}
function validateDate(v) {
  if (v === "") return "Preferred date is required.";
  const chosen = new Date(v + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (chosen < today) return "Date cannot be earlier than today.";
  return "";
}
function validateDestination(v) {
  return v === "" ? "Please select a destination." : "";
}
function validateExtras() {
  return document.querySelectorAll('input[name="extras"]:checked').length === 0
    ? "Select at least one extra." : "";
}
function validateComments(v) {
  return v.length > 200 ? "Comments must be 200 characters or fewer." : "";
}

function setError(id, msg) {
  $(id + "Error").textContent = msg;
  const control = $(id);
  if (control) {
    control.classList.toggle("invalid", msg !== "");
    control.classList.toggle("valid", msg === "");
  }
  return msg === "";
}

function updateCount() {
  const len = $("comments").value.length;
  $("count").textContent = len + " / 200";
  $("count").style.color = len > 200 ? "#c0392b" : "#333";
}

$("comments").addEventListener("input", updateCount);

form.addEventListener("submit", e => {
  e.preventDefault();                       // no page reload
  const results = [
    setError("fullName", validateName($("fullName").value)),
    setError("email", validateEmail($("email").value)),
    setError("age", validateAge($("age").value)),
    setError("travelDate", validateDate($("travelDate").value)),
    setError("destination", validateDestination($("destination").value)),
    setError("extras", validateExtras()),
    setError("comments", validateComments($("comments").value))
  ];
  if (results.includes(false)) {
    $("summary").hidden = true;
    return;
  }
  const extras = Array.from(document.querySelectorAll('input[name="extras"]:checked'))
    .map(c => c.value).join(", ");
  const lines = [
    "Name: " + $("fullName").value.trim(),
    "Email: " + $("email").value.trim(),
    "Age: " + Number($("age").value),
    "Date: " + $("travelDate").value,
    "Destination: " + $("destination").value,
    "Room: " + document.querySelector('input[name="room"]:checked').value,
    "Extras: " + extras,
    "Comments: " + ($("comments").value.trim() || "(none)")
  ];
  const list = $("summaryList");
  list.textContent = "";
  lines.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;                  // never innerHTML for user text
    list.appendChild(li);
  });
  $("summary").hidden = false;
});

form.addEventListener("reset", () => {
  ["fullName", "email", "age", "travelDate", "destination", "extras", "comments"]
    .forEach(id => setError(id, ""));
  document.querySelectorAll(".valid, .invalid").forEach(el => el.classList.remove("valid", "invalid"));
  $("summary").hidden = true;
  $("summaryList").textContent = "";
  $("count").textContent = "0 / 200";
  $("count").style.color = "#333";
});
