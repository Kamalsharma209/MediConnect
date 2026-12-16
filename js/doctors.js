const DOCTORS = [
    {
        id: "dr-rahul-sharma",
        name: "Dr. Rahul Sharma",
        specialty: "Cardiologist",
        clinic: "Heartwise Medical Centre",
        location: "Bandra, Mumbai",
        fee: 900,
        slots: ["09:00", "10:00", "11:00", "14:00", "15:00"]
    },
    {
        id: "dr-priya-mehta",
        name: "Dr. Priya Mehta",
        specialty: "Dermatologist",
        clinic: "ClearSkin Clinic",
        location: "Andheri, Mumbai",
        fee: 700,
        slots: ["09:30", "10:30", "11:30", "14:30", "15:30"]
    },
    {
        id: "dr-amit-verma",
        name: "Dr. Amit Verma",
        specialty: "Neurologist",
        clinic: "Mind & Nerve Institute",
        location: "Pune Central",
        fee: 1200,
        slots: ["09:00", "10:00", "12:00", "14:00", "16:00"]
    },
    {
        id: "dr-neha-singh",
        name: "Dr. Neha Singh",
        specialty: "Pediatrician",
        clinic: "Little Steps Children's Clinic",
        location: "Powai, Mumbai",
        fee: 650,
        slots: ["09:30", "10:30", "11:30", "13:30", "15:30"]
    },
    {
        id: "dr-arjun-kapoor",
        name: "Dr. Arjun Kapoor",
        specialty: "Orthopedic Specialist",
        clinic: "MoveWell Orthopaedics",
        location: "Thane West",
        fee: 850,
        slots: ["09:00", "11:00", "12:00", "14:00", "15:00"]
    },
    {
        id: "dr-sneha-gupta",
        name: "Dr. Sneha Gupta",
        specialty: "General Physician",
        clinic: "GreenCross Family Practice",
        location: "Vashi, Navi Mumbai",
        fee: 500,
        slots: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00"]
    }
];

function getDoctorById(doctorId) {
    return DOCTORS.find(doctor => doctor.id === doctorId) || null;
}

function formatLocalDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function formatTimeSlot(timeSlot) {
    const [hourText, minute] = timeSlot.split(":");
    const hour = Number(hourText);
    const suffix = hour < 12 ? "AM" : "PM";
    const displayHour = hour % 12 || 12;
    return `${String(displayHour).padStart(2, "0")}:${minute} ${suffix}`;
}
