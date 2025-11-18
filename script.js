
const mapaRiesgo = {
    andalucia: {
        nombre: 'Andalucía',
        provincias: {
            almeria: { alerta: '🟢 BAJA', volumen: '0.3M €', patron: 'Inversión', indiceRiesgo: 35 },
            cadiz: { alerta: '🟠 ALTA', volumen: '1.5M €', patron: 'Phishing Bancario', indiceRiesgo: 72 },
            cordoba: { alerta: '🟡 MODERADA', volumen: '0.4M €', patron: 'Fraude CNP', indiceRiesgo: 40 },
            granada: { alerta: '🟡 MODERADA', volumen: '0.8M €', patron: 'BEC (Correo Empresarial)', indiceRiesgo: 55 },
            huelva: { alerta: '🟢 BAJA', volumen: '0.2M €', patron: 'Mule Accounts', indiceRiesgo: 25 },
            jaen: { alerta: '🟡 MODERADA', volumen: '0.3M €', patron: 'Inversión', indiceRiesgo: 45 },
            malaga: { alerta: '🔴 CRÍTICA', volumen: '2.2M €', patron: 'Fraude CNP', indiceRiesgo: 85 },
            sevilla: { alerta: '🟠 ALTA', volumen: '1.9M €', patron: 'Phishing Bancario', indiceRiesgo: 78 },
        }
    },
    aragon: {
        nombre: 'Aragón',
        provincias: {
            huesca: { alerta: '🟢 BAJA', volumen: '0.1M €', patron: 'Mule Accounts', indiceRiesgo: 20 },
            teruel: { alerta: '🟢 BAJA', volumen: '0.05M €', patron: 'Inversión', indiceRiesgo: 15 },
            zaragoza: { alerta: '🟡 MODERADA', volumen: '0.9M €', patron: 'BEC (Correo Empresarial)', indiceRiesgo: 50 },
        }
    },
    asturias: {
        nombre: 'Principado de Asturias',
        provincias: {
            asturias: { alerta: '🟡 MODERADA', volumen: '0.7M €', patron: 'Phishing Bancario', indiceRiesgo: 58 },
        }
    },
    baleares: {
        nombre: 'Islas Baleares',
        provincias: {
            baleares: { alerta: '🟠 ALTA', volumen: '1.1M €', patron: 'Fraude CNP', indiceRiesgo: 65 },
        }
    },
    canarias: {
        nombre: 'Islas Canarias',
        provincias: {
            'las-palmas': { alerta: '🟡 MODERADA', volumen: '0.7M €', patron: 'BEC (Correo Empresarial)', indiceRiesgo: 52 },
            'santa-cruz-tenerife': { alerta: '🟠 ALTA', volumen: '0.9M €', patron: 'Phishing Bancario', indiceRiesgo: 68 },
        }
    },
    cantabria: {
        nombre: 'Cantabria',
        provincias: {
            cantabria: { alerta: '🟢 BAJA', volumen: '0.2M €', patron: 'Mule Accounts', indiceRiesgo: 30 },
        }
    },
    'castilla-la-mancha': {
        nombre: 'Castilla-La Mancha',
        provincias: {
            albacete: { alerta: '🟢 BAJA', volumen: '0.15M €', patron: 'Inversión', indiceRiesgo: 28 },
            'ciudad-real': { alerta: '🟡 MODERADA', volumen: '0.3M €', patron: 'Fraude CNP', indiceRiesgo: 42 },
            cuenca: { alerta: '🟢 BAJA', volumen: '0.08M €', patron: 'Mule Accounts', indiceRiesgo: 18 },
            guadalajara: { alerta: '🟡 MODERADA', volumen: '0.4M €', patron: 'BEC (Correo Empresarial)', indiceRiesgo: 48 },
            toledo: { alerta: '🟠 ALTA', volumen: '0.6M €', patron: 'Phishing Bancario', indiceRiesgo: 62 },
        }
    },
    'castilla-y-leon': {
        nombre: 'Castilla y León',
        provincias: {
            avila: { alerta: '🟢 BAJA', volumen: '0.05M €', patron: 'Inversión', indiceRiesgo: 15 },
            burgos: { alerta: '🟡 MODERADA', volumen: '0.3M €', patron: 'Fraude CNP', indiceRiesgo: 40 },
            leon: { alerta: '🟡 MODERADA', volumen: '0.4M €', patron: 'BEC (Correo Empresarial)', indiceRiesgo: 50 },
            palencia: { alerta: '🟢 BAJA', volumen: '0.1M €', patron: 'Mule Accounts', indiceRiesgo: 22 },
            salamanca: { alerta: '🟡 MODERADA', volumen: '0.35M €', patron: 'Phishing Bancario', indiceRiesgo: 45 },
            segovia: { alerta: '🟢 BAJA', volumen: '0.06M €', patron: 'Inversión', indiceRiesgo: 17 },
            soria: { alerta: '🟢 BAJA', volumen: '0.04M €', patron: 'Mule Accounts', indiceRiesgo: 14 },
            valladolid: { alerta: '🟠 ALTA', volumen: '0.7M €', patron: 'Fraude CNP', indiceRiesgo: 65 },
            zamora: { alerta: '🟢 BAJA', volumen: '0.07M €', patron: 'Inversión', indiceRiesgo: 16 },
        }
    },
    cataluna: {
        nombre: 'Cataluña',
        provincias: {
            barcelona: { alerta: '🔴 CRÍTICA', volumen: '3.5M €', patron: 'BEC (Correo Empresarial)', indiceRiesgo: 92 },
            girona: { alerta: '🟠 ALTA', volumen: '0.8M €', patron: 'Fraude CNP', indiceRiesgo: 70 },
            lleida: { alerta: '🟡 MODERADA', volumen: '0.4M €', patron: 'Mule Accounts', indiceRiesgo: 55 },
            tarragona: { alerta: '🟠 ALTA', volumen: '0.6M €', patron: 'Phishing Bancario', indiceRiesgo: 68 },
        }
    },
    extremadura: {
        nombre: 'Extremadura',
        provincias: {
            badajoz: { alerta: '🟢 BAJA', volumen: '0.2M €', patron: 'Inversión', indiceRiesgo: 30 },
            caceres: { alerta: '🟢 BAJA', volumen: '0.1M €', patron: 'Mule Accounts', indiceRiesgo: 20 },
        }
    },
    galicia: {
        nombre: 'Galicia',
        provincias: {
            coruna: { alerta: '🟠 ALTA', volumen: '0.9M €', patron: 'Phishing Bancario', indiceRiesgo: 65 },
            lugo: { alerta: '🟡 MODERADA', volumen: '0.3M €', patron: 'Mule Accounts', indiceRiesgo: 40 },
            ourense: { alerta: '🟢 BAJA', volumen: '0.15M €', patron: 'Inversión', indiceRiesgo: 25 },
            pontevedra: { alerta: '🟡 MODERADA', volumen: '0.7M €', patron: 'Fraude CNP', indiceRiesgo: 50 },
        }
    },
    madrid: {
        nombre: 'Comunidad de Madrid',
        provincias: {
            madrid: { alerta: '🔴 CRÍTICA', volumen: '4.8M €', patron: 'Ataques BEC', indiceRiesgo: 98 },
        }
    },
    murcia: {
        nombre: 'Región de Murcia',
        provincias: {
            murcia: { alerta: '🟠 ALTA', volumen: '1.5M €', patron: 'Fraude CNP', indiceRiesgo: 75 },
        }
    },
    navarra: {
        nombre: 'Comunidad Foral de Navarra',
        provincias: {
            navarra: { alerta: '🟡 MODERADA', volumen: '0.5M €', patron: 'Phishing Bancario', indiceRiesgo: 55 },
        }
    },
    'pais-vasco': {
        nombre: 'País Vasco',
        provincias: {
            alava: { alerta: '🟡 MODERADA', volumen: '0.4M €', patron: 'Mule Accounts', indiceRiesgo: 48 },
            bizkaia: { alerta: '🟠 ALTA', volumen: '1.6M €', patron: 'Apertura Fraudulenta', indiceRiesgo: 80 },
            gipuzkoa: { alerta: '🟠 ALTA', volumen: '0.9M €', patron: 'BEC (Correo Empresarial)', indiceRiesgo: 72 },
        }
    },
    'la-rioja': {
        nombre: 'La Rioja',
        provincias: {
            rioja: { alerta: '🟢 BAJA', volumen: '0.1M €', patron: 'Inversión', indiceRiesgo: 22 },
        }
    },
    valencia: {
        nombre: 'Comunidad Valenciana',
        provincias: {
            alicante: { alerta: '🟡 MODERADA', volumen: '1.2M €', patron: 'Fraude de Inversión', indiceRiesgo: 58 },
            castellon: { alerta: '🟢 BAJA', volumen: '0.4M €', patron: 'Mule Accounts', indiceRiesgo: 35 },
            valencia: { alerta: '🟠 ALTA', volumen: '2.0M €', patron: 'Phishing', indiceRiesgo: 77 },
        }
    },
    ceuta: {
        nombre: 'Ceuta',
        provincias: {
            ceuta: { alerta: '🟢 BAJA', volumen: '0.01M €', patron: 'Inversión', indiceRiesgo: 12 },
        }
    },
    melilla: {
        nombre: 'Melilla',
        provincias: {
            melilla: { alerta: '🟢 BAJA', volumen: '0.01M €', patron: 'Inversión', indiceRiesgo: 12 },
        }
    }
};

