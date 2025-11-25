
        // DOM Elements
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        const ampmElement = document.getElementById('ampm');
        const dateElement = document.getElementById('date');
        const formatToggle = document.getElementById('format-toggle');
        const themeToggle = document.getElementById('theme-toggle');
        
        // Tab elements
        const tabs = document.querySelectorAll('.tab');
        const tabContents = document.querySelectorAll('.tab-content');
        
        // Stopwatch elements
        const stopwatchDisplay = document.querySelector('.stopwatch-display');
        const stopwatchStart = document.getElementById('stopwatch-start');
        const stopwatchPause = document.getElementById('stopwatch-pause');
        const stopwatchReset = document.getElementById('stopwatch-reset');
        const stopwatchLaps = document.getElementById('stopwatch-laps');
        
        // Timer elements
        const timerDisplay = document.querySelector('.timer-display');
        const timerHours = document.getElementById('timer-hours');
        const timerMinutes = document.getElementById('timer-minutes');
        const timerSeconds = document.getElementById('timer-seconds');
        const timerStart = document.getElementById('timer-start');
        const timerPause = document.getElementById('timer-pause');
        const timerReset = document.getElementById('timer-reset');

        // State variables
        let is24HourFormat = true;
        let isDarkTheme = true;
        
        // Stopwatch variables
        let stopwatchInterval;
        let stopwatchTime = 0;
        let stopwatchRunning = false;
        let laps = [];
        
        // Timer variables
        let timerInterval;
        let timerTime = 0;
        let timerRunning = false;
        let originalTimerTime = 0;

        // Initialize the clock
        function updateClock() {
            const now = new Date();
            
            let hours = now.getHours();
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            
            let ampm = '';
            
            if (!is24HourFormat) {
                ampm = hours >= 12 ? 'PM' : 'AM';
                hours = hours % 12 || 12;
            }
            
            hoursElement.textContent = String(hours).padStart(2, '0');
            minutesElement.textContent = minutes;
            secondsElement.textContent = seconds;
            ampmElement.textContent = ampm;
            
            // Update date
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            dateElement.textContent = now.toLocaleDateString(undefined, options);
        }

        // Format toggle functionality
        formatToggle.addEventListener('click', () => {
            is24HourFormat = !is24HourFormat;
            formatToggle.querySelector('span').textContent = is24HourFormat ? '24-Hour' : '12-Hour';
            updateClock();
        });

        // Theme toggle functionality
        themeToggle.addEventListener('click', () => {
            isDarkTheme = !isDarkTheme;
            document.body.classList.toggle('light-theme', !isDarkTheme);
            themeToggle.querySelector('span').textContent = isDarkTheme ? 'Dark Mode' : 'Light Mode';
            themeToggle.querySelector('i').className = isDarkTheme ? 'fas fa-moon' : 'fas fa-sun';
        });

        // Tab functionality
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.getAttribute('data-tab');
                
                // Update active tab
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Show active tab content
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === `${tabId}-tab`) {
                        content.classList.add('active');
                    }
                });
            });
        });

        // Stopwatch functionality
        function formatStopwatchTime(time) {
            const hours = Math.floor(time / 3600000);
            const minutes = Math.floor((time % 3600000) / 60000);
            const seconds = Math.floor((time % 60000) / 1000);
            const milliseconds = Math.floor((time % 1000) / 10);
            
            return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(2, '0')}`;
        }

        function updateStopwatch() {
            stopwatchTime += 10;
            stopwatchDisplay.textContent = formatStopwatchTime(stopwatchTime);
        }

        stopwatchStart.addEventListener('click', () => {
            if (!stopwatchRunning) {
                stopwatchInterval = setInterval(updateStopwatch, 10);
                stopwatchRunning = true;
                stopwatchStart.disabled = true;
                stopwatchPause.disabled = false;
                stopwatchReset.disabled = false;
            }
        });

        stopwatchPause.addEventListener('click', () => {
            if (stopwatchRunning) {
                clearInterval(stopwatchInterval);
                stopwatchRunning = false;
                stopwatchStart.disabled = false;
                stopwatchPause.disabled = true;
                
                // Add lap
                laps.push(stopwatchTime);
                const lapItem = document.createElement('div');
                lapItem.textContent = `Lap ${laps.length}: ${formatStopwatchTime(stopwatchTime)}`;
                lapItem.style.padding = '5px 0';
                lapItem.style.borderBottom = '1px solid var(--secondary-color)';
                stopwatchLaps.appendChild(lapItem);
            }
        });

        stopwatchReset.addEventListener('click', () => {
            clearInterval(stopwatchInterval);
            stopwatchTime = 0;
            stopwatchDisplay.textContent = formatStopwatchTime(stopwatchTime);
            stopwatchRunning = false;
            stopwatchStart.disabled = false;
            stopwatchPause.disabled = true;
            stopwatchReset.disabled = true;
            
            // Clear laps
            laps = [];
            stopwatchLaps.innerHTML = '';
        });

        // Timer functionality
        function formatTimerTime(time) {
            const hours = Math.floor(time / 3600);
            const minutes = Math.floor((time % 3600) / 60);
            const seconds = time % 60;
            
            if (hours > 0) {
                return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
            }
            return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }

        function updateTimer() {
            if (timerTime <= 0) {
                clearInterval(timerInterval);
                timerRunning = false;
                timerDisplay.textContent = "00:00";
                timerStart.disabled = false;
                timerPause.disabled = true;
                
                // Play alert sound (in a real app)
                alert("Timer finished!");
                return;
            }
            
            timerTime--;
            timerDisplay.textContent = formatTimerTime(timerTime);
        }

        timerStart.addEventListener('click', () => {
            if (!timerRunning) {
                // Set timer time from inputs if not already set
                if (timerTime === 0) {
                    const hours = parseInt(timerHours.value) || 0;
                    const minutes = parseInt(timerMinutes.value) || 0;
                    const seconds = parseInt(timerSeconds.value) || 0;
                    
                    timerTime = hours * 3600 + minutes * 60 + seconds;
                    originalTimerTime = timerTime;
                }
                
                if (timerTime > 0) {
                    timerInterval = setInterval(updateTimer, 1000);
                    timerRunning = true;
                    timerStart.disabled = true;
                    timerPause.disabled = false;
                }
            }
        });

        timerPause.addEventListener('click', () => {
            if (timerRunning) {
                clearInterval(timerInterval);
                timerRunning = false;
                timerStart.disabled = false;
                timerPause.disabled = true;
            }
        });

        timerReset.addEventListener('click', () => {
            clearInterval(timerInterval);
            timerRunning = false;
            timerTime = originalTimerTime;
            timerDisplay.textContent = formatTimerTime(timerTime);
            timerStart.disabled = false;
            timerPause.disabled = true;
        });

        // Initialize the app
        updateClock();
        setInterval(updateClock, 1000);
        
        // Set initial timer display
        timerTime = 25 * 60; // 25 minutes
        originalTimerTime = timerTime;
        timerDisplay.textContent = formatTimerTime(timerTime);
    