/* Enquiry form -> Google Sheet (Google Apps Script web app).
   Paste the web app URL below, e.g. "https://script.google.com/macros/s/AKfy.../exec".
   Leave it empty to show a "please call" message. */
var VPS_FORM_ENDPOINT = "";

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("vps-enquiry");
  if (!form) return;
  var msg = document.getElementById("vps-enquiry-msg");
  var btn = form.querySelector("button");
  function show(text, ok) {
    msg.textContent = text;
    msg.style.color = ok ? "#0a7a3b" : "#c0160c";
    msg.style.display = "block";
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.querySelector("[name=_gotcha]").value) return; // spam trap
    var phone = form.phone.value.replace(/[^0-9]/g, "");
    if (phone.length < 10) { show("Please enter a valid 10 digit mobile number.", false); return; }
    if (!VPS_FORM_ENDPOINT) { show("Online enquiry is not active yet. Please call +91 78951 70545.", false); return; }
    btn.disabled = true; btn.textContent = "Sending...";
    var data = new URLSearchParams({
      name: form.fullname.value, phone: form.phone.value, email: form.email.value,
      class_for: form.class_for.value, message: form.message.value,
      page: location.pathname, website: form._gotcha.value
    });
    fetch(VPS_FORM_ENDPOINT, { method: "POST", mode: "no-cors", body: data    }).then(function () {
      form.reset(); show("Thank you. Our school office will call you soon.", true);
    }).catch(function () {
      show("Could not send. Please call +91 78951 70545.", false);
    }).finally(function () { btn.disabled = false; btn.textContent = "Send Enquiry"; });
  });
});