const nombresEmergencia = ['Sofía', 'Alejandro', 'Isabella', 'Daniel', 'Valentina', 'Carlos', 'Andrea'];
const apellidosEmergencia = ['García', 'Rodríguez', 'López', 'Martínez', 'Sánchez', 'Pérez', 'Gómez'];
const paisesEmergencia = ['España', 'México', 'Colombia', 'Argentina', 'Chile', 'Perú', 'Portugal'];
const patronesEmergencia = ['BEC', 'CNP', 'Phishing', 'Inversión', 'Mule', 'Apertura Fraudulenta'];
const comunidadesEmergencia = ['Madrid', 'Cataluña', 'Andalucía', 'Galicia', 'Valencia', 'País Vasco', 'Murcia'];

const datosPorFiltro = {
    '24h': { transaccionesSospechosas: '4.890', volumenPotencial: '8.4 M €', factor: 1.0 },
    '7d': { transaccionesSospechosas: '32.100', volumenPotencial: '55.3 M €', factor: 6.5 },
    '30d': { transaccionesSospechosas: '135.500', volumenPotencial: '230.8 M €', factor: 28.0 }
};

const datosFraude = {
    global: {
        totalTransacciones: '2.56 M',
        transaccionesSospechosas: '4.890',
        volumenPotencial: '8.4 M €',
        precisionModelo: '98.7%',
        sparklineData: [
            [50, 52, 55, 58, 59, 61], 
            [10, 15, 22, 18, 25, 30], 
            [75, 78, 85, 80, 90, 95], 
            [98, 97, 98.5, 98.7, 98.6, 98.7]
        ]
    },
    patrones: [
        { nombre: 'Phishing Bancario', valor: 35, colorClass: 'c1' },
        { nombre: 'Fraude CNP (Tarjeta)', valor: 25, colorClass: 'c2' },
        { nombre: 'BEC (Correo Empresarial)', valor: 15, colorClass: 'c3' },
        { nombre: 'Apertura de Cuentas Fraudulentas', valor: 10, colorClass: 'c4' },
        { nombre: 'Otros/Inversión', valor: 15, colorClass: 'c4' }
    ],
    politicas: {
        umbralBloqueo: 85
    },
    modelo: { 
        version: 'v1.4.2',
        fechaEntrenamiento: '15/11/2025',
        accuracy: '98.7%',
        f1score: '0.92',
        rocauc: '0.96',
        latency: '5 ms',
        status: 'ESTABLE',
        log: [
            { version: 'v1.4.2', fecha: '15/11/2025', resultado: 'F1 +0.02, OK', duracion: '45 min' },
            { version: 'v1.4.1', fecha: '01/10/2025', resultado: 'Ajuste de hiperparámetros, OK', duracion: '38 min' },
            { version: 'v1.4.0', fecha: '01/09/2025', resultado: 'Modelo base actualizado (XGBoost), OK', duracion: '55 min' },
        ],
        confusionMatrix: {
            TP: '98.5%', 
            FP: '0.1%',  
            TN: '99.9%', 
            FN: '1.5%'   
        }
    }
};

