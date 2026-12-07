
/* =========================================
   IRONVAULT — PREMIUM FITNESS CLUB
   Main JavaScript
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================
       1. DOM ELEMENTS
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    const membershipForm = document.getElementById("membershipForm");
    const bmiForm = document.getElementById("bmiForm");

    const bmiHeight = document.getElementById("bmiHeight");
    const bmiWeight = document.getElementById("bmiWeight");
    const bmiValue = document.getElementById("bmiValue");
    const bmiCategory = document.getElementById("bmiCategory");

    const memberPlan = document.getElementById("memberPlan");

    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");

    const backToTop = document.getElementById("backToTop");
    const currentYear = document.getElementById("currentYear");


    /* =====================================
       2. CURRENT YEAR
    ===================================== */

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================
       3. TOAST NOTIFICATION
    ===================================== */

    let toastTimer;

    function showToast(message, type = "success") {

        if (!toast || !toastMessage) {
            return;
        }

        clearTimeout(toastTimer);

        toastMessage.textContent = message;

        toast.classList.remove("show", "error");

        if (type === "error") {
            toast.classList.add("error");
        }

        toast.classList.add("show");

        const toastIcon = toast.querySelector("i");

        if (toastIcon) {
            toastIcon.className = type === "error"
                ? "fa-solid fa-circle-exclamation"
                : "fa-solid fa-circle-check";
        }

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3500);
    }


    /* =====================================
       4. MOBILE NAVIGATION
    ===================================== */

    function closeMenu() {

        if (!navbar || !menuToggle) {
            return;
        }

        navbar.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.className = "fa-solid fa-bars";
        }
    }


    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navbar.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.className = isOpen
                    ? "fa-solid fa-xmark"
                    : "fa-solid fa-bars";
            }

        });


        navbar.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        document.addEventListener("click", event => {

            if (
                navbar.classList.contains("active") &&
                !navbar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });


        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        window.addEventListener("resize", () => {

            if (window.innerWidth > 850) {
                closeMenu();
            }

        });

    }


    /* =====================================
       5. SMOOTH SCROLLING
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {

                event.preventDefault();

                showToast(
                    "Social profile link will be available soon.",
                    "error"
                );

                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                const header = document.getElementById("header");

                const headerHeight = header
                    ? header.offsetHeight
                    : 0;

                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });

                closeMenu();

            }

        });

    });


    /* =====================================
       6. BMI CALCULATOR
    ===================================== */

    if (bmiForm) {

        bmiForm.addEventListener("submit", event => {

            event.preventDefault();

            const height = Number(bmiHeight.value);
            const weight = Number(bmiWeight.value);

            if (
                !Number.isFinite(height) ||
                !Number.isFinite(weight) ||
                height <= 0 ||
                weight <= 0 ||
                height > 250 ||
                weight > 500
            ) {

                showToast(
                    "Please enter a valid height and weight.",
                    "error"
                );

                return;
            }


            const heightInMeters = height / 100;

            const bmi = weight /
                (heightInMeters * heightInMeters);

            const roundedBMI = bmi.toFixed(1);

            let category = "";
            let categoryNote = "";


            if (bmi < 18.5) {

                category = "Below the usual adult BMI range";
                categoryNote = "Consider discussing your health goals with a professional.";

            } else if (bmi < 25) {

                category = "Within the usual adult BMI range";
                categoryNote = "Keep maintaining healthy habits.";

            } else if (bmi < 30) {

                category = "Above the usual adult BMI range";
                categoryNote = "Consider discussing your health goals with a professional.";

            } else {

                category = "High adult BMI range";
                categoryNote = "A healthcare professional can help assess your health.";

            }


            if (bmiValue) {
                bmiValue.textContent = roundedBMI;
            }

            if (bmiCategory) {
                bmiCategory.textContent =
                    category + ". " + categoryNote;
            }

            showToast("BMI calculated successfully.");

        });

    }


    /* =====================================
       7. MEMBERSHIP PLAN SELECTION
    ===================================== */

    document.querySelectorAll(".membership-button").forEach(button => {

        button.addEventListener("click", () => {

            const selectedPlan = button.dataset.plan;

            if (memberPlan && selectedPlan) {

                memberPlan.value = selectedPlan;

                showToast(
                    selectedPlan + " plan selected. Complete the enquiry form."
                );

            }

        });

    });


    /* =====================================
       8. SAFE LOCAL STORAGE
    ===================================== */

    const STORAGE_KEY = "ironvault_enquiries";


    function getEnquiries() {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) {
                return [];
            }

            const parsed = JSON.parse(saved);

            return Array.isArray(parsed) ? parsed : [];

        } catch (error) {

            console.warn("Unable to read saved enquiries:", error);

            return [];

        }

    }


    function saveEnquiry(enquiry) {

        try {

            const enquiries = getEnquiries();

            enquiries.push(enquiry);

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(enquiries)
            );

            return true;

        } catch (error) {

            console.error("Unable to save enquiry:", error);

            return false;

        }

    }


    /* =====================================
       9. MEMBERSHIP FORM VALIDATION
    ===================================== */

    if (membershipForm) {

        membershipForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!membershipForm.reportValidity()) {
                return;
            }


            const name = document
                .getElementById("memberName")
                .value.trim();

            const phone = document
                .getElementById("memberPhone")
                .value.trim();

            const email = document
                .getElementById("memberEmail")
                .value.trim();

            const plan = document
                .getElementById("memberPlan")
                .value;

            const goal = document
                .getElementById("memberGoal")
                .value;

            const message = document
                .getElementById("memberMessage")
                .value.trim();


            /* Name validation */

            if (name.length < 2 || name.length > 80) {

                showToast(
                    "Please enter a valid full name.",
                    "error"
                );

                return;
            }


            /* Phone validation */

            const phoneDigits = phone.replace(/\D/g, "");

            if (
                phoneDigits.length < 7 ||
                phoneDigits.length > 15 ||
                !/^[0-9+\-\s]+$/.test(phone)
            ) {

                showToast(
                    "Please enter a valid phone number.",
                    "error"
                );

                return;
            }


            /* Email validation */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                showToast(
                    "Please enter a valid email address.",
                    "error"
                );

                return;
            }


            if (!plan || !goal) {

                showToast(
                    "Please select a membership and fitness goal.",
                    "error"
                );

                return;
            }


            /* Create enquiry */

            const enquiry = {

                id: "IRON-" + Date.now(),

                name: name,

                phone: phone,

                email: email,

                plan: plan,

                goal: goal,

                message: message,

                submittedAt: new Date().toISOString(),

                status: "Demo enquiry"

            };


            const saved = saveEnquiry(enquiry);


            if (saved) {

                console.log(
                    "IRONVAULT demo enquiry saved:",
                    enquiry
                );

                membershipForm.reset();

                showToast(
                    "Thank you, " + name +
                    "! Your demo enquiry has been saved."
                );

            } else {

                showToast(
                    "Unable to save this enquiry in your browser.",
                    "error"
                );

            }

        });

    }


    /* =====================================
       10. BACK TO TOP
    ===================================== */

    function updateBackToTop() {

        if (!backToTop) {
            return;
        }

        if (window.scrollY > 450) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }


    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();


    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================
       11. SCROLL REVEAL ANIMATIONS
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".highlight-item, " +
        ".about-image, " +
        ".about-content, " +
        ".facility-card, " +
        ".program-card, " +
        ".trainer-card, " +
        ".membership-card, " +
        ".gallery-item, " +
        ".testimonial-card, " +
        ".contact-content, " +
        ".contact-form-container"
    );


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );


        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

    }


    /* =====================================
       12. IMAGE LOADING FALLBACK
    ===================================== */

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            console.warn(
                "Image could not be loaded:",
                img.getAttribute("src")
            );

            img.classList.add("image-error");

        });

    });


    /* =====================================
       13. FORM INPUT CLEANUP
    ===================================== */

    const nameInput = document.getElementById("memberName");

    if (nameInput) {

        nameInput.addEventListener("input", () => {

            nameInput.value = nameInput.value.replace(
                /[^a-zA-Z\s.'-]/g,
                ""
            );

        });

    }


    /* =====================================
       14. PAGE INITIALIZATION
    ===================================== */

    console.log(
        "%c IRONVAULT ",
        "background:#FF6B25;color:#fff;font-size:20px;font-weight:bold;padding:10px;"
    );

    console.log(
        "Premium Fitness Club website initialized successfully."
    );

});
