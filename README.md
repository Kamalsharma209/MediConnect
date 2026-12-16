# MediConnect

A responsive, browser-only doctor directory and appointment booking demo. It uses HTML, CSS, vanilla JavaScript, and browser `localStorage`; no account or backend is required.

## Run the website

Open `index.html` in Chrome. If your browser restricts storage on local files, serve this folder as static files (for example, run `python3 -m http.server 8000` from the project directory) and open `http://localhost:8000`.

Choose a doctor and date to see currently available slots and the consultation fee. A confirmed booking appears in the confirmation panel and appointment history. Cancelling a booking releases its slot.

## Run browser functional tests

Run the same static server command and open `http://localhost:8000/tests/functional-tests.html` in Chrome. Select **Run all 13 tests**. The suite covers booking, validation, slot conflicts, persistence, history, cancellation, doctor search, corrupted storage, and the mobile layout. It restores the appointment data that existed before the test run.

## Appointment data

Appointments are stored in this browser under the `mediconnect_appointments` localStorage key. Clearing browser site data removes those appointments. Invalid or corrupted stored data is reported to the user rather than silently overwritten.