let currentFilter = '24h'; 
let patronesChartInstance = null; 
let trendChartInstance = null;   
let intervalId = null; 


function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomFloat(min, max, decimals) {
    const str = (Math.random() * (max - min) + min).toFixed(decimals);
    return parseFloat(str);
}

function getRandomElement(arr) {
    return arr[getRandomInt(0, arr.length - 1)];
}

function obtenerClaseAlerta(alerta) {
    if (alerta.includes('CRÍTICA') || alerta.includes('ALTA')) return { css: 'alerta-rojo', bar: 'rojo', color: '#ef5350' };
    if (alerta.includes('MODERADA')) return { css: 'alerta-amarillo', bar: 'amarillo', color: '#ffeb3b' };
    if (alerta.includes('BAJA')) return { css: 'alerta-verde', bar: 'verde', color: '#66bb6a' };
    return { css: '', bar: '', color: '#00bcd4' };
}

function generarTransaccionFalsa() {
    let tx = {};
    const id = 'T' + getRandomInt(100000, 999999); 
    const monto = getRandomFloat(500, 50000, 2);
    const score = getRandomInt(65, 95);

    tx = {
        id: id,
        comunidad: getRandomElement(comunidadesEmergencia),
        nombreUsuario: getRandomElement(nombresEmergencia) + ' ' + getRandomElement(apellidosEmergencia).charAt(0) + '.', 
        paisOrigen: getRandomElement(paisesEmergencia).substring(0, 3).toUpperCase(), 
        monto: monto,
        score: score,
        patron: getRandomElement(patronesEmergencia),
        estado: 'BLOQUEADA'
    };

    if (tx.score >= 90) tx.estado = 'critical';
    else if (tx.score >= 85) tx.estado = 'high';
    else tx.estado = 'low';

    const statusMap = {
        critical: 'BLOQUEADA',
        high: 'REVISIÓN',
        low: 'BLOQUEADA' 
    };
    tx.estadoDisplay = statusMap[tx.estado];

    return tx;
}



