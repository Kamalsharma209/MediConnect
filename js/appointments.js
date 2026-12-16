function getAppointmentHistory() {
    return getAppointments();
}

function cancelAppointment(appointmentId) {
    try {
        const appointments = getAppointments();
        const appointment = appointments.find(
            item => item.appointmentId === appointmentId
        );
        if (!appointment) {
            return { success: false, message: "Appointment not found." };
        }
        if (appointment.status === "Cancelled") {
            return { success: false, message: "Appointment is already cancelled." };
        }
        appointment.status = "Cancelled";
        saveAppointments(appointments);
        return { success: true, message: "Appointment cancelled successfully!", appointment };
    } catch (error) {
        console.error("Cancellation failed:", error);
        return { success: false, message: error.message || "Unable to cancel appointment. Please try again." };
    }
}