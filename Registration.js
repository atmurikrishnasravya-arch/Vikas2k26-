
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registrationForm");
    const eventSelect = document.getElementById("event");
    const teamMembers = document.getElementById("teamMembers");
    const member2 = document.getElementById("member2");
    const member3 = document.getElementById("member3");
    const message = document.getElementById("message");

    function updateTeamFields() {

        const selectedEvent =
            eventSelect.value.trim().toLowerCase();

        const isMayaSrishti =
            selectedEvent === "maya srishti";

        teamMembers.style.display =
            isMayaSrishti ? "flex" : "none";

        member2.required = isMayaSrishti;
        member3.required = isMayaSrishti;

        if (!isMayaSrishti) {
            member2.value = "";
            member3.value = "";
        }
    }

    // Read event name from URL
    const params = new URLSearchParams(
        window.location.search
    );

    const selectedEvent = params.get("event");

    if (selectedEvent) {
        const matchingOption = Array.from(
            eventSelect.options
        ).find(option =>
            option.value.toLowerCase() ===
            selectedEvent.trim().toLowerCase()
        );

        if (matchingOption) {
            eventSelect.value = matchingOption.value;
        }
    }

    // Update team fields
    eventSelect.addEventListener(
        "change",
        updateTeamFields
    );

    updateTeamFields();

    // Form submission
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        message.textContent =
            "Form submitted! Database connection is still pending.";

    });

});
