document.addEventListener("DOMContentLoaded", function () {
  const nameDisplay = document.getElementById("nameDisplay");
  const urlParams = new URLSearchParams(window.location.search);
  const name = urlParams.get("name");

  if (name) {
    nameDisplay.textContent = name;
  }
});

// Fungsi scroll smooth
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

// Validasi form
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const message = document.getElementById('message').value.trim();
    const output = document.getElementById('formOutput');

    if (name === '' || message === '') {
      output.innerHTML = '<p style="color:red;">Please fill in all fields.</p>';
    } else {
      output.innerHTML = `<p>Thank you, <strong>${name}</strong>, for your message: <em>${message}</em></p>`;
      form.reset();
    }
  });
});

