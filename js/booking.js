function getAvailableSlots(doctorId, date) {
    const doctor = getDoctorById(doctorId);
    if (!doctor || !date) {
        return [];
    }

    const bookedSlots = getAppointments()
        .filter(appointment =>
            appointment.status === "Confirmed"
            && appointment.doctorId === doctorId
            && appointment.date === date
        )
        .map(appointment => appointment.timeSlot);

    return doctor.slots.filter(timeSlot =>
        !bookedSlots.includes(timeSlot)
        && (date !== formatLocalDate(new Date())
            || timeSlot > `${String(new Date().getHours()).padStart(2, "0")}:${String(new Date().getMinutes()).padStart(2, "0")}`)
    );
}

function generateAppointmentId(existingAppointments) {
    if (!window.crypto || typeof window.crypto.randomUUID !== "function") {
        throw new Error("This browser cannot securely generate appointment IDs.");
    }

    let appointmentId;
    do {
        appointmentId = window.crypto.randomUUID();
    } while (existingAppointments.some(appointment => appointment.appointmentId === appointmentId));
    return appointmentId;
}

function createAppointment(doctorId, patientName, patientEmail, date, timeSlot) {
    try {
        const normalizedDoctorId = String(doctorId || "").trim();
        const normalizedPatientName = String(patientName || "").trim();
        const normalizedEmail = String(patientEmail || "").trim();
        const normalizedTimeSlot = String(timeSlot || "").trim();
        const validationError = validateBooking(
            normalizedDoctorId,
            normalizedPatientName,
            normalizedEmail,
            date,
            normalizedTimeSlot
        );
        if (validationError) {
            return { success: false, message: validationError };
        }

        const doctor = getDoctorById(normalizedDoctorId);
        const existingAppointments = getAppointments();
        const appointment = {
            appointmentId: generateAppointmentId(existingAppointments),
            doctorId: normalizedDoctorId,
            patientName: normalizedPatientName,
            patientEmail: normalizedEmail,
            date,
            timeSlot: normalizedTimeSlot,
            fee: doctor.fee,
            status: "Confirmed"
        };
        addAppointment(appointment);
        return { success: true, message: "Appointment booked successfully!", appointment };
    } catch (error) {
        console.error("Booking failed:", error);
        return { success: false, message: error.message || "Unable to save appointment. Please try again." };
    }
}