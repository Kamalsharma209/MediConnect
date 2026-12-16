const STORAGE_KEY = "mediconnect_appointments";

function isValidAppointment(appointment) {
    return appointment !== null
        && typeof appointment === "object"
        && typeof appointment.appointmentId === "string"
        && appointment.appointmentId.length > 0
        && typeof appointment.doctorId === "string"
        && typeof appointment.patientName === "string"
        && typeof appointment.date === "string"
        && typeof appointment.timeSlot === "string"
        && ["Confirmed", "Cancelled"].includes(appointment.status)
        && (appointment.patientEmail === undefined || typeof appointment.patientEmail === "string")
        && (appointment.fee === undefined || (typeof appointment.fee === "number" && Number.isFinite(appointment.fee)));
}

function getAppointments() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData === null) {
            return [];
        }

        const appointments = JSON.parse(savedData);
        if (!Array.isArray(appointments) || !appointments.every(isValidAppointment)) {
            throw new Error("Saved appointment data has an invalid format.");
        }
        return appointments;
    } catch (error) {
        console.error("Unable to load appointments:", error);
        throw new Error(error instanceof SyntaxError
            ? "Saved appointments are corrupted and could not be read."
            : error.message === "Saved appointment data has an invalid format."
                ? error.message
                : "Unable to access saved appointments.");
    }
}

function saveAppointments(appointments) {
    if (!Array.isArray(appointments) || !appointments.every(isValidAppointment)) {
        throw new Error("Appointments must be a valid appointment list.");
    }
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch (error) {
        console.error("Unable to save appointments:", error);
        throw new Error("Appointment storage failed.");
    }
}

function addAppointment(appointment) {
    const appointments = getAppointments();
    const duplicate = appointments.some(savedAppointment =>
        savedAppointment.status === "Confirmed"
        && savedAppointment.doctorId === appointment.doctorId
        && savedAppointment.date === appointment.date
        && savedAppointment.timeSlot === appointment.timeSlot
    );
    if (duplicate) {
        throw new Error("That time slot is already booked. Please choose another time.");
    }
    if (!isValidAppointment(appointment)) {
        throw new Error("The appointment details are invalid.");
    }
    appointments.push(appointment);
    saveAppointments(appointments);
    return appointment;
}