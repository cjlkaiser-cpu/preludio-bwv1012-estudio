// Datos de las secciones del Preludio BWV 1012
const SECCIONES = [
    {
        numero: 1,
        titulo: "Tema principal",
        compases: "cc. 1-11",
        imagen: "images/01_tema_principal.png",
        texto: "Apertura jubilosa en Re Mayor que establece inmediatamente el carácter triunfante y festivo característico de esta tonalidad en el Barroco. El motivo rítmico en 12/8 se presenta con 'bouncy excitement' - un entusiasmo saltarín que define todo el movimiento. La escritura aprovecha el registro amplio del violoncello piccolo de 5 cuerdas para el que fue compuesto originalmente.",
        seccion: "exposicion"
    },
    {
        numero: 2,
        titulo: "Primera extensión",
        compases: "cc. 12-22",
        imagen: "images/02_primera_extension.png",
        texto: "Desarrollo y elaboración del tema inicial. La música se expande hacia nuevas regiones armónicas mientras mantiene el impulso rítmico característico. Esta sección prepara la transición hacia el espectacular bariolaje que viene a continuación, construyendo expectativa a través de secuencias melódicas ascendentes.",
        seccion: "exposicion"
    },
    {
        numero: 3,
        titulo: "Bariolaje I",
        compases: "cc. 23-28",
        imagen: "images/03_bariolaje_1.png",
        texto: "Comienza el pasaje de bariolaje más característico de todo el Preludio. Bach emplea un efecto espectacular de cruce de cuerdas invertido ('upside-down string crossings') aprovechando la quinta cuerda al aire (Mi). En un cello de 4 cuerdas, este pasaje es 'excruciatingly difficult' - extremadamente difícil - y requiere contorsiones problemáticas de la mano izquierda.",
        seccion: "bariolaje"
    },
    {
        numero: 4,
        titulo: "Bariolaje II",
        compases: "cc. 29-33",
        imagen: "images/04_bariolaje_2.png",
        texto: "Continuación y resolución del efecto de bariolaje. El cruce de cuerdas continúa con la misma intensidad, creando una textura brillante y centelleante. La tensión acumulada durante estos compases finalmente se libera al concluir la sección, preparando el terreno para el desarrollo que sigue.",
        seccion: "bariolaje"
    },
    {
        numero: 5,
        titulo: "Episodio modulante",
        compases: "cc. 34-44",
        imagen: "images/05_episodio_modulante.png",
        texto: "Exploración armónica que lleva la música hacia la dominante (La Mayor). Bach utiliza secuencias y progresiones características para crear movimiento armónico mientras mantiene el flujo de semicorcheas. Esta sección funciona como un puente entre el bariolaje y los pasajes virtuosísticos que vendrán.",
        seccion: "desarrollo"
    },
    {
        numero: 6,
        titulo: "Desarrollo escalístico",
        compases: "cc. 45-53",
        imagen: "images/06_desarrollo_escalistico.png",
        texto: "Pasajes de escalas que preparan la sección de cadenza. La escritura se vuelve más lineal, con carreras de notas que exploran diferentes registros del instrumento. Estos pasajes 'tipo toccata' demuestran la influencia del estilo italiano en Bach y preparan el incremento de virtuosismo que viene.",
        seccion: "desarrollo"
    },
    {
        numero: 7,
        titulo: "Cadenza I",
        compases: "cc. 54-63",
        imagen: "images/07_cadenza_1.png",
        texto: "Primera sección de cadenza con arpegios virtuosísticos sobre un pedal de dominante (La). Esta nota pedal crea una tensión sostenida que Bach 'amplifica hasta un grado casi insoportable'. Los arpegios exploran el registro del instrumento mientras la armonía se mantiene suspendida, esperando la resolución.",
        seccion: "cadenza"
    },
    {
        numero: 8,
        titulo: "Transición al clímax",
        compases: "cc. 64-69",
        imagen: "images/08_transicion_climax.png",
        texto: "Ascenso dramático hacia el registro más agudo. La música construye tensión progresivamente, llevando al intérprete hacia posiciones cada vez más altas en el instrumento. Esta transición prepara el momento culminante del Preludio - el punto más alto de todas las seis Suites para cello.",
        seccion: "cadenza"
    },
    {
        numero: 9,
        titulo: "Clímax",
        compases: "cc. 70-77",
        imagen: "images/09_climax.png",
        texto: "El punto de máxima intensidad del Preludio. En el compás 74 se alcanza un Sol5 - casi dos octavas sobre la cuerda La al aire - la nota más alta que Bach jamás escribió para el cello, una cuarta más alta que cualquier otra de las Suites. Incluso en un cello de 5 cuerdas, este pasaje es 'más alto y virtuosístico que cualquier cosa vista en las otras Suites'.",
        seccion: "cadenza"
    },
    {
        numero: 10,
        titulo: "Descenso secuencial",
        compases: "cc. 78-88",
        imagen: "images/10_descenso_secuencial.png",
        texto: "Relajación gradual de la tensión acumulada. Después del clímax extremo, la música desciende a través de secuencias melódicas, liberando progresivamente la intensidad. Los pasajes de semicorcheas 'fleeting' (fugaces) crean un efecto de cascada descendente.",
        seccion: "resolucion"
    },
    {
        numero: 11,
        titulo: "Acordes",
        compases: "cc. 89-96",
        imagen: "images/11_acordes.png",
        texto: "La única sección de escritura acórdica en todo el movimiento. Después de la constante figuración de semicorcheas, estos acordes crean un contraste dramático y sorprendente. Bach reserva este recurso para cerca del final, maximizando su impacto antes de la conclusión.",
        seccion: "resolucion"
    },
    {
        numero: 12,
        titulo: "Coda",
        compases: "cc. 97-104",
        imagen: "images/12_coda.png",
        texto: "Conclusión grandiosa en Re Mayor. Los arpegios finales llevan el Preludio a su cierre con magnificencia, reafirmando la tonalidad y el carácter triunfante del inicio. El movimiento 'termina de manera grandiosa', completando el arco dramático más extenso y ambicioso de todas las Suites para cello.",
        seccion: "resolucion"
    }
];
