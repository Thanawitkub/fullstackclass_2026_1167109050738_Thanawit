"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var profileImage = document.querySelector(".profile-image");
  var avatarFallback = document.querySelector(".avatar-fallback");

  if (profileImage && avatarFallback) {
    profileImage.addEventListener("error", function () {
      profileImage.hidden = true;
      avatarFallback.classList.add("is-visible");
    });
  }

  var year = document.getElementById("current-year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  var form = document.getElementById("contact-form");
  if (!form) {
    return;
  }

  var fields = [
    { input: form.elements.namedItem("name"), error: document.getElementById("name-error"), label: "ชื่อ-นามสกุล" },
    { input: form.elements.namedItem("email"), error: document.getElementById("email-error"), label: "อีเมล" },
    { input: form.elements.namedItem("subject"), error: document.getElementById("subject-error"), label: "หัวข้อ" },
    { input: form.elements.namedItem("message"), error: document.getElementById("message-error"), label: "ข้อความ" }
  ];
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(field, message) {
    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", "true");
  }

  function clearError(field) {
    field.error.textContent = "";
    field.input.removeAttribute("aria-invalid");
  }

  fields.forEach(function (field) {
    field.input.addEventListener("input", function () {
      if (field.input.value.trim()) {
        clearError(field);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstInvalidField = null;

    fields.forEach(function (field) {
      var value = field.input.value.trim();
      field.input.value = value;
      clearError(field);

      if (!value) {
        showError(field, "กรุณากรอก" + field.label);
        firstInvalidField = firstInvalidField || field.input;
      } else if (field.input.name === "email" && !emailPattern.test(value)) {
        showError(field, "กรุณากรอกรูปแบบอีเมลให้ถูกต้อง");
        firstInvalidField = firstInvalidField || field.input;
      }
    });

    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    window.alert("ส่งข้อความเสร็จสิ้น");
    form.reset();
    fields.forEach(clearError);
  });
});
