const recommendations = [
    {
        id: 1,
        title: { es: "Uso de la cama", eu: "Ohearen erabilera" },
        desc: {
            es: "Utilizar la cama <strong>solo para dormir</strong>. Acostúmbrese a ver la televisión, comer, leer o utilizar el móvil <strong>en otra habitación</strong>.",
            eu: "Erabili ohea <strong>lo egiteko bakarrik</strong>. Ez erabili telebista ikusteko, jateko, irakurtzeko edo mugikorra erabiltzeko. Horrelako jardueretarako, ohitu <strong>etxeko beste gela bat</strong> erabiltzera."
        }
    },
    {
        id: 2,
        title: { es: "Dispositivos electrónicos", eu: "Gailu elektronikoak" },
        desc: {
            es: "Evite el uso de <strong>dispositivos electrónicos</strong> mínimo <strong>2 horas antes</strong> de acostarse.",
            eu: "Saihestu <strong>gailu elektronikoak</strong> erabiltzea oheratu baino gutxienez <strong>bi ordu lehenagotik</strong>."
        }
    },
    {
        id: 3,
        title: { es: "Ejercicio físico", eu: "Ariketa fisikoa" },
        desc: {
            es: "Se recomienda practicar <strong>ejercicio físico</strong> de manera regular, pero evite realizarlo <strong>2 horas antes</strong> de acostarse, ya que puede ser estimulante para el cuerpo.",
            eu: "<strong>Ariketa fisikoa</strong> erregulartasunez egitea gomendatzen da. Hala ere, saihestu oheratu baino <strong>bi ordu lehenago</strong> egitea, gorputza aktibatu eta suspertu baitezake."
        }
    },
    {
        id: 4,
        title: { es: "Cenas y estimulantes", eu: "Afaria eta estimulatzaileak" },
        desc: {
            es: "Cene como mínimo <strong>2 horas antes</strong> de acostarse. Evite <strong>cenas copiosas</strong> y alimentos <strong>estimulantes</strong> antes de dormir (té, cafeína, tabaco, bebidas energéticas, alcohol).",
            eu: "Afaldu oheratu baino gutxienez <strong>bi ordu lehenago</strong>. Lo egin aurretik, saihestu <strong>afari oparoak</strong> eta <strong>substantzia estimulatzaileak</strong>, hala nola kafea, tea, edari energetikoak, tabakoa eta alkohola."
        }
    },
    {
        id: 5,
        title: { es: "Rutina relajante", eu: "Erlaxatzeko errutina" },
        desc: {
            es: "Cree una <strong>rutina relajante</strong> previa a acostarse como una lectura tranquila, baño caliente o ejercicios de relajación.",
            eu: "Sortu oheratu aurreko <strong>erlaxazio-errutina</strong> bat; adibidez, irakurketa lasaia egin, bainu bero bat hartu edo erlaxazio-ariketak praktikatu."
        }
    },
    {
        id: 6,
        title: { es: "Horario constante", eu: "Ordutegi erregularra" },
        desc: {
            es: "Intente mantener un <strong>horario constante</strong> acostándose y despertándose a la misma hora. Es importante <strong>dormir un mínimo de 8 horas</strong>. Cuando se despierte por la mañana, <strong>levántese</strong>; es importante no permanecer despierto en la cama.",
            eu: "Saiatu egunero <strong>ordutegi berari</strong> eusten, ordu berean oheratuz eta esnatuz. Gomendagarria da <strong>gutxienez 8 ordu lo egitea</strong>. Goizean esnatzean, <strong>jaiki berehala</strong>, eta ez geratu ohean esna."
        }
    },
    {
        id: 7,
        title: { es: "Entorno cómodo", eu: "Giro egokia" },
        desc: {
            es: "Haga de la habitación un sitio <strong>cómodo y placentero</strong> que le invite a descansar.",
            eu: "Zaindu logelako giroa, <strong>atsegina, isila eta erosoa</strong> izan dadin, atseden hartzea erraztuko duena."
        }
    },
    {
        id: 8,
        title: { es: "Gestión de desvelos", eu: "Gaueko esnatzeak" },
        desc: {
            es: "Si se desvela por la noche <strong>no mire la hora</strong>. Tampoco se quede en la cama: <strong>levántese y realice una actividad tranquila</strong> (como leer) en otra habitación. Intente evitar comer o beber bebidas estimulantes, ya que podría crear una rutina nocturna.",
            eu: "Gauean esnatzen bazara, <strong>ez begiratu ordulariari</strong>. Esna 20-30 minutu baino gehiago ematen badituzu, <strong>jaiki eta egin jarduera lasairen bat</strong> (adibidez, irakurri) etxeko beste gela batean. Saihestu jatea edo edari estimulatzaileak hartzea, ohitura bihur ez dadin."
        }
    },
    {
        id: 9,
        title: { es: "Siestas breves", eu: "Siesta" },
        desc: {
            es: "Si se echa siesta, es importante que <strong>no dure más de media hora</strong>.",
            eu: "Siesta eginez gero, <strong>ez dadila 30 minututik gorakoa izan</strong>."
        }
    }
];

// Idioma por defecto en euskera
let currentLang = 'eu';

const gridContainer = document.getElementById('recommendations-grid');
const mainTitle = document.getElementById('main-title');
const btnEs = document.getElementById('btn-es');
const btnEu = document.getElementById('btn-eu');

function renderCards() {
    // Sincronizar el atributo lang del documento HTML
    document.documentElement.lang = currentLang;

    gridContainer.innerHTML = '';

    recommendations.forEach(item => {
        const card = document.createElement('div');
        
        card.className = "relative bg-slate-800 border border-slate-700/60 p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-sky-500/10 hover:border-sky-500/40 transition-all duration-300 flex flex-col justify-between";
        
        const formattedId = item.id < 10 ? `0${item.id}` : item.id;

        card.innerHTML = `
            <div>
                <span class="absolute top-4 right-5 text-4xl font-extrabold text-sky-500 select-none">${formattedId}</span>
                <h2 class="text-xl font-semibold text-slate-100 mb-3 pr-8">${item.title[currentLang]}</h2>
                <p class="text-slate-300 text-base leading-relaxed [&>strong]:text-emerald-300 [&>strong]:font-bold">
                   ${item.desc[currentLang]}
                </p>
            </div>
        `;
        
        gridContainer.appendChild(card);
    });

    // Actualizar títulos e iluminación de botones
    if (currentLang === 'es') {
        mainTitle.textContent = "Recomendaciones para un buen descanso";
        document.title = "Recomendaciones para un buen descanso";
        
        // Estilo activo para ESP, inactivo para EUS
        btnEs.className = "px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 bg-sky-500 text-slate-950 shadow-md";
        btnEu.className = "px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 text-slate-400 hover:text-slate-200";
    } else {
        mainTitle.textContent = "Loaren higienerako gomendioak";
        document.title = "Loaren higienerako gomendioak";

        // Estilo activo para EUS, inactivo para ESP
        btnEs.className = "px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 text-slate-400 hover:text-slate-200";
        btnEu.className = "px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 bg-sky-500 text-slate-950 shadow-md";
    }
}

// Eventos al hacer clic en cada idioma
btnEs.addEventListener('click', () => {
    if (currentLang !== 'es') {
        currentLang = 'es';
        renderCards();
    }
});

btnEu.addEventListener('click', () => {
    if (currentLang !== 'eu') {
        currentLang = 'eu';
        renderCards();
    }
});

// Render inicial
renderCards();