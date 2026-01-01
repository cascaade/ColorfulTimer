function parseRGB(rgb) {
    const s = rgb.split("(")[1].split(")")[0].split(", ");
    return { r: s[0], g: s[1], b: s[2] };
}

function getTime(ptime) {
    const a = parseInt(ptime.split(":")[0]);
    const b = parseInt(ptime.split(":")[1]);

    console.log(ptime);
    

    if (a > 60 || b > 59 || ptime.split(":")[2]) {
        console.error("Invalid time.");
        return;
    }

    return a * 60 + b;
}

function parseTime(s) {
    let a = Math.floor(s / 60);
    let b = s % 60;

    console.log(s);
    

    if (a.toString().length > 2 || b.toString().length > 2) {
        console.error("Invalid time.");
        return;
    }

    if (a.toString().length == 1) {
        a = "0" + a;
    }

    if (b.toString().length == 1) {
        b = "0" + b;
    }

    return a + ":" + b;
}

function controlFields(disable) {
    document.getElementById("tsMinuteTen").disabled = disable;
    document.getElementById("tsMinuteOne").disabled = disable;
    document.getElementById("tsSecondTen").disabled = disable;
    document.getElementById("tsSecondOne").disabled = disable;
}

let goalTime;
let timeLeft;
let interval;

let focused = true;
let programTime = "15:00";
let programTimeChanged = false;

function stop() {
    clearInterval(interval);
    interval = null;
    timeLeft = goalTime - Date.now();
    programTimeChanged = false;

    document.getElementById("start").innerText = "play_arrow";
    controlFields(false);
}

function start() {
    if (interval) {
        stop();
        return;
    }

    document.getElementById("start").innerText = "pause";

    controlFields(true);

    goalTime = Date.now() + (programTimeChanged ? getTime(programTime) * 1000 : timeLeft || 60000);
    timeLeft = null;

    function updTimer() {
        const timeLeft = goalTime - Date.now();

        if (timeLeft <= 0) {
            window.clearInterval(interval);

            stop();

            let sound = new Audio('sound.mp3');
            sound.loop = true;
            sound.play();
        } else {
            document.getElementById("timer").innerText = parseTime(
                Math.trunc(timeLeft / 1000)
            );
            if (focused) {
                document.title = "Timer";
            } else {
                document.title = "Timer: " + parseTime(
                    Math.trunc(timeLeft / 1000)
                );
            }
        }
    }

    interval = setInterval(updTimer, 10);
}

document.getElementById("start").addEventListener("click", start);
document.getElementById("background").addEventListener("keydown", function (e) {
    if (e.key == " ") {
        start();
    }
});

// window.addEventListener("blur", function () {
//     focused = null;
//     if (started) {
//         document.title = "Timer: " + parseTime(started);
//     }
// })

// window.addEventListener("focus", function () {
//     focused = true;
//     document.title = "Timer";
// })

function setConfig(config) {
    if (config.background) {
        document.getElementById("background").style.backgroundImage =
            config.background;
    }
    if (config.color) {
        settings.color = config.color;
        document.getElementById("timer").style.color = config.color;
        document.getElementById("settingsbtn").style.color = config.color;
        document.getElementById("start").style.color = config.color;

        if (settings.anti_lag == true && started) {
            const rgbColor = parseRGB(
                document.getElementById("start").style.color
            );
            document.getElementById("start").style.color =
                "rgba(" +
                rgbColor.r +
                ", " +
                rgbColor.g +
                ", " +
                rgbColor.b +
                ", 0.5)";
        }
    }
}

function onClockInput() {
    let a =
        document.getElementById("tsMinuteTen").value +
        document.getElementById("tsMinuteOne").value;
    let b =
        document.getElementById("tsSecondTen").value +
        document.getElementById("tsSecondOne").value;

    if (a.toString().length == 1) {
        a = "0" + a;
    }

    if (b.toString().length == 1) {
        b = "0" + b;
    }

    programTime = a + ":" + b;
    document.getElementById("timer").innerText = programTime;
    programTimeChanged = true;
}

document.getElementById("tsMinuteTen").addEventListener("input", onClockInput);
document.getElementById("tsMinuteOne").addEventListener("input", onClockInput);
document.getElementById("tsSecondTen").addEventListener("input", onClockInput);
document.getElementById("tsSecondOne").addEventListener("input", onClockInput);
