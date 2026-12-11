
function searchStudents() {
    const input = document.getElementById("searchInput");
    const filter = input.value.toLowerCase();
    const table = document.getElementById("studentTable");
    const rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {
        const text = rows[i].textContent.toLowerCase();

        rows[i].style.display =
            text.includes(filter) ? "" : "none";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value;

            document.getElementById("formMessage").textContent =
                "Thank you, " + name + "! Your message has been received.";

            contactForm.reset();
        });
    }
});
