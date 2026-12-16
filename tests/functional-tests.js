const appFrame = document.getElementById("appFrame");
const runButton = document.getElementById("runTests");
const testSummary = document.getElementById("testSummary");
const testResults = document.getElementById("testResults");
const STORAGE_KEY = "mediconnect_appointments";

function assert(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

function getApp() {
    return appFrame.contentWindow;
}

function tomorrow() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return getApp().formatLocalDate(date);
}

function resetAppointments() {
    const app = getApp();
    app.localStorage.removeItem(STORAGE_KEY);
    app.renderAppointments();
    app.updateBookingOptions();
}

function fillBooking(options = {}) {
    const app = getApp();
    const doc = app.document;
    doc.getElementById("patientName").value = options.name ?? "Test Patient";
    doc.getElementById("patientEmail").value = options.email ?? "patient@example.test";
    doc.getElementById("doctor").value = options.doctorId ?? "dr-rahul-sharma";
    doc.getElementById("date").value = options.date ?? tomorrow();
    app.updateBookingOptions();
    if (options.invalidSlot) {
        const invalidOption = doc.createElement("option");
        invalidOption.value = "18:00";
        invalidOption.textContent = "06:00 PM";
        doc.getElementById("timeSlot").appendChild(invalidOption);
        doc.getElementById("timeSlot").value = "18:00";
    } else {
        doc.getElementById("timeSlot").value = options.timeSlot ?? "09:00";
    }
}

function submitBooking() {
    const app = getApp();
    app.document.getElementById("appointmentForm").dispatchEvent(
        new app.Event("submit", { bubbles: true, cancelable: true })
    );
}

async function reloadApp() {
    await new Promise(resolve => {
        appFrame.addEventListener("load", resolve, { once: true });
        getApp().location.reload();
    });
}

