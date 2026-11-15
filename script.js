
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation menu
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Flight booking form
  const flightForm = document.querySelector("#flight-form");

  if (flightForm) {
    const tripTypes = document.querySelectorAll(
      'input[name="trip-type"]'
    );
    const returnGroup = document.querySelector("#return-date-group");
    const returnDate = document.querySelector("#return-date");
    const departureDate = document.querySelector("#departure-date");
    const message = document.querySelector("#flight-message");

    function updateTripType() {
      const oneWay = document.querySelector(
        'input[name="trip-type"]:checked'
      ).value === "one-way";

      returnGroup.hidden = oneWay;
      returnDate.required = !oneWay;
    }

    tripTypes.forEach(radio => {
      radio.addEventListener("change", updateTripType);
    });

    updateTripType();

    flightForm.addEventListener("submit", event => {
      event.preventDefault();

      const from = document.querySelector("#departure").value;
      const to = document.querySelector("#destination").value;
      const oneWay = document.querySelector(
        'input[name="trip-type"]:checked'
      ).value === "one-way";

      message.style.color = "#a20c25";

      if (from === to) {
        message.textContent =
          "Please choose different departure and destination cities.";
        return;
      }

      const today = new Date().toLocaleDateString("en-CA");

      if (departureDate.value < today) {
        message.textContent =
          "Please choose a future departure date.";
        return;
      }

      if (!oneWay && returnDate.value < departureDate.value) {
        message.textContent =
          "Your return date must be on or after departure.";
        return;
      }

      message.style.color = "#176b3a";
      message.textContent =
        "Flight search submitted successfully! " +
        "This is a demonstration prototype; " +
        "no real flights are being searched.";
    });
  }
});

/* Manage Booking - demonstration functionality */

document.addEventListener("DOMContentLoaded", () => {
  const manageForm = document.querySelector("#manage-form");

  if (manageForm) {
    const referenceInput = document.querySelector(
      "#booking-reference"
    );
    const surnameInput = document.querySelector("#surname");
    const message = document.querySelector("#manage-message");
    const bookingResult = document.querySelector("#booking-result");

    manageForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const reference = referenceInput.value.trim().toUpperCase();
      const surname = surnameInput.value.trim().toLowerCase();

      bookingResult.hidden = true;

      if (reference === "ABC123" && surname === "smith") {
        message.style.color = "#176b3a";
        message.textContent =
          "Booking successfully retrieved!";

        bookingResult.hidden = false;
      } else {
        message.style.color = "#a20c25";
        message.textContent =
          "Booking not found. For this demonstration, " +
          "use reference ABC123 and surname Smith.";
      }
    });
/* Online Check-in */

// Get the form and buttons
var checkinForm = document.getElementById("checkin-form");
var confirmButton = document.getElementById("confirm-checkin");

// Find the booking
if (checkinForm) {

  checkinForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get what the user typed
    var reference = document.getElementById("checkin-reference").value;
    var surname = document.getElementById("checkin-surname").value;

    var message = document.getElementById("checkin-message");
    var seatSection = document.getElementById("seat-section");

    // Check if the details match our example booking
    if (reference.toUpperCase() === "ABC123" &&
        surname.toLowerCase() === "smith") {

      message.textContent = "Flight found! Please choose a seat.";
      message.style.color = "green";

      seatSection.hidden = false;

    } else {

      message.textContent = "Booking not found. Try ABC123 and Smith.";
      message.style.color = "red";

      seatSection.hidden = true;
    }

  });

}

// Confirm the selected seat
if (confirmButton) {

  confirmButton.addEventListener("click", function() {

    var seat = document.getElementById("seat-select").value;
    var seatMessage = document.getElementById("seat-message");

    // Make sure a seat has been selected
    if (seat === "") {

      seatMessage.textContent = "Please choose a seat.";
      seatMessage.style.color = "red";

    } else {

      // Show the confirmation
      document.getElementById("confirmed-seat").textContent = seat;

      document.getElementById("seat-section").hidden = true;
      document.getElementById("checkin-result").hidden = false;

    }

  });

}

  }
});