function mitigarFraudeCNP() {
    alert('🛡️ Desplegando Regla de Mitigación CNP. Esto puede tardar unos segundos en propagarse...');
  
    const patronCNP = datosFraude.patrones.find(p => p.nombre.includes('Fraude CNP'));
    if (patronCNP) {
       
        patronCNP.valor = Math.max(5, patronCNP.valor - 10); 
        renderPatronesChart(); 
    }

    const indiceRiesgoEl = document.getElementById('indiceRiesgoValor');
    const resultadoRegionalDiv = document.getElementById('resultadoRegional');
    
    if (indiceRiesgoEl && resultadoRegionalDiv && !resultadoRegionalDiv.classList.contains('oculto')) {
        const indiceActual = parseInt(indiceRiesgoEl.textContent.replace('%', ''));
        const nuevoIndice = Math.max(30, indiceActual - getRandomInt(10, 20)); 
        setTimeout(() => {
         
            const barra = document.getElementById('indiceRiesgoBar');
            if (barra) {
                barra.style.width = `${nuevoIndice}%`;
                barra.style.transition = 'width 1s ease-out';
            }

            indiceRiesgoEl.textContent = `${nuevoIndice}%`;
          
            let nuevaAlerta = '';
            let nuevaClase = '';
            if (nuevoIndice > 70) { nuevaAlerta = '🟠 ALTA'; nuevaClase = 'alerta-rojo'; }
            else if (nuevoIndice > 40) { nuevaAlerta = '🟡 MODERADA'; nuevaClase = 'alerta-amarillo'; }
            else { nuevaAlerta = '🟢 BAJA'; nuevaClase = 'alerta-verde'; }
            
            document.getElementById('nivelAlerta').innerHTML = nuevaAlerta;
            resultadoRegionalDiv.className = 'regional-box ' + nuevaClase;
            
            
            renderTrendChart(nuevoIndice); 
            
            alert(`✅ Regla CNP desplegada y propagada. El Índice de Riesgo regional ha bajado a ${nuevoIndice}%.`);
        }, 1000); 
    } else {
        
        setTimeout(() => {
            alert(`✅ Regla CNP desplegada. La proporción global del patrón Fraude CNP se ha reducido. Vea el impacto en el dashboard principal.`);
        }, 1000);
    }
}


function simularAccion(accion) {
    if (accion === 'Revisión de Logs en Tiempo Real') {
        alert('🔎 Iniciando streaming de logs de transacciones en tiempo real. Esto carga recursos del servidor...');
    } else if (accion === 'Bloqueo de IP de Origen Crítico') {
        alert('🛑 Intentando bloqueo de las IPs más frecuentes de origen de fraude en las últimas 24h. Monitorizando latencia...');
    } else {
        alert(`⚡ Acción: "${accion}" ejecutada. Monitorizando resultados en tiempo real.`);
    }
}

