
        window.onload = function() {
            const inputFormSection = document.getElementById("input-form-section");
            const countdownDisplaySection = document.getElementById("countdown-display-section");
            const eventNameInput = document.getElementById("event-name");
            const eventDateInput = document.getElementById("event-date");
            const eventTimeInput = document.getElementById("event-time");
            const startButton = document.getElementById("start-button");
            const resetButton = document.getElementById("reset-button");
            const messageBox = document.getElementById("message-box");
            
            const timerTitle = document.getElementById("timer-title");
            const daysEl = document.getElementById("days");
            const hoursEl = document.getElementById("hours");
            const minutesEl = document.getElementById("minutes");
            const secondsEl = document.getElementById("seconds");

            let countdownInterval;

           
            startButton.addEventListener("click", startCountdown);
            resetButton.addEventListener("click", resetCountdown);

           
            function startCountdown() {
                const eventName = eventNameInput.value.trim() || "Event";
                const eventDate = eventDateInput.value;
                const eventTime = eventTimeInput.value || "00:00";
                const targetDateString = `${eventDate}T${eventTime}:00`;
                const countDownDate = new Date(targetDateString).getTime();

                if (!eventDate) {
                    showMessage("Please select a valid date.");
                    return;
                }
            
                const now = new Date().getTime();
                if (countDownDate < now) {
                    showMessage("The selected date and time must be in the future.");
                    return;
                }
                inputFormSection.classList.add("hidden");
                countdownDisplaySection.classList.remove("hidden");
                messageBox.style.display = "none"; 
            
                timerTitle.textContent =` Time until ${eventName}`;

                
                if (countdownInterval) {
                    clearInterval(countdownInterval);
                }

                countdownInterval = setInterval(() => {
                    const now = new Date().getTime();
                    const distance = countDownDate - now;

                    if (distance < 0) {
                        clearInterval(countdownInterval);
                        timerTitle.textContent =`${eventName} has started😎!`;
                        daysEl.textContent = "00";
                        hoursEl.textContent = "00";
                        minutesEl.textContent = "00";
                        secondsEl.textContent = "00";
                    } else {
                        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                        daysEl.textContent = String(days).padStart(2, '0');
                        hoursEl.textContent = String(hours).padStart(2, '0');
                        minutesEl.textContent = String(minutes).padStart(2, '0');
                        secondsEl.textContent = String(seconds).padStart(2, '0');
                    }
                }, 1000);
            }
            function resetCountdown() {
                if (countdownInterval) {
                    clearInterval(countdownInterval);
                }
                countdownDisplaySection.classList.add("hidden");
                inputFormSection.classList.remove("hidden");
                eventNameInput.value = "";
                eventDateInput.value = "";
                eventTimeInput.value = "";

                daysEl.textContent = "00";
                hoursEl.textContent = "00";
                minutesEl.textContent = "00";
                secondsEl.textContent = "00";
            }
            
            function showMessage(message) {
                messageBox.textContent = message;
                messageBox.style.display = "block";
            }
        };