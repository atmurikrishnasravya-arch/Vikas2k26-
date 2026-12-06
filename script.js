
// =====================================
// VIKAS WEBSITE - SUPABASE CONNECTION
// =====================================

const SUPABASE_URL = "https://bhnkzuokvwkblaboxzax.supabase.co";
const SUPABASE_KEY = "sb_publishable_AmllckqyveUWSBtl2UzlxA_lOxPp4k8";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Mobile menu
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// Registration elements
const eventSelect = document.getElementById("event-select");
const teamCount = document.getElementById("team-count");
const teammateInputs = document.getElementById("teammate-inputs");
const teamFields = document.getElementById("team-fields");
const individualNote = document.getElementById("individual-note");
const registrationForm = document.getElementById("registration-form");
const formStatus = document.getElementById("form-status");

const workshopName = "Prompt Engineering Workshop";
const teamEventName = "Maya Srishti";

// Create team member fields
function renderTeammates() {
    teammateInputs.innerHTML = "";

    const count = Number(teamCount.value);

    for (let i = 2; i <= count; i++) {
        const label = document.createElement("label");
        label.textContent = `Team member ${i} name`;
        label.htmlFor = `teammate-${i}`;

        const input = document.createElement("input");
        input.type = "text";
        input.id = `teammate-${i}`;
        input.name = `teammate${i}`;
        input.placeholder = `Enter member ${i} name`;
        input.required = true;

        teammateInputs.appendChild(label);
        teammateInputs.appendChild(input);
    }
}

// Registration mode
function updateRegistrationMode() {
    const isMayaSrishti = eventSelect.value === teamEventName;
    const isWorkshop = eventSelect.value === workshopName;

    teamFields.hidden = !isMayaSrishti;
    teamCount.disabled = !isMayaSrishti;
    individualNote.hidden = !isWorkshop;

    if (!isMayaSrishti) {
        teamCount.value = "1";
        teammateInputs.innerHTML = "";
    } else {
        renderTeammates();
    }
}

teamCount.addEventListener("change", renderTeammates);
eventSelect.addEventListener("change", updateRegistrationMode);

renderTeammates();
updateRegistrationMode();

// Event registration buttons
document.querySelectorAll(".register-event").forEach(button => {
    button.addEventListener("click", () => {
        eventSelect.value = button.dataset.event;
        updateRegistrationMode();

        document.getElementById("register").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Submit registration to Supabase
registrationForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!this.reportValidity()) return;

    const submitButton = this.querySelector(
        'button[type="submit"], input[type="submit"]'
    );

    const selectedEvent = eventSelect.value;
    const isMayaSrishti = selectedEvent === teamEventName;

    if (!selectedEvent) {
        formStatus.textContent = "Please select an event.";
        return;
    }

    const participantName =
        document.getElementById("participant-name").value.trim();

    const college =
        document.getElementById("college").value.trim();

    const teamMembers = isMayaSrishti
        ? [
            participantName,
            ...Array.from(
                teammateInputs.querySelectorAll("input")
            ).map(input => input.value.trim())
        ]
        : [];

    if (isMayaSrishti && teamMembers.length > 3) {
        formStatus.textContent = "Maximum team size is 3.";
        return;
    }

    if (submitButton) submitButton.disabled = true;

    formStatus.textContent = "Submitting your registration...";

    try {
        const { data: eventData, error: eventError } = await db
            .from("events")
            .select("id")
            .eq("name", selectedEvent)
            .eq("is_active", true)
            .maybeSingle();

        if (eventError) throw eventError;

        if (!eventData) {
            throw new Error("This event is currently unavailable.");
        }

        const { error: registrationError } = await db
            .from("registrations")
            .insert({
                event_id: eventData.id,
                participant_name: participantName,
                college: college,
                team_members: teamMembers
            });

        if (registrationError) throw registrationError;

        formStatus.textContent =
            "Registration submitted successfully! Thank you for registering for VIKAS.";

        this.reset();
        renderTeammates();
        updateRegistrationMode();

    } catch (error) {
        console.error("REGISTRATION ERROR:", error);
        formStatus.textContent =
            "Error: " + (error.message || "Registration failed.");

    } finally {
        if (submitButton) submitButton.disabled = false;
    }
});

// Scroll animations
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// Current year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
