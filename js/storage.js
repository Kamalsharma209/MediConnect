// MediConnect - Appointment Storage
// Member 2: Divya

const STORAGE_KEY = "mediconnect_appointments";

// Retrieve saved appointments
function getAppointments() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData === null) {
            return [];
        }

        const appointments = JSON.parse(savedData);

        if (!Array.isArray(appointments)) {
            throw new Error("Invalid appointment data format");
        }

        return appointments;

    } catch (error) {
        console.error("Unable to load appointments:", error);
        throw new Error("Unable to load saved appointments.");
    }
}

// Save appointment list
function saveAppointments(appointments) {
    if (!Array.isArray(appointments)) {
        throw new Error("Appointments must be an array.");
    }

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(appointments)
        );

    } catch (error) {
        console.error("Unable to save appointments:", error);
        throw new Error("Appointment storage failed.");
    }
}

// Add a new appointment
function addAppointment(appointment) {
    const appointments = getAppointments();

    appointments.push(appointment);

    saveAppointments(appointments);

    return appointment;
}