function simularRetrain() {
    const logBody = document.getElementById('log-body');
    if (logBody) {
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>v1.5.0</td>
            <td>${new Date().toLocaleDateString('es-ES')}</td>
            <td class="log-info" id="status-v15" style="color: var(--color-primario-acento);">
                <div style="width: 100%; background: var(--color-separador); border-radius: 4px;">
                    <div id="progress-bar-v15" style="width: 0%; height: 15px; background: var(--color-primario-acento); border-radius: 4px; transition: width 3s ease-out;">Entrenando...</div>
                </div>
            </td>
            <td><i class="fas fa-hourglass-half"></i></td>
        `;
        logBody.insertBefore(newRow, logBody.firstChild);
        
        setTimeout(() => {
            const progressBar = document.getElementById('progress-bar-v15');
            if (progressBar) {
                progressBar.style.width = '100%';
            }
        }, 100); 

    
        setTimeout(() => {
            const statusCell = document.getElementById('status-v15');
            if (statusCell) {
                statusCell.innerHTML = 'Desplegado, OK';
                statusCell.style.color = 'var(--color-alerta-verde)';
            }
            newRow.querySelector('td:nth-child(4)').innerHTML = '50 min';
            
            document.getElementById('last-training-date').textContent = `v1.5.0 (${new Date().toLocaleDateString('es-ES')})`;
            datosFraude.modelo.version = 'v1.5.0';
            
         
            datosFraude.modelo.accuracy = '98.9%';
            datosFraude.modelo.f1score = '0.94';
            alert('✅ Re-entrenamiento completado. Desplegando v1.5.0 y actualizando métricas.');
            cargarModeloDetails();
        }, 3000); 
    }
}

function simularDescarga() {
    alert('💾 Descargando archivo de pesos del Modelo FP-AI v1.4.2... (Simulado)');
}

function simularCambioKPIs(filtro) {
    currentFilter = filtro;
    const data = datosPorFiltro[filtro];
    
    document.querySelectorAll('#time-filter-label').forEach(el => el.textContent = filtro);

    const baseTotal = 2.56;
    const newTotal = (baseTotal * (data.factor / datosPorFiltro['24h'].factor)).toFixed(2);

    datosFraude.global.totalTransacciones = newTotal + ' M';
    datosFraude.global.transaccionesSospechosas = data.transaccionesSospechosas;
    datosFraude.global.volumenPotencial = data.volumenPotencial;

    cargarKpisGlobales(true);
}


function cargarKpisGlobales(animate = false) {
    const kpiElements = [
        { id: 'totalTransacciones', value: datosFraude.global.totalTransacciones },
        { id: 'transaccionesSospechosas', value: datosFraude.global.transaccionesSospechosas },
        { id: 'volumenPotencial', value: datosFraude.global.volumenPotencial },
        { id: 'precisionModelo', value: datosFraude.global.precisionModelo }
    ];

    kpiElements.forEach(kpi => {
        const el = document.getElementById(kpi.id);
        if (el) {
            if (animate) {
                el.style.opacity = 0;
                setTimeout(() => {
                    el.textContent = kpi.value;
                    el.style.opacity = 1;
                }, 300); 
            } else {
                el.textContent = kpi.value;
            }
        }
    });
}

function renderSparklines() {
    const sparklineIDs = ['sparkline-1', 'sparkline-2', 'sparkline-3', 'sparkline-4'];
    sparklineIDs.forEach((id, index) => {
        const data = datosFraude.global.sparklineData[index];
        const container = document.getElementById(id);
        if (!container) return;
        container.innerHTML = '';
        const maxVal = Math.max(...data);
        data.forEach(val => {
            const height = (val / maxVal) * 90 + 10;
            const bar = document.createElement('div');
            bar.style.height = `${height}%`;
            bar.style.width = `${100 / data.length - 2}%`;
            bar.style.backgroundColor = 'var(--color-primario-acento)';
            bar.style.borderRadius = '2px';
            bar.style.marginRight = '2%';
            container.appendChild(bar);
        });
    });
}

function renderPatronesChart() {
   
    const canvas = document.getElementById('patronesChart');
    if (!canvas) return;

    if (patronesChartInstance) {
        patronesChartInstance.destroy();
    }

    const labels = datosFraude.patrones.map(p => p.nombre);
    const dataValues = datosFraude.patrones.map(p => p.valor);
    
    const backgroundColors = [
        '#f44336', 
        '#ff9800', 
        '#4caf50', 
        '#9c27b0', 
        '#00bcd4'  
    ];

    const ctx = canvas.getContext('2d');
    
    patronesChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Porcentaje de Detección',
                data: dataValues,
                backgroundColor: backgroundColors,
                borderColor: backgroundColors,
                borderWidth: 1,
                borderRadius: 5, 
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false, 
            indexAxis: 'y', 
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Porcentaje (%)',
                        color: 'var(--color-texto-secundario)'
                    },
                    ticks: {
                        color: 'var(--color-texto-secundario)'
                    },
                    grid: {
                        color: 'var(--color-separador)'
                    }
                },
                y: {
                    ticks: {
                        color: 'var(--color-texto-secundario)'
                    },
                    grid: {
                        display: false 
                    }
                }
            },
            plugins: {
                legend: {
                    display: false 
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.x !== null) {
                                label += context.parsed.x + '%';
                            }
                            return label;
                        }
                    }
                }
            }
        }
    });
}


function renderTrendChart(riskScore = 55) {
   
    const canvas = document.getElementById('trendChart');
    if (!canvas) return;

    if (trendChartInstance) {
        trendChartInstance.destroy();
    }
    
    const labels = Array.from({ length: 10 }, (_, i) => `Día -${9 - i}`);
    const dataValues = [];
    for (let i = 0; i < 10; i++) {
        let value = getRandomInt(Math.max(10, riskScore - 15), Math.min(95, riskScore + 15));
        dataValues.push(value);
    }
    
    const { color } = obtenerClaseAlerta(riskScore > 75 ? '🔴 CRÍTICA' : (riskScore > 50 ? '🟡 MODERADA' : '🟢 BAJA'));
    
    const ctx = canvas.getContext('2d');

    trendChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Índice de Riesgo',
                data: dataValues,
                borderColor: color,
                backgroundColor: color + '33', 
                fill: true,
                tension: 0.3, 
                pointRadius: 4,
                pointBackgroundColor: color
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    ticks: { color: 'var(--color-texto-secundario)' },
                    grid: { display: false }
                },
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Riesgo (%)',
                        color: 'var(--color-texto-secundario)'
                    },
                    ticks: { color: 'var(--color-texto-secundario)' },
                    grid: { color: 'var(--color-separador)' }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}


function renderTransaccionesTable() {
    const tbody = document.getElementById('transaccionesBody');
    const tableContainer = document.getElementById('transacciones-widget');
    if (!tbody || !tableContainer) return;
    
    tableContainer.classList.add('loading-effect');
    tbody.innerHTML = '';

    setTimeout(() => {
        let transaccionesGeneradas = Array.from({ length: getRandomInt(8, 10) }, generarTransaccionFalsa)
                                                 .filter(tx => tx.score >= 85); 

        if (transaccionesGeneradas.length === 0) {
            let txForzada = generarTransaccionFalsa();
            txForzada.score = 99;
            txForzada.patron = 'CRÍTICO - FORZADO';
            txForzada.estadoDisplay = 'BLOQUEADA';
            txForzada.comunidad = 'Madrid';
            transaccionesGeneradas.push(txForzada);
        }

        transaccionesGeneradas.forEach(tx => {
            const row = document.createElement('tr');
            row.classList.add('transaction-row');
            
            const statusClass = tx.score >= 90 ? 'status-critical' : 'status-high';
            
            const montoFormateado = (tx.monto && !isNaN(tx.monto)) ? 
                parseFloat(tx.monto).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 
                '0.00';
            
            row.innerHTML = `
                <td>${tx.id}</td>
                <td>${tx.nombreUsuario} (${tx.paisOrigen})</td>
                <td>${tx.comunidad}</td>
                <td>${montoFormateado} €</td>
                <td><strong style="color: ${tx.score > 90 ? 'var(--color-alerta-rojo)' : 'var(--color-alerta-naranja)'}">${tx.score}</strong></td>
                <td>${tx.patron}</td>
                <td><span class="status-badge ${statusClass}">${tx.estadoDisplay}</span></td>
            `;
            
            const detailRow = document.createElement('tr');
            detailRow.classList.add('transaction-detail-row', 'oculto');
            detailRow.id = `detail-${tx.id}`;
            detailRow.innerHTML = `<td colspan="7" class="detail-content"></td>`;
            
            row.addEventListener('click', () => toggleTransactionDetail(tx.id, detailRow, row));
            
            tbody.appendChild(row);
            tbody.appendChild(detailRow);
        });
        tableContainer.classList.remove('loading-effect');
    }, 400);
}

function toggleTransactionDetail(txId, detailRow, mainRow) {
    const isVisible = !detailRow.classList.contains('oculto');
    
    document.querySelectorAll('.transaction-detail-row').forEach(row => {
        if (row.id !== `detail-${txId}`) {
            row.classList.add('oculto');
        }
    });
    document.querySelectorAll('.transaction-row').forEach(row => row.classList.remove('active-row'));
    
    if (!isVisible) {
        const content = document.querySelector(`#detail-${txId} .detail-content`);
        content.innerHTML = 'Cargando detalles...';
        mainRow.classList.add('active-row');
        
        setTimeout(() => {
            const ip = `192.168.${getRandomInt(0, 255)}.${getRandomInt(1, 254)}`;
            const motivo = getRandomElement(['Uso de VPN detectado', 'Geo-localización atípica', 'Dispositivo no reconocido', 'Velocidad de compra excesiva']);
            const dispositivo = getRandomElement(['iPhone 14', 'Android S23', 'Windows Desktop']);

            content.innerHTML = `
                <div class="detail-grid">
                    <div><strong>IP:</strong> ${ip}</div>
                    <div><strong>Dispositivo:</strong> ${dispositivo}</div>
                    <div><strong>Motivo Bloqueo:</strong> <span class="action-review">${motivo}</span></div>
                    <div><strong>Geo-Riesgo:</strong> Alto (Lat: ${getRandomFloat(30, 45, 4)}, Lon: ${getRandomFloat(-10, 5, 4)})</div>
                    <div><strong>Regla Activada:</strong> R45-VELOCITY-CHECK</div>
                </div>
            `;
            detailRow.classList.remove('oculto');
        }, 300); 
    } else {
        detailRow.classList.add('oculto');
        mainRow.classList.remove('active-row');
    }
}

