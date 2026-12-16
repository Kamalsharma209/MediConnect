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

// MediConnect - Appointment Booking Integration
// Member 2: Divya

appointmentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    updateMinimumDate();

    if (!appointmentForm.reportValidity()) {
        return;
    }

    // Collect booking form values
    const patientName = document.getElementById("patientName").value;
    const doctorId = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;
    const timeSlot = document.getElementById("timeSlot").value;

    // Call Divya's booking function
    const result = createAppointment(
        doctorId,
        patientName,
        date,
        timeSlot
    );

    if (result.success) {
        alert(
            "Appointment Booked Successfully!\n\n" +
            "Appointment ID: " + result.appointment.appointmentId + "\n" +
            "Patient: " + result.appointment.patientName + "\n" +
            "Doctor: " + result.appointment.doctorId + "\n" +
            "Date: " + result.appointment.date + "\n" +
            "Time: " + result.appointment.timeSlot + "\n" +
            "Status: " + result.appointment.status
        );

        appointmentForm.reset();
    } else {
        alert(result.message);
    }
});

// MediConnect - Appointment History UI
// Member 2: Divya

const viewAppointmentsBtn =
    document.getElementById("viewAppointmentsBtn");

const appointmentHistory =
    document.getElementById("appointmentHistory");

// Display saved appointments
function displayAppointments() {
    try {
        const appointments = getAppointmentHistory();

        appointmentHistory.innerHTML = "";

        if (appointments.length === 0) {
            appointmentHistory.textContent =
                "No appointments found.";
            return;
        }

        appointments.forEach(function (appointment) {

            const card = document.createElement("div");
            card.className = "appointment-card";

            const details = document.createElement("div");

            const fields = [
                ["Appointment ID", appointment.appointmentId],
                ["Patient", appointment.patientName],
                ["Doctor", appointment.doctorId],
                ["Date", appointment.date],
                ["Time", appointment.timeSlot],
                ["Status", appointment.status]
            ];

            fields.forEach(function ([label, value]) {
                const paragraph = document.createElement("p");

                const strong = document.createElement("strong");
                strong.textContent = label + ": ";

                paragraph.appendChild(strong);
                paragraph.appendChild(
                    document.createTextNode(String(value ?? ""))
                );

                details.appendChild(paragraph);
            });

            card.appendChild(details);

            // Show cancellation button only for active bookings
            if (appointment.status === "Confirmed") {

                const cancelBtn =
                    document.createElement("button");

                cancelBtn.type = "button";
                cancelBtn.textContent = "Cancel Appointment";

                cancelBtn.addEventListener("click", function () {

                    const confirmed = confirm(
                        "Are you sure you want to cancel this appointment?"
                    );

                    if (!confirmed) {
                        return;
                    }

                    const result = cancelAppointment(
                        appointment.appointmentId
                    );

                    alert(result.message);

                    if (result.success) {
                        displayAppointments();
                    }
                });

                card.appendChild(cancelBtn);
            }

            appointmentHistory.appendChild(card);
        });

    } catch (error) {
        appointmentHistory.textContent =
            "Unable to load appointments. Please try again.";
        console.error(error);
    }
}

// View appointments when button is clicked
viewAppointmentsBtn.addEventListener(
    "click",
    displayAppointments
);