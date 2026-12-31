/**
 * NARENDRA SINGH WEBSITE - INTERACTIVE LOGIC
 *
 * Features:
 * 1. Sidebar Navigation
 * 2. FAQ / Concept Accordion
 * 3. MathJax Formula Rendering
 * 4. VFD Acceleration Graph
 * 5. Motor Torque Calculation
 * 6. Load Inertia Calculation
 * 7. Overload Warning
 * 8. Reset and Preset Buttons
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. SIDEBAR NAVIGATION
    // ==========================================

    const hamburger = document.getElementById("hamburger-lines");
    const nav = document.getElementById("ee-nav");

    if (hamburger && nav) {

        function closeMenu() {
            nav.classList.add("hidden");
            hamburger.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        }

        hamburger.addEventListener("click", (e) => {

            e.stopPropagation();

            nav.classList.toggle("hidden");
            hamburger.classList.toggle("active");

            hamburger.setAttribute(
                "aria-expanded",
                String(!nav.classList.contains("hidden"))
            );

        });

        // Close sidebar when navigation link is clicked

        document.querySelectorAll('.nav-menu a').forEach(link => {

            link.addEventListener('click', () => {
                closeMenu();
            });

        });

        // Close sidebar when clicking outside

        document.addEventListener("click", (event) => {

            if (
                !nav.contains(event.target) &&
                !hamburger.contains(event.target)
            ) {
                closeMenu();
            }

        });

        // Close sidebar using Escape key

        document.addEventListener("keydown", (event) => {

            if (
                event.key === "Escape" &&
                !nav.classList.contains("hidden")
            ) {
                closeMenu();
                hamburger.focus();
            }

        });

    }


    // ==========================================
    // 2. FAQ / CONCEPT ACCORDION
    // ==========================================

    const faqButtons = document.querySelectorAll('.faq-toggle');

    let mathQueue = Promise.resolve();

    faqButtons.forEach((btn, index) => {

        const answer = btn.nextElementSibling;

        if (!answer) return;

        // Assign unique answer ID

        if (!answer.id) {
            answer.id = "faq-answer-" + index;
        }

        btn.setAttribute("aria-controls", answer.id);

        btn.setAttribute(
            "aria-expanded",
            String(window.getComputedStyle(answer).display !== "none")
        );

        btn.addEventListener('click', function (event) {

            event.preventDefault();

            const isHidden =
                window.getComputedStyle(answer).display === "none";

            if (isHidden) {

                // Open answer

                answer.style.display = "block";

                this.classList.add("active-toggle");

                this.setAttribute("aria-expanded", "true");

                // ==================================
                // 3. MATHJAX FORMULA RENDERING
                // ==================================

                if (
                    window.MathJax &&
                    typeof window.MathJax.typesetPromise === "function"
                ) {

                    mathQueue = mathQueue
                        .then(() => {
                            return window.MathJax.typesetPromise([answer]);
                        })
                        .catch(error => {
                            console.warn("MathJax Error:", error);
                        });

                }

            } else {

                // Close answer

                answer.style.display = "none";

                this.classList.remove("active-toggle");

                this.setAttribute("aria-expanded", "false");

            }

        });

    });


    // ==========================================
    // 4. VFD ACCELERATION SECTION
    // ==========================================

    const vfdCard = document.getElementById("vfd");

    // Other website pages can use this JS
    // even if the VFD section is unavailable.

    if (!vfdCard) return;


    // ==========================================
    // 5. JUMP TO VFD GRAPH
    // ==========================================

    document.querySelectorAll('a[href="#vfd"]').forEach(link => {

        link.addEventListener("click", () => {

            vfdCard.open = true;

        });

    });

    if (window.location.hash === "#vfd") {
        vfdCard.open = true;
    }


    // ==========================================
    // 6. VFD INPUT ELEMENTS
    // ==========================================

    const byId = id => vfdCard.querySelector("#" + id);

    const acc = byId("acc");

    const inertia = byId("inertia");

    const load = byId("load");

    const graph = byId("plot");

    const resetButton = byId("restore");

    const presetButtons =
        vfdCard.querySelectorAll("[data-sec]");


    // Check required HTML elements

    const requiredElements = [
        "acc",
        "inertia",
        "load",
        "plot",
        "seconds",
        "mass",
        "torque",
        "rate",
        "needed",
        "minimum",
        "status",
        "restore"
    ];

    if (!requiredElements.every(id => byId(id))) {
        console.warn("Some VFD HTML elements are missing.");
        return;
    }

    // Avoid duplicate graph initialization
    // if the original inline VFD script is present.

    if (graph.querySelector("path")) return;


    // ==========================================
    // 7. MOTOR SPECIFICATIONS
    // ==========================================

    const motorPower = 50;     // kW

    const motorRPM = 1470;     // RPM

    const motorFrequency = 50; // Hz


    // Rated Torque Formula
    // T = (9550 × Power) / RPM

    const ratedTorque =
        (9550 * motorPower) / motorRPM;


    // Angular Velocity Formula
    // ω = (2 × π × RPM) / 60

    const angularVelocity =
        (2 * Math.PI * motorRPM) / 60;


    // ==========================================
    // 8. MAIN VFD CALCULATION FUNCTION
    // ==========================================

    function updateVFD() {

        // Read slider values

        const accelerationTime = Number(acc.value);

        const loadInertia = Number(inertia.value);

        const loadTorque = Number(load.value);


        // Prevent invalid calculations

        if (
            accelerationTime <= 0 ||
            !Number.isFinite(accelerationTime) ||
            !Number.isFinite(loadInertia) ||
            !Number.isFinite(loadTorque)
        ) {
            return;
        }


        // ======================================
        // FREQUENCY RAMP RATE
        // ======================================

        const rampRate =
            motorFrequency / accelerationTime;


        // ======================================
        // REQUIRED MOTOR TORQUE
        // ======================================

        // T = Load Torque + (J × ω / Time)

        const requiredTorque =
            loadTorque +
            (loadInertia * angularVelocity) /
            accelerationTime;


        // ======================================
        // ACCELERATION TIME AT RATED TORQUE
        // ======================================

        // t = J × ω / (Tm - TL)

        const availableTorque =
            ratedTorque - loadTorque;

        let minimumTime = null;

        if (availableTorque > 0) {

            minimumTime =
                (loadInertia * angularVelocity) /
                availableTorque;

        }


        // ======================================
        // MOTOR TORQUE PERCENTAGE
        // ======================================

        const torquePercentage =
            (requiredTorque / ratedTorque) * 100;


        // ======================================
        // 9. UPDATE DISPLAY VALUES
        // ======================================

        byId("seconds").textContent =
            accelerationTime + " s";

        byId("mass").textContent =
            loadInertia + " kg·m²";

        byId("torque").textContent =
            loadTorque + " N·m";

        byId("rate").textContent =
            rampRate.toFixed(2) + " Hz/s";

        byId("needed").textContent =
            requiredTorque.toFixed(1) + " N·m";


        if (minimumTime !== null) {

            byId("minimum").textContent =
                minimumTime.toFixed(2) + " s";

        } else {

            byId("minimum").textContent =
                "Unavailable";

        }


        // ======================================
        // 10. MOTOR OVERLOAD WARNING
        // ======================================

        const status = byId("status");

        status.classList.toggle(
            "over",
            requiredTorque > ratedTorque
        );


        if (loadTorque >= ratedTorque) {

            status.textContent =
                "⚠ " +
                torquePercentage.toFixed(1) +
                "% of rated torque. " +
                "Load torque equals or exceeds rated torque. " +
                "Increasing acceleration time alone cannot solve this.";

        }

        else if (requiredTorque > ratedTorque) {

            status.textContent =
                "⚠ " +
                torquePercentage.toFixed(1) +
                "% of rated torque. " +
                "Required torque exceeds rated torque. " +
                "Increase acceleration time or verify motor " +
                "and VFD overload capacity.";

        }

        else {

            status.textContent =
                "✓ " +
                torquePercentage.toFixed(1) +
                "% of rated torque. " +
                "Within the assumed rated torque. " +
                "Verify actual operating conditions during commissioning.";

        }


        // ======================================
        // 11. ACTIVE PRESET BUTTON
        // ======================================

        presetButtons.forEach(button => {

            const selected =
                Number(button.dataset.sec) === accelerationTime;

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

        });


        // Update acceleration graph

        drawVFDGraph(accelerationTime);

    }


    // ==========================================
    // 12. INTERACTIVE VFD GRAPH
    // ==========================================

    function drawVFDGraph(time) {

        graph.setAttribute(
            "aria-label",
            "VFD acceleration from 0 to 50 Hz in " +
            time +
            " seconds"
        );

        let drawing = "";


        // Graph Axis Titles

        drawing += `
            <text x="42" y="19">
                Frequency (Hz)
            </text>

            <text
                x="265"
                y="275"
                text-anchor="middle">
                Time (Seconds)
            </text>
        `;


        // ======================================
        // Y-AXIS FREQUENCY GRID
        // ======================================

        for (let i = 0; i <= 5; i++) {

            const y = 220 - (36 * i);

            drawing += `
                <path
                    stroke="#d7dfeb"
                    stroke-width="1"
                    d="M42 ${y} H490"
                />

                <text
                    x="32"
                    y="${y + 5}"
                    text-anchor="end">
                    ${i * 10}
                </text>
            `;

        }


        // ======================================
        // X-AXIS TIME GRID
        // ======================================

        for (let i = 0; i <= 40; i += 5) {

            const x = 42 + (i * 11.2);

            drawing += `
                <path
                    stroke="#e7ebf3"
                    stroke-width="1"
                    d="M${x} 40 V220"
                />

                <text
                    x="${x}"
                    y="244"
                    text-anchor="middle">
                    ${i}
                </text>
            `;

        }


        // Calculate graph position

        const xPosition = 42 + (time * 11.2);


        // ======================================
        // GRAPH BACKGROUND AREA
        // ======================================

        drawing += `
            <path
                d="M42 220
                   L${xPosition} 40
                   H490
                   V220
                   Z"
                fill="#3308d1"
                opacity="0.06"
            />
        `;


        // ======================================
        // GRAPH AXES
        // ======================================

        drawing += `
            <path
                d="M42 40 V220 H490"
                stroke="#64748b"
                stroke-width="1.5"
                fill="none"
            />
        `;


        // ======================================
        // SELECTED ACCELERATION LINE
        // ======================================

        drawing += `
            <path
                d="M42 220 L${xPosition} 40 H490"
                stroke="#3308d1"
                stroke-width="4"
                stroke-linejoin="round"
                stroke-linecap="round"
                fill="none"
            />
        `;


        // ======================================
        // 15 SECOND REFERENCE LINE
        // ======================================

        drawing += `
            <path
                d="M42 220 L210 40 H490"
                stroke="#09856a"
                stroke-width="3"
                stroke-dasharray="7 6"
                fill="none"
            />
        `;


        // ======================================
        // VERTICAL INDICATION LINE
        // ======================================

        drawing += `
            <path
                d="M${xPosition} 40 V220"
                stroke="#3308d1"
                stroke-width="1.5"
                stroke-dasharray="4 4"
                fill="none"
            />
        `;


        // ======================================
        // TARGET FREQUENCY POINT
        // ======================================

        drawing += `
            <circle
                cx="${xPosition}"
                cy="40"
                r="6"
                fill="#3308d1"
                stroke="#ffffff"
                stroke-width="2"
            />
        `;


        // ======================================
        // GRAPH RESULT TEXT
        // ======================================

        drawing += `
            <text
                x="490"
                y="19"
                text-anchor="end"
                font-weight="bold"
                fill="#3308d1">
                50 Hz at ${time} s
            </text>
        `;


        // Render complete SVG graph

        graph.innerHTML = drawing;

    }


    // ==========================================
    // 13. SLIDER EVENT LISTENERS
    // ==========================================

    acc.addEventListener("input", updateVFD);

    inertia.addEventListener("input", updateVFD);

    load.addEventListener("input", updateVFD);


    // ==========================================
    // 14. PRESET BUTTONS
    // ==========================================

    presetButtons.forEach(button => {

        button.addEventListener("click", (event) => {

            event.preventDefault();

            acc.value = button.dataset.sec;

            updateVFD();

        });

    });


    // ==========================================
    // 15. RESET BUTTON
    // ==========================================

    resetButton.addEventListener("click", (event) => {

        event.preventDefault();

        acc.value = acc.defaultValue;

        inertia.value = inertia.defaultValue;

        load.value = load.defaultValue;

        updateVFD();

    });


    // ==========================================
    // 16. INITIALIZE GRAPH ON PAGE LOAD
    // ==========================================

    updateVFD();

});