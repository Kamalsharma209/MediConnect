// MediConnect - Frontend Functionality

// Doctor search
const searchInput = document.getElementById("searchDoctor");
const doctorCards = document.querySelectorAll(".doctor-card");

searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase().trim();

    doctorCards.forEach(function (card) {
        const doctorDetails = card.textContent.toLowerCase();

        if (doctorDetails.includes(searchText)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
});

// Appointment form UI
const appointmentForm = document.getElementById("appointmentForm");
const appointmentDate = document.getElementById("date");

// Prevent selecting past dates
function updateMinimumDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    appointmentDate.min = `${year}-${month}-${day}`;
}

updateMinimumDate();

// Demo form submission
appointmentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    updateMinimumDate();

    if (!appointmentForm.reportValidity()) {
        return;
    }

    const patientName = document.getElementById("patientName").value;
    const doctor = document.getElementById("doctor").value;
    const date = appointmentDate.value;

    if (date < appointmentDate.min) {
        alert("Please select today or a future date.");
        return;
    }

    alert(
        "Appointment request submitted!\n\n" +
        "Patient: " + patientName + "\n" +
        "Doctor: " + doctor + "\n" +
        "Date: " + date
    );

    appointmentForm.reset();
});