const tests = [
    ["Successful booking", () => {
        resetAppointments();
        fillBooking();
        submitBooking();
        const appointments = getApp().getAppointments();
        assert(appointments.length === 1, "The appointment was not saved.");
        assert(appointments[0].status === "Confirmed", "The appointment is not confirmed.");
        assert(appointments[0].fee === 900, "The consultation fee was not calculated.");
        assert(!getApp().document.getElementById("appointmentConfirmation").hidden, "Confirmation was not displayed.");
    }],
    ["Empty patient name", () => {
        resetAppointments();
        fillBooking({ name: " " });
        submitBooking();
        assert(getApp().document.getElementById("bookingMessage").textContent.includes("patient name"), "The missing-name error was not shown.");
        assert(getApp().getAppointments().length === 0, "An empty-name booking was saved.");
    }],
    ["Invalid email", () => {
        resetAppointments();
        fillBooking({ email: "not-an-email" });
        submitBooking();
        assert(getApp().document.getElementById("bookingMessage").textContent.includes("valid email"), "The email validation error was not shown.");
    }],
    ["Past appointment date", () => {
        resetAppointments();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        fillBooking({ date: getApp().formatLocalDate(yesterday) });
        submitBooking();
        assert(getApp().document.getElementById("bookingMessage").textContent.includes("Past appointment"), "The past-date error was not shown.");
    }],
    ["Invalid appointment slot", () => {
        resetAppointments();
        fillBooking({ invalidSlot: true });
        submitBooking();
        assert(getApp().document.getElementById("bookingMessage").textContent.includes("valid time slot"), "The invalid-slot error was not shown.");
    }],
    ["Duplicate booking prevention", () => {
        resetAppointments();
        fillBooking();
        submitBooking();
        fillBooking({ name: "Second Patient" });
        const app = getApp();
        const timeSlot = app.document.getElementById("timeSlot");
        if (!Array.from(timeSlot.options).some(option => option.value === "09:00")) {
            const staleOption = app.document.createElement("option");
            staleOption.value = "09:00";
            staleOption.textContent = "09:00 AM";
            timeSlot.appendChild(staleOption);
        }
        timeSlot.value = "09:00";
        submitBooking();
        assert(app.getAppointments().length === 1, "A duplicate booking was saved.");
        assert(app.document.getElementById("bookingMessage").textContent.includes("already booked"), "The duplicate-booking error was not shown.");
    }],
    ["localStorage persistence", async () => {
        resetAppointments();
        fillBooking();
        submitBooking();
        const appointmentId = getApp().getAppointments()[0].appointmentId;
        await reloadApp();
        assert(getApp().getAppointments()[0].appointmentId === appointmentId, "The appointment did not survive a page reload.");
    }],
    ["Appointment history", () => {
        const app = getApp();
        app.renderAppointments();
        const history = app.document.getElementById("appointmentHistory");
        assert(history.textContent.includes("Dr. Rahul Sharma"), "The saved appointment is missing from history.");
        assert(history.textContent.includes("patient@example.test"), "The patient email is missing from history.");
    }],
    ["Appointment cancellation", () => {
        const app = getApp();
        app.document.querySelector(".cancel-button").click();
        assert(app.getAppointments()[0].status === "Cancelled", "The appointment was not cancelled.");
        assert(app.document.getElementById("historyMessage").textContent.includes("cancelled successfully"), "The cancellation success message was not shown.");
    }],
    ["Rebooking a cancelled slot", () => {
        const app = getApp();
        fillBooking({ name: "Returning Patient" });
        assert(Array.from(app.document.getElementById("timeSlot").options).some(option => option.value === "09:00"), "The cancelled slot did not become available.");
        submitBooking();
        const appointments = app.getAppointments();
        assert(appointments.length === 2, "The cancelled slot could not be booked again.");
        assert(appointments[1].status === "Confirmed", "The replacement booking is not confirmed.");
    }],
    ["Doctor search", () => {
        const app = getApp();
        const search = app.document.getElementById("searchDoctor");
        search.value = "cardiologist";
        search.dispatchEvent(new app.Event("input", { bubbles: true }));
        assert(app.document.querySelectorAll(".doctor-card").length === 1, "Doctor search did not filter the doctor list.");
        assert(app.document.querySelector(".doctor-card").textContent.includes("Dr. Rahul Sharma"), "Doctor search returned the wrong doctor.");
    }],
    ["Mobile responsiveness", () => {
        appFrame.style.width = "375px";
        const app = getApp();
        const doc = app.document;
        assert(app.matchMedia("(max-width: 680px)").matches, "The app did not enter its mobile layout.");
        assert(doc.documentElement.scrollWidth <= doc.documentElement.clientWidth, "The mobile layout has horizontal overflow.");
        assert(getComputedStyle(doc.querySelector(".doctor-grid")).gridTemplateColumns.split(" ").length === 1, "Doctor cards are not in a single mobile column.");
        appFrame.style.width = "100%";
    }],
    ["Corrupted localStorage reporting", () => {
        const app = getApp();
        app.localStorage.setItem(STORAGE_KEY, "{invalid json");
        app.renderAppointments();
        assert(app.document.getElementById("historyMessage").textContent.includes("corrupted"), "Corrupted storage was not reported.");
    }]
];

async function runTests() {
    runButton.disabled = true;
    testResults.replaceChildren();
    testSummary.textContent = "Running tests…";
    const app = getApp();
    const previousData = app.localStorage.getItem(STORAGE_KEY);
    let passed = 0;

    try {
        for (const [name, run] of tests) {
            const result = document.createElement("li");
            try {
                await run();
                result.className = "passed";
                result.textContent = `PASS — ${name}`;
                passed += 1;
            } catch (error) {
                result.className = "failed";
                result.textContent = `FAIL — ${name}: ${error.message}`;
            }
            testResults.appendChild(result);
        }
    } finally {
        if (previousData === null) {
            app.localStorage.removeItem(STORAGE_KEY);
        } else {
            app.localStorage.setItem(STORAGE_KEY, previousData);
        }
        appFrame.style.width = "100%";
        await reloadApp();
        runButton.disabled = false;
        testSummary.textContent = `${passed} of ${tests.length} tests passed.`;
    }
}

runButton.addEventListener("click", runTests);
