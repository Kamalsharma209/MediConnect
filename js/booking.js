// MediConnect - Appointment Booking Logic
// Member 2: Divya

function createAppointment(doctorId, patientName, date, timeSlot) {

    const validationError = validateBooking(
        doctorId,
        patientName,
        date,
        timeSlot
    );

    if (validationError) {
        return {
            success: false,
            message: validationError
        };
    }

    const appointment = {
        appointmentId: crypto.randomUUID(),
        doctorId: String(doctorId).trim(),
        patientName: patientName.trim(),
        date: date,
        timeSlot: String(timeSlot).trim(),
        status: "Confirmed"
    };

    try {
        addAppointment(appointment);

        return {
            success: true,
            message: "Appointment booked successfully!",
            appointment: appointment
        };

    } catch (error) {
        console.error("Booking failed:", error);

        return {
            success: false,
            message: "Unable to save appointment. Please try again."
        };
    }
}