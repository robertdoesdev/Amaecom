(function () {
  const A = window.Amaecom;
  const FORM_ENDPOINT = null; // set to a form service URL that accepts a JSON POST to send messages

  function sendMessage(data) {
    if (!FORM_ENDPOINT) return Promise.reject(new Error("not-connected"));
    return fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    }).then((res) => { if (!res.ok) throw new Error("failed"); });
  }

  const rules = {
    name: (v) => (v.trim().length < 2 ? "Enter your name." : ""),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter a valid email address."),
    phone: (v) => (v.trim() && !/^[0-9+\s-]{7,16}$/.test(v.trim()) ? "Enter a phone number using digits only." : ""),
    message: (v) => (v.trim().length < 10 ? "Write at least 10 characters so we can help." : "")
  };

  function wire(form) {
    if (!form) return;
    const status = form.querySelector(".form-status");
    const button = form.querySelector("button[type=submit]");

    function check(field) {
      const rule = rules[field.name];
      const msg = rule ? rule(field.value) : "";
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      form.querySelector("#" + field.id + "-error").textContent = msg;
      return !msg;
    }
    form.querySelectorAll("[name]").forEach((f) => f.addEventListener("blur", () => check(f)));

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const fields = Array.from(form.querySelectorAll("[name]"));
      const bad = fields.filter((f) => !check(f));
      if (bad.length) { status.className = "form-status is-error"; status.textContent = "Please fix the highlighted fields."; bad[0].focus(); return; }
      const data = Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));
      button.disabled = true;
      button.textContent = "Sending";
      status.className = "form-status"; status.textContent = "";
      try {
        await sendMessage(data);
        status.className = "form-status is-ok";
        status.textContent = "Thank you. Your message has been sent.";
        form.reset();
      } catch (e) {
        if (e.message === "not-connected") {
          const subject = data.product ? "Enquiry about " + data.product : "Website enquiry";
          const body = Object.entries(data).filter((x) => x[1]).map((x) => x[0] + ": " + x[1]).join("\n");
          status.className = "form-status is-info";
          status.innerHTML = "This form is not connected to a mail service yet, so nothing was sent. " +
            '<a href="mailto:' + A.contact.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body) + '">Send it from your email app</a>' +
            " or call " + A.esc(A.contact.phone) + ".";
        } else {
          status.className = "form-status is-error";
          status.textContent = "Your message could not be sent. Check your connection and try again, or call " + A.contact.phone + ".";
        }
      } finally {
        button.disabled = false;
        button.textContent = "Send message";
      }
    });
  }

  const select = document.getElementById("enquiry-product");
  if (select) {
    select.innerHTML = '<option value="">No specific product</option>' +
      A.products.map((p) => '<option value="' + A.esc(p.name) + '" data-id="' + p.id + '">' + A.esc(p.name) + "</option>").join("");
    const pre = A.productById(A.param("product"));
    if (pre) select.value = pre.name;
    const item = A.param("item");
    if (!pre && item) {
      const opt = document.createElement("option");
      opt.value = item;
      opt.textContent = item;
      select.appendChild(opt);
      select.value = item;
    }
  }
  const c = A.contact;
  const info = document.getElementById("contact-info");
  if (info) {
    info.innerHTML =
      '<dt>Telephone</dt><dd><a href="' + A.telHref(c.phone) + '">' + c.phone + "</a></dd>" +
      '<dt>Hours for this line</dt><dd>' + c.hours + "</dd>" +
      '<dt>Email</dt><dd><a href="mailto:' + c.email + '">' + c.email + "</a></dd>" +
      '<dt>Social</dt><dd><a href="' + c.facebook + '" target="_blank" rel="noopener">Facebook</a>, <a href="' + c.instagram + '" target="_blank" rel="noopener">Instagram</a>, <a href="' + c.youtube + '" target="_blank" rel="noopener">YouTube</a></dd>';
  }
  wire(document.getElementById("enquiry-form"));
})();
