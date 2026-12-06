document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       BOOKING FORM
    ========================================= */

    const bookingForm = document.querySelector("#bookingForm");

    if (!bookingForm) {
        return;
    }


    /* =========================================
       SERVICE MULTI-SELECT
    ========================================= */

    const serviceMultiselect =
        document.querySelector("#serviceMultiselect");

    const serviceSelectButton =
        document.querySelector("#serviceSelectButton");

    const serviceSelectText =
        document.querySelector("#serviceSelectText");

    const serviceCheckboxes =
        document.querySelectorAll(
            '#serviceDropdown input[type="checkbox"]'
        );


    /* =========================================
       SERVICE DROPDOWN BUTTON
    ========================================= */

    if (serviceSelectButton && serviceMultiselect) {

        serviceSelectButton.addEventListener("click", function (event) {

            event.stopPropagation();

            serviceMultiselect.classList.toggle("open");

        });

    }


    /* =========================================
       SERVICE CHECKBOXES
    ========================================= */

    serviceCheckboxes.forEach(function (checkbox) {

        checkbox.addEventListener("change", function () {

            const selected =
                Array.from(serviceCheckboxes)
                    .filter(function (item) {
                        return item.checked;
                    })
                    .map(function (item) {
                        return item.value;
                    });


            /* Maximum 3 services */

            if (selected.length > 3) {

                checkbox.checked = false;

                showServiceLimitNotification();

                return;
            }


            /* Update service button text */

            if (serviceSelectText) {

                serviceSelectText.textContent =
                    selected.length > 0
                        ? selected.join(", ")
                        : "Select a service";

            }

        });

    });


    /* =========================================
       SERVICE LIMIT NOTIFICATION
    ========================================= */

    function showServiceLimitNotification() {

        const existingNotification =
            document.querySelector("#serviceLimitNotification");

        if (existingNotification) {
            existingNotification.remove();
        }


        const notification =
            document.createElement("div");

        notification.id =
            "serviceLimitNotification";


        notification.innerHTML = `
            <div class="service-limit-icon">
                <span>!</span>
            </div>

            <div class="service-limit-content">
                <strong>Maximum 3 Services</strong>

                <span>
                    You can select up to 3 services for one booking.
                </span>
            </div>

            <button
                type="button"
                class="service-limit-close"
                aria-label="Close notification"
            >
                ×
            </button>
        `;


        document.body.appendChild(notification);


        requestAnimationFrame(function () {

            notification.classList.add("show");

        });


        const closeButton =
            notification.querySelector(
                ".service-limit-close"
            );


        if (closeButton) {

            closeButton.addEventListener(
                "click",
                function () {

                    notification.classList.remove("show");

                    setTimeout(function () {

                        if (notification.parentElement) {
                            notification.remove();
                        }

                    }, 350);

                }
            );

        }


        /* Automatically remove notification */

        setTimeout(function () {

            if (notification.parentElement) {

                notification.classList.remove("show");

                setTimeout(function () {

                    if (notification.parentElement) {
                        notification.remove();
                    }

                }, 350);

            }

        }, 4500);

    }


    /* =========================================
       CLOSE SERVICE DROPDOWN
       WHEN CLICKING OUTSIDE
    ========================================= */

    document.addEventListener("click", function (event) {

        if (
            serviceMultiselect &&
            !serviceMultiselect.contains(event.target)
        ) {

            serviceMultiselect.classList.remove("open");

        }

    });


    /* =========================================
       BOOKING FORM SUBMIT
    ========================================= */

    bookingForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /* Customer Name */

            const name =
                document
                    .querySelector("#customerName")
                    ?.value
                    .trim() || "";


            /* Customer Phone */

            const phone =
                document
                    .querySelector("#customerPhone")
                    ?.value
                    .trim() || "";


            /* Selected Services */

            const selectedServices =
                Array.from(
                    document.querySelectorAll(
                        '#serviceDropdown input[type="checkbox"]:checked'
                    )
                ).map(function (checkbox) {

                    return checkbox.value;

                });


            /* Check Service */

            if (selectedServices.length === 0) {

                alert(
                    "Please select at least one service."
                );

                return;

            }


            const service =
                selectedServices.join(", ");


            /* Pickup Location */

            const pickup =
                document
                    .querySelector("#pickupLocation")
                    ?.value
                    .trim() || "";


            /* Destination */

            const destination =
                document
                    .querySelector("#destination")
                    ?.value
                    .trim() || "";


            /* Travel Date */

            const travelDate =
                document
                    .querySelector("#travelDate")
                    ?.value || "";


            /* Passengers */

            const passengers =
                document
                    .querySelector("#passengers")
                    ?.value || "";


            /* Trip Type */

            const tripType =
                document
                    .querySelector("#tripType")
                    ?.value || "";


            /* =========================================
               REQUIRED FIELD VALIDATION
            ========================================= */

            if (
                !name ||
                !phone ||
                !pickup ||
                !destination ||
                !travelDate ||
                !passengers ||
                !tripType
            ) {

                alert(
                    "Please fill in all required booking details."
                );

                return;

            }


            /* =========================================
               PHONE VALIDATION
            ========================================= */

            const phonePattern =
                /^[0-9]{10}$/;


            if (!phonePattern.test(phone)) {

                alert(
                    "Please enter a valid 10-digit mobile number."
                );

                return;

            }


            /* =========================================
               FORMAT TRAVEL DATE
            ========================================= */

            const dateObject =
                new Date(
                    travelDate + "T00:00:00"
                );


            const formattedDate =
                dateObject.toLocaleDateString(
                    "en-IN",
                    {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric"
                    }
                );


            /* =========================================
               WHATSAPP MESSAGE
            ========================================= */

            const whatsappMessage = `
*JAIHIND CABS*
*BOOKING REQUEST*
━━━━━━━━━━━━━━━━

*Customer Name:* ${name}
*Phone:* ${phone}
*Service:* ${service}

*Pickup:* ${pickup}
*Destination:* ${destination}
*Travel Date:* ${formattedDate}

*Passengers:* ${passengers}
*Trip Type:* ${tripType}

━━━━━━━━━━━━━━━━
_Please contact me regarding this booking._
`;


            /* =========================================
               WHATSAPP NUMBER
            ========================================= */

            const whatsappNumber =
                "919940162462";


            /* =========================================
               WHATSAPP URL
            ========================================= */

            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(
                    whatsappMessage
                );


            /* =========================================
               OPEN WHATSAPP
            ========================================= */

            window.location.href =
                whatsappURL;

        }
    );


    /* =========================================
       MINIMUM TRAVEL DATE
    ========================================= */

    const dateInput =
        document.querySelector("#travelDate");


    if (dateInput) {

        const today =
            new Date();


        const year =
            today.getFullYear();


        const month =
            String(
                today.getMonth() + 1
            ).padStart(2, "0");


        const day =
            String(
                today.getDate()
            ).padStart(2, "0");


        dateInput.min =
            `${year}-${month}-${day}`;

    }


    /* =========================================
       PHONE NUMBER INPUT
    ========================================= */

    const phoneInput =
        document.querySelector("#customerPhone");


    if (phoneInput) {

        phoneInput.addEventListener(
            "input",
            function () {

                this.value =
                    this.value
                        .replace(/\D/g, "")
                        .slice(0, 10);

            }
        );

    }


    /* =========================================
       HIDE CONFIRMATION WHEN FORM CHANGES
    ========================================= */

    bookingForm.addEventListener(
        "input",
        function () {

            const confirmation =
                document.querySelector(
                    "#bookingConfirmation"
                );


            if (confirmation) {

                confirmation.style.display =
                    "none";

            }

        }
    );

});


/* =========================================
   RESET FORM WHEN RETURNING TO PAGE
========================================= */

window.addEventListener(
    "pageshow",
    function () {

        const form =
            document.getElementById(
                "bookingForm"
            );


        if (form) {

            form.reset();

        }

    }
);