function cargarUmbralPoliticas() {
    const umbralDisplay = document.getElementById('currentThreshold');
    const umbralInput = document.getElementById('new-threshold');
    
    if (umbralDisplay && umbralInput) {
        const umbral = datosFraude.politicas.umbralBloqueo;
        umbralDisplay.textContent = umbral;
    
        if (umbralInput.value === '' || parseInt(umbralInput.value) === umbral) {
             umbralInput.value = umbral;
        }

        let color = 'var(--color-alerta-rojo)';
        if (umbral >= 90) {
            color = 'var(--color-alerta-verde)';
        } else if (umbral >= 80) {
            color = 'var(--color-alerta-naranja)';
        } else {
            color = 'var(--color-alerta-rojo)';
        }
        umbralDisplay.style.color = color;
    }
}

function handleThresholdSubmit(event) {
    event.preventDefault(); 
    
    const input = document.getElementById('new-threshold');
    const newUmbral = parseInt(input.value);

    if (isNaN(newUmbral) || newUmbral < 0 || newUmbral > 100) {
        alert('❌ Error: El umbral debe ser un número entre 0 y 100.');
        return;
    }

    datosFraude.politicas.umbralBloqueo = newUmbral;
    cargarUmbralPoliticas();

    alert(`✅ Umbral de Bloqueo actualizado a ${newUmbral} puntos. Los cambios se aplicarán en el próximo ciclo (5 min).`);
}

