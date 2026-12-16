// MediConnect - Appointment History and Cancellation
// Member 2: Divya

// Retrieve appointment history
function getAppointmentHistory() {
    return getAppointments();
}

// Cancel an appointment using its unique ID
function cancelAppointment(appointmentId) {

    try {
        const appointments = getAppointments();

        // Find the appointment
        const appointment = appointments.find(
            item => item.appointmentId === appointmentId
        );

        if (!appointment) {
            return {
                success: false,
                message: "Appointment not found."
            };
        }

        // Prevent repeated cancellation
        if (appointment.status === "Cancelled") {
            return {
                success: false,
                message: "Appointment is already cancelled."
            };
        }

        // Update appointment status
        appointment.status = "Cancelled";

        // Save updated appointments
        saveAppointments(appointments);

        return {
            success: true,
            message: "Appointment cancelled successfully!",
            appointment: appointment
        };

    } catch (error) {
        console.error("Cancellation failed:", error);

        return {
            success: false,
            message: "Unable to cancel appointment. Please try again."
        };
    }
}