function validateBooking(doctorId, patientName, patientEmail, date, timeSlot) {
    if (!doctorId || !getDoctorById(String(doctorId).trim())) {
        return "Please select a doctor.";
    }

    if (!patientName || !String(patientName).trim()) {
        return "Please enter the patient name.";
    }

    if (!patientEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(patientEmail).trim())) {
        return "Please enter a valid email address.";
    }

    if (!date) {
        return "Please select an appointment date.";
    }

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    if (!match) {
        return "Please select a valid appointment date.";
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    const selectedDate = new Date(year, month - 1, day);
    if (selectedDate.getFullYear() !== year
        || selectedDate.getMonth() !== month - 1
        || selectedDate.getDate() !== day) {
        return "Please select a valid appointment date.";
    }

    if (date < formatLocalDate(new Date())) {
        return "Past appointment dates are not allowed.";
    }

    if (!timeSlot || !String(timeSlot).trim()) {
        return "Please select an appointment time slot.";
    }

    const doctor = getDoctorById(doctorId);
    if (!doctor.slots.includes(timeSlot)) {
        return "Please choose a valid time slot for this doctor.";
    }

    const appointments = getAppointments();
    const duplicate = appointments.some(appointment =>
        appointment.status === "Confirmed"
        && appointment.doctorId === doctorId
        && appointment.date === date
        && appointment.timeSlot === timeSlot
    );
    if (duplicate) {
        return "That time slot is already booked. Please choose another time.";
    }

    if (!getAvailableSlots(doctorId, date).includes(timeSlot)) {
        return "That time slot is no longer available. Please choose another time.";
    }

    return null;
}