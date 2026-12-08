
$(document).ready(function () {

    // Fecha y hora de lanzamiento
    // 7 de diciembre de 2026 a las 00:00
    const targetDate = moment.tz(
        "2026-12-14 00:00:00",
        "America/Mexico_City"
    );

    // Fecha actual
    const currentDate = moment();

    // Diferencia en segundos
    const diff = Math.max(
        0,
        Math.floor(targetDate.diff(currentDate) / 1000)
    );

    // Inicializar contador
    $(".clock").FlipClock(diff, {
        clockFace: "DailyCounter",
        countdown: true,
        autoStart: diff > 0,

        language: "spanish",

        callbacks: {
            stop: function () {
                console.log("¡El contador ha terminado!");

                $(".clock").addClass("finished");
            }
        }
    });

    // Comprobar fecha
    if (diff <= 0) {
        console.log("La fecha de lanzamiento ya llegó.");
    }

});
