const searchInput = document.getElementById("searchDoctor");
const doctorList = document.getElementById("doctorList");
const doctorSearchStatus = document.getElementById("doctorSearchStatus");
const appointmentForm = document.getElementById("appointmentForm");
const doctorSelect = document.getElementById("doctor");
const appointmentDate = document.getElementById("date");
const timeSlotSelect = document.getElementById("timeSlot");
const consultationFee = document.getElementById("consultationFee");
const bookingMessage = document.getElementById("bookingMessage");
const confirmation = document.getElementById("appointmentConfirmation");
const confirmationDetails = document.getElementById("confirmationDetails");
const appointmentHistory = document.getElementById("appointmentHistory");
const historyMessage = document.getElementById("historyMessage");

function appendDetail(parent, label, value) {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;
    paragraph.append(strong, document.createTextNode(String(value ?? "")));
    parent.appendChild(paragraph);
}

function renderDoctors(query = "") {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const matches = DOCTORS.filter(doctor =>
        [doctor.name, doctor.specialty, doctor.clinic, doctor.location]
            .some(value => value.toLocaleLowerCase().includes(normalizedQuery))
    );

    doctorList.replaceChildren();
    matches.forEach(doctor => {
        const card = document.createElement("article");
        card.className = "doctor-card";

        const badge = document.createElement("span");
        badge.className = "doctor-specialty";
        badge.textContent = doctor.specialty;

        const name = document.createElement("h3");
        name.textContent = doctor.name;

        const clinic = document.createElement("p");
        clinic.className = "doctor-clinic";
        clinic.textContent = doctor.clinic;

        const location = document.createElement("p");
        location.className = "doctor-location";
        location.textContent = doctor.location;

        const fee = document.createElement("p");
        fee.className = "doctor-fee";
        fee.textContent = `Consultation Rs. ${doctor.fee}`;

        const slots = document.createElement("p");
        slots.className = "doctor-slots";
        slots.textContent = `Available times: ${doctor.slots.map(formatTimeSlot).join(", ")}`;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "doctor-book-button";
        button.textContent = "Book with this doctor";
        button.addEventListener("click", () => {
            doctorSelect.value = doctor.id;
            updateBookingOptions();
            document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
        });

        card.append(badge, name, clinic, location, fee, slots, button);
        doctorList.appendChild(card);
    });

    doctorSearchStatus.textContent = matches.length === 0
        ? "No doctors match your search. Try another name, specialty, clinic, or location."
        : `${matches.length} doctor${matches.length === 1 ? "" : "s"} available`;
}

function populateDoctorOptions() {
    DOCTORS.forEach(doctor => {
        const option = document.createElement("option");
        option.value = doctor.id;
        option.textContent = `${doctor.name} — ${doctor.specialty}`;
        doctorSelect.appendChild(option);
    });
}

function setStatus(element, message, type = "") {
    element.textContent = message;
    element.classList.remove("success", "error");
    if (type) {
        element.classList.add(type);
    }
}

function updateBookingOptions() {
    const doctor = getDoctorById(doctorSelect.value);
    consultationFee.textContent = doctor
        ? `Consultation fee: Rs. ${doctor.fee}`
        : "Select a doctor to see the consultation fee.";

    timeSlotSelect.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = doctor && appointmentDate.value
        ? "Choose an available time"
        : "Choose a doctor and date first";
    timeSlotSelect.appendChild(placeholder);
    timeSlotSelect.disabled = !doctor || !appointmentDate.value;

    if (!doctor || !appointmentDate.value) {
        return;
    }

    try {
        const slots = getAvailableSlots(doctor.id, appointmentDate.value);
        slots.forEach(timeSlot => {
            const option = document.createElement("option");
            option.value = timeSlot;
            option.textContent = formatTimeSlot(timeSlot);
            timeSlotSelect.appendChild(option);
        });
        if (slots.length === 0) {
            placeholder.textContent = "No available times for this date";
        }
    } catch (error) {
        placeholder.textContent = "Unable to load available times";
        setStatus(bookingMessage, error.message, "error");
    }
}

