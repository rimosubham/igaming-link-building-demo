(function () {
  var form = document.getElementById("pr-form");
  var status = document.getElementById("form-status");
  var packageField = document.getElementById("package");

  document.querySelectorAll("[data-package]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (packageField) packageField.value = link.getAttribute("data-package");
    });
  });

  if (!form || !status) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.hidden = false;

    if (!form.checkValidity()) {
      status.textContent = "Please complete every field so we can prepare the right outlet shortlist.";
      status.className = "form-status is-error";
      form.reportValidity();
      return;
    }

    var data = new FormData(form);
    var subject = encodeURIComponent("iGaming PR enquiry | " + data.get("package"));
    var body = encodeURIComponent(
      "Name: " + data.get("name") + "\n" +
      "Email: " + data.get("email") + "\n" +
      "Company / website: " + data.get("company") + "\n" +
      "Target country: " + data.get("country") + "\n" +
      "Package: " + data.get("package") + "\n\n" +
      data.get("message")
    );

    status.innerHTML = "Thanks. This preview form does not send data on its own. <a href=\"mailto:care@igamingpublishers.com?subject=" + subject + "&body=" + body + "\">Email the brief</a> to continue.";
    status.className = "form-status is-ok";
  });
})();
