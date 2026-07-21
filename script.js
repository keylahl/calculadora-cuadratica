function NumeroValido(texto) {
    const textoLimpio = texto.trim();
    const patronNumero = /^[-+]?\d+(\.\d+)?$/;

    return patronNumero.test(textoLimpio);
}

function validarDatos(strA, strB, strC) {
    if (strA.trim() === "" || strB.trim() === "" || strC.trim() === "") {
        return "Debe completar todos los campos.";
    }

    if (!NumeroValido(strA) || !NumeroValido(strB) || !NumeroValido(strC)) {
        return "Entrada no válida: No use símbolos (@, #, $), letras ni espacios intermedios.";
    }

    const a = parseFloat(strA);
    if (a === 0) {
        return "El coeficiente 'a' no puede ser cero (no sería una ecuación cuadrática).";
    }

    return null;
}

function calcularDiscriminante(a, b, c) {
    return (b * b) - (4 * a * c);
}

function mostrarResultado(a, b, d, divSalida) {
    let mensaje = "";

    if (d > 0) {
        const x1 = (-b + Math.sqrt(d)) / (2 * a);
        const x2 = (-b - Math.sqrt(d)) / (2 * a);
        
        mensaje = `
            <h3>Cantidad de soluciones: 2 soluciones reales distintas</h3>
            <p><strong>Resultados calculados:</strong></p>
            <ul>
                <li><strong>x₁ =</strong> ${x1.toFixed(2)}</li>
                <li><strong>x₂ =</strong> ${x2.toFixed(2)}</li>
            </ul>
        `;

    } else if (d === 0) {
        const x = -b / (2 * a);
        
        mensaje = `
            <h3>Cantidad de soluciones: 1 solución real (raíz doble)</h3>
            <p><strong>Resultado calculado:</strong></p>
            <ul>
                <li><strong>x =</strong> ${x.toFixed(2)}</li>
            </ul>
        `;

    } else {
        const parteReal = (-b / (2 * a)).toFixed(2);
        const parteImaginaria = (Math.sqrt(-d) / (2 * a)).toFixed(2);
        
        mensaje = `
            <h3>Cantidad de soluciones: 2 soluciones complejas (imaginarias)</h3>
            <p><strong>Resultados calculados: </strong></p>
            <ul>
                <li><strong>x₁ =</strong> ${parteReal} + ${parteImaginaria}i</li>
                <li><strong>x₂ =</strong> ${parteReal} - ${parteImaginaria}i</li>
            </ul>
        `;
    }

    divSalida.innerHTML = mensaje;
    divSalida.classList.remove("oculto");
}

function resolverEcuacion() {
    const strA = document.getElementById("coef-a").value;
    const strB = document.getElementById("coef-b").value;
    const strC = document.getElementById("coef-c").value;

    const divError = document.getElementById("mensaje-error");
    const divSalida = document.getElementById("resultado-salida");

    divError.classList.add("oculto");
    divSalida.classList.add("oculto");
    divError.textContent = "";
    divSalida.innerHTML = "";

    const mensajeError = validarDatos(strA, strB, strC);
    
    if (mensajeError) {
        divError.textContent = mensajeError;
        divError.classList.remove("oculto");
        return;
    }

    const a = parseFloat(strA);
    const b = parseFloat(strB);
    const c = parseFloat(strC);

    const discriminante = calcularDiscriminante(a, b, c);

    mostrarResultado(a, b, discriminante, divSalida);
}