function updateMinimumDate() {
    appointmentDate.min = formatLocalDate(new Date());
}

function renderConfirmation(appointment) {
    const doctor = getDoctorById(appointment.doctorId);
    confirmationDetails.replaceChildren();
    appendDetail(confirmationDetails, "Appointment ID", appointment.appointmentId);
    appendDetail(confirmationDetails, "Patient", appointment.patientName);
    appendDetail(confirmationDetails, "Doctor", doctor ? doctor.name : appointment.doctorId);
    appendDetail(confirmationDetails, "Date", appointment.date);
    appendDetail(confirmationDetails, "Time", formatTimeSlot(appointment.timeSlot));
    appendDetail(confirmationDetails, "Consultation fee", `Rs. ${appointment.fee}`);
    confirmation.hidden = false;
}

function renderAppointments() {
    appointmentHistory.replaceChildren();
    try {
        const appointments = getAppointmentHistory();
        if (appointments.length === 0) {
            setStatus(historyMessage, "No appointments saved yet.");
            return;
        }

        setStatus(historyMessage, "");
        appointments.forEach(appointment => {
            const card = document.createElement("article");
            card.className = "appointment-card";
            const title = document.createElement("h3");
            title.textContent = getDoctorById(appointment.doctorId)?.name || appointment.doctorId;
            card.appendChild(title);
            appendDetail(card, "Appointment ID", appointment.appointmentId);
            appendDetail(card, "Patient", appointment.patientName);
            if (appointment.patientEmail) {
                appendDetail(card, "Email", appointment.patientEmail);
            }
            appendDetail(card, "Date", appointment.date);
            appendDetail(card, "Time", formatTimeSlot(appointment.timeSlot));
            if (typeof appointment.fee === "number") {
                appendDetail(card, "Consultation fee", `Rs. ${appointment.fee}`);
            }

            const status = document.createElement("p");
            status.className = `appointment-status ${appointment.status.toLowerCase()}`;
            status.textContent = appointment.status;
            card.appendChild(status);

            if (appointment.status === "Confirmed") {
                const cancelButton = document.createElement("button");
                cancelButton.type = "button";
                cancelButton.className = "cancel-button";
                cancelButton.textContent = "Cancel appointment";
                cancelButton.addEventListener("click", () => {
                    const result = cancelAppointment(appointment.appointmentId);
                    setStatus(historyMessage, result.message, result.success ? "success" : "error");
                    if (result.success) {
                        renderAppointments();
                        setStatus(historyMessage, result.message, "success");
                        updateBookingOptions();
                    }
                });
                card.appendChild(cancelButton);
            }
            appointmentHistory.appendChild(card);
        });
    } catch (error) {
        setStatus(historyMessage, error.message || "Unable to load saved appointments.", "error");
    }
}

searchInput.addEventListener("input", () => renderDoctors(searchInput.value));
doctorSelect.addEventListener("change", updateBookingOptions);
appointmentDate.addEventListener("change", updateBookingOptions);
document.getElementById("viewAppointmentsBtn").addEventListener("click", renderAppointments);

appointmentForm.addEventListener("input", () => {
    setStatus(bookingMessage, "");
    confirmation.hidden = true;
});

appointmentForm.addEventListener("submit", event => {
    event.preventDefault();
    updateMinimumDate();
    const result = createAppointment(
        doctorSelect.value,
        document.getElementById("patientName").value,
        document.getElementById("patientEmail").value,
        appointmentDate.value,
        timeSlotSelect.value
    );

    if (!result.success) {
        setStatus(bookingMessage, result.message, "error");
        confirmation.hidden = true;
        return;
    }

    setStatus(bookingMessage, result.message, "success");
    renderConfirmation(result.appointment);
    appointmentForm.reset();
    updateBookingOptions();
    renderAppointments();
});

updateMinimumDate();
populateDoctorOptions();
renderDoctors();
updateBookingOptions();
renderAppointments();