function renderConfusionMatrix() {
    const cm = datosFraude.modelo.confusionMatrix;
    const container = document.getElementById('confusionMatrixContainer');
    if (!container) return;
    
    container.innerHTML = `
        <div class="matrix-grid">
            <div class="cm-header top-header" style="grid-column: 2 / span 2; padding: 5px;">PREDICCIÓN</div>
            <div class="cm-header side-header" style="grid-row: 2 / span 2; padding: 5px;">REAL</div>
            
            <div class="cm-header top-header" style="grid-column: 2;">POS. (Fraude)</div>
            <div class="cm-header top-header" style="grid-column: 3;">NEG. (Normal)</div>
            
            <div class="cm-header side-header" style="grid-row: 2; transform: none; writing-mode: horizontal-tb; text-align: right; padding-right: 15px;">POS. (Fraude)</div>
            <div class="cm-cell high">TP: ${cm.TP}</div>
            <div class="cm-cell low">FN: ${cm.FN}</div>
            
            <div class="cm-header side-header" style="grid-row: 3; transform: none; writing-mode: horizontal-tb; text-align: right; padding-right: 15px;">NEG. (Normal)</div>
            <div class="cm-cell error">FP: ${cm.FP}</div>
            <div class="cm-cell success">TN: ${cm.TN}</div>
        </div>
        <p class="cm-note"><strong>TP:</strong> True Positive (Sensibilidad), <strong>FN:</strong> False Negative (Fraude Perdido). El modelo es 98.5% preciso al detectar fraude.</p>
    `;
}

