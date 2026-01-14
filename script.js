 let timer;
        let is24Hour = true;

        function updateClock() {
            const now = new Date();
            let hours = now.getHours();
            let minutes = now.getMinutes();
            let seconds = now.getSeconds();
            let ampm = "";

            if (!is24Hour) {
                ampm = hours >= 12 ? " PM" : " AM";
                hours = hours % 12 || 12;
            }

            hours = hours < 10 ? "0" + hours : hours;
            minutes = minutes < 10 ? "0" + minutes : minutes;
            seconds = seconds < 10 ? "0" + seconds : seconds;

            document.getElementById("clock").innerHTML =
                hours + ":" + minutes + ":" + seconds + ampm;
        }

        function startClock() {
            if (!timer) {
                updateClock();
                timer = setInterval(updateClock, 1000);
            }
        }

        function stopClock() {
            clearInterval(timer);
            timer = null;
        }

        function toggleFormat() {
            is24Hour = !is24Hour;
            updateClock();
        }

        startClock();