function calcularEstado() {
    // 1. OBTENER EL DATO
    // Buscamos el valor que el usuario escribió en la caja de texto
    let temperaturaC = document.getElementById("inputTemp").value;

    // Verificamos que el usuario haya escrito algo
    if (temperaturaC === "") {
        alert("Por favor, ingresa una temperatura.");
        return;
    }

    // Convertimos el texto a número decimal (float) para poder hacer matemáticas
    temperaturaC = parseFloat(temperaturaC);

    // 2. CONVERTIR A FAHRENHEIT
    // Fórmula: (C * 9/5) + 32
    let temperaturaF = (temperaturaC * 9/5) + 32;

    // 3. DETERMINAR EL ESTADO (Lógica de la gráfica)
    let estado = "";
    let color = ""; // Variable extra para darle color al texto según el estado

    if (temperaturaC > 100) {
        // Arriba de 100°C es GAS
        estado = "GAS (Vapor)";
        color = "#e67e22"; // Naranja
    } 
    else if (temperaturaC === 100) {
        // Exactamente en 100°C es el punto de cambio
        estado = "CONDENSACIÓN (Punto de ebullición)";
        color = "#d35400"; // Rojo oscuro
    } 
    else if (temperaturaC > 0 && temperaturaC < 100) {
        // Entre 0°C y 100°C es LÍQUIDO
        estado = "LÍQUIDO";
        color = "#3498db"; // Azul
    } 
    else if (temperaturaC === 0) {
        // Exactamente en 0°C es el punto de cambio
        estado = "SOLIDIFICACIÓN (Punto de congelación)";
        color = "#2980b9"; // Azul oscuro
    } 
    else {
        // Menor a 0°C (ejemplo: -20°C) es SÓLIDO
        estado = "SÓLIDO (Hielo)";
        color = "#95a5a6"; // Gris hielo
    }

    // 4. MOSTRAR RESULTADO
    // Creamos el mensaje final
    let mensaje = `
        Temperatura en Fahrenheit: ${temperaturaF.toFixed(1)} °F <br>
        Estado del agua: <span style="color:${color}; font-size: 1.2em;">${estado}</span>
    `;

    // Insertamos el mensaje en el HTML
    document.getElementById("resultado").innerHTML = mensaje;
}