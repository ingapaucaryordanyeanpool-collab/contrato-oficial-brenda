const btnNo = document.getElementById('btn-no');
const btnSi = document.getElementById('btn-si');
const documento = document.getElementById('documento');
const mensajeExito = document.getElementById('mensaje-exito');

// Función matemática para mover el botón "No"
function huir(e) {
    e.preventDefault(); // Evita el toque accidental en celulares
    
    // Obtenemos dimensiones de la pantalla actual
    const anchoVentana = window.innerWidth;
    const altoVentana = window.innerHeight;
    
    // Obtenemos dimensiones del botón
    const anchoBoton = btnNo.offsetWidth;
    const altoBoton = btnNo.offsetHeight;
    
    // Calculamos nueva posición asegurando que no se salga de los bordes
    const maxX = anchoVentana - anchoBoton - 20;
    const maxY = altoVentana - altoBoton - 20;
    
    const nuevaX = Math.max(10, Math.random() * maxX);
    const nuevaY = Math.max(10, Math.random() * maxY);
    
    // Aplicamos la nueva posición forzada
    btnNo.style.position = 'fixed';
    btnNo.style.left = `${nuevaX}px`;
    btnNo.style.top = `${nuevaY}px`;
}

// Eventos para Desktop (mouse) y Mobile (toque)
btnNo.addEventListener('mouseover', huir);
btnNo.addEventListener('touchstart', huir);

// Cuando la Titular acepta el contrato
btnSi.addEventListener('click', () => {
    // Escondemos el contrato
    documento.classList.add('oculto');
    
    // Mostramos el certificado de aprobación
    mensajeExito.classList.remove('oculto');
    
    // Disparamos confeti legal
    lanzarConfetiLegal();
});

function lanzarConfetiLegal() {
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    // Colores más elegantes: Dorado, Blanco y Rojo
    var defaults = { startVelocity: 40, spread: 360, ticks: 100, zIndex: 100, colors: ['#d4af37', '#ffffff', '#b30000'] };

    function randomInRange(min, max) { return Math.random() * (max - min) + min; }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        var particleCount = 60 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}