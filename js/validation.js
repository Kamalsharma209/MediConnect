// MediConnect - Booking Form Validation
// Member 2: Divya

function validateBooking(doctorId, patientName, date, timeSlot) {

    // Check doctor selection
    if (!doctorId || !String(doctorId).trim()) {
        return "Please select a doctor.";
    }

    // Check patient name
    if (!patientName || !patientName.trim()) {
        return "Please enter the patient name.";
    }

    // Check appointment date
    if (!date) {
        return "Please select an appointment date.";
    }

    // Validate YYYY-MM-DD format
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);

    if (!match) {
        return "Please select a valid appointment date.";
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    const selectedDate = new Date(year, month - 1, day);

    if (
        selectedDate.getFullYear() !== year ||
        selectedDate.getMonth() !== month - 1 ||
        selectedDate.getDate() !== day
    ) {
        return "Please select a valid appointment date.";
    }

    // Get today's local date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Reject past dates
    if (selectedDate < today) {
        return "Past appointment dates are not allowed.";
    }

    // Check time slot
    if (!timeSlot || !String(timeSlot).trim()) {
        return "Please select an appointment time slot.";
    }

    return null; // Validation successful
}