function cargarModeloDetails() {
    const modelo = datosFraude.modelo;
    
    document.getElementById('metric-accuracy').textContent = modelo.accuracy;
    document.getElementById('metric-f1').textContent = modelo.f1score;
    document.getElementById('metric-rocauc').textContent = modelo.rocauc;
    document.getElementById('metric-latency').textContent = modelo.latency;

    document.getElementById('last-training-date').textContent = `${modelo.fechaEntrenamiento} (${modelo.version})`;
    const statusSpan = document.getElementById('model-status');
    statusSpan.textContent = modelo.status;
    statusSpan.className = `status-badge ${modelo.status === 'ESTABLE' ? 'status-low' : 'status-critical'}`;

    const logBody = document.getElementById('log-body');
    if (logBody) {
        logBody.innerHTML = '';
        modelo.log.forEach(entry => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${entry.version}</td>
                <td>${entry.fecha}</td>
                <td class="log-success">${entry.resultado}</td>
                <td>${entry.duracion}</td>
            `;
            logBody.appendChild(row);
        });
    }
    renderConfusionMatrix(); 
}

function cargarDatosRegionales(comunidadKey, provinciaKey, isSimulated = false) {
    const resultadoRegionalDiv = document.getElementById('resultadoRegional');
    
    let datosProvincia;
    let indiceRiesgo;
    const provinciaNombreDisplay = provinciaKey.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

    if (isSimulated) {
        indiceRiesgo = getRandomInt(40, 99); 
        datosProvincia = {
            alerta: indiceRiesgo > 85 ? '🔴 CRÍTICA' : (indiceRiesgo > 65 ? '🟠 ALTA' : (indiceRiesgo > 45 ? '🟡 MODERADA' : '🟢 BAJA')),
            volumen: getRandomFloat(0.1, 5.0, 1) + ' M €',
            patron: getRandomElement(['Phishing', 'BEC (Correo Empresarial)', 'Fraude CNP', 'Inversión', 'Apertura de Cuentas']),
            indiceRiesgo: indiceRiesgo
        };
    } else {
        datosProvincia = mapaRiesgo[comunidadKey]?.provincias[provinciaKey];
        if (!datosProvincia) return;
        indiceRiesgo = datosProvincia.indiceRiesgo;
    }

    const { css, bar } = obtenerClaseAlerta(datosProvincia.alerta);
    const nombreComunidad = mapaRiesgo[comunidadKey].nombre;
    
    document.getElementById('nombreComunidad').textContent = nombreComunidad;
    document.getElementById('nombreProvincia').textContent = provinciaNombreDisplay;
    document.getElementById('nivelAlerta').innerHTML = datosProvincia.alerta;
    document.getElementById('volumenRiesgo').textContent = datosProvincia.volumen;
    document.getElementById('patronFraude').textContent = datosProvincia.patron;
    document.getElementById('indiceRiesgoValor').textContent = `${indiceRiesgo}%`;

    resultadoRegionalDiv.className = 'regional-box ' + css;
    const barra = document.getElementById('indiceRiesgoBar');
    barra.classList.remove('rojo', 'amarillo', 'verde'); 
    barra.classList.add(bar);
    barra.style.width = `${indiceRiesgo}%`;

    resultadoRegionalDiv.classList.remove('oculto');
    renderTrendChart(indiceRiesgo);
}


function inicializarSelectores() {
    const selectorComunidad = document.getElementById('selectorComunidad');
    const selectorProvincia = document.getElementById('selectorProvincia');


    selectorComunidad.removeEventListener('change', handleComunidadChange);
    selectorProvincia.removeEventListener('change', actualizarAnalisisRegional);
    selectorComunidad.addEventListener('change', handleComunidadChange);
    selectorProvincia.addEventListener('change', actualizarAnalisisRegional);
    
    selectorComunidad.innerHTML = '<option value="" disabled selected>Selecciona una Comunidad Autónoma</option>';
    Object.keys(mapaRiesgo).sort((a, b) => mapaRiesgo[a].nombre.localeCompare(mapaRiesgo[b].nombre)).forEach(key => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = mapaRiesgo[key].nombre;
        selectorComunidad.appendChild(option);
    });

    selectorProvincia.innerHTML = '<option value="" disabled selected>Selecciona una Provincia</option>';
    selectorProvincia.disabled = true;
    
    document.getElementById('resultadoRegional').classList.add('oculto');
    selectorComunidad.classList.remove('selected-guapo');
    selectorProvincia.classList.remove('selected-guapo');
}

function handleComunidadChange(event) {
    const comunidadSeleccionada = event.target.value;
    const selectorProvincia = document.getElementById('selectorProvincia');

    event.target.classList.add('selected-guapo');
    event.target.style.borderColor = 'var(--color-primario-acento)';
    event.target.style.boxShadow = '0 0 5px rgba(0, 188, 212, 0.5)';

    selectorProvincia.innerHTML = '<option value="" disabled selected>Selecciona una Provincia</option>';
    selectorProvincia.disabled = false;
    selectorProvincia.classList.remove('selected-guapo');
    selectorProvincia.style.borderColor = '';
    selectorProvincia.style.boxShadow = '';

    const provincias = mapaRiesgo[comunidadSeleccionada].provincias;
    Object.keys(provincias).forEach(key => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = key.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        selectorProvincia.appendChild(option);
    });

    document.getElementById('resultadoRegional').classList.add('oculto');
}

function actualizarAnalisisRegional(event) {
    const selectorComunidad = document.getElementById('selectorComunidad');
    const comunidadKey = selectorComunidad.value;
    const provinciaKey = event.target.value;

    event.target.classList.add('selected-guapo');
    event.target.style.borderColor = 'var(--color-primario-acento)';
    event.target.style.boxShadow = '0 0 5px rgba(0, 188, 212, 0.5)';
    
    cargarDatosRegionales(comunidadKey, provinciaKey);
}