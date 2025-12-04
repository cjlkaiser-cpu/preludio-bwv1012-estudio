// Datos de las secciones del Preludio BWV 1012
// Análisis estructural e interpretativo

const SECCIONES = [
    {
        numero: 1,
        titulo: "Tema principal",
        compases: "cc. 1-11",
        imagen: "images/01_tema_principal.png",
        texto: `<strong>Análisis armónico:</strong> Los primeros 11 compases establecen el universo sonoro del preludio. Bach presenta el tema en Re Mayor con absoluta claridad: cc. 1-4 afirman la tónica con arpegios ascendentes, cc. 5-7 inflexionan hacia la dominante (La Mayor), y cc. 8-11 vuelven a Re Mayor con mayor densidad.

<strong>Características:</strong> Arpegios que delimitan claramente los acordes (Re Mayor, La Mayor, sol menor). Movimiento ascendente que crea impulso. El bajo se mueve por cuartas y quintas.

<strong>Desafíos técnicos:</strong> Establecer el tempo adecuado desde el primer compás. Cambios de posición (1ª a 4ª). Claridad en los arpegios. Control del arco con distribución uniforme.

<strong>Sugerencias:</strong> Practica sin vibrato para asegurar afinación. Estudia los arpegios como acordes bloqueados. Graba desde el principio. El compás 11 es punto de llegada: pequeño diminuendo antes de continuar.`,
        seccion: "exposicion"
    },
    {
        numero: 2,
        titulo: "Primera extensión",
        compases: "cc. 12-22",
        imagen: "images/02_primera_extension.png",
        texto: `<strong>Análisis armónico:</strong> Expande el material del tema principal, modulando hacia la dominante (La Mayor). Cc. 12-15: transición modulante Re→La. Cc. 16-19: establecimiento de La Mayor. Cc. 20-22: confirmación con arpegios en registro alto.

<strong>Características:</strong> Los arpegios se amplían en extensión. Introducción de cromatismos (sol# como sensible de La). El registro sube a 5ª y 6ª posición. Secuencias melódicas transportadas.

<strong>Desafíos técnicos:</strong> Afinación en posiciones altas (5ª y 6ª). Saltos más amplios. Extensiones con dedos 1 y 4 en cc. 20-22.

<strong>Sugerencias:</strong> Trabaja la afinación por secciones cortas. Practica los saltos exageradamente lentos. Marca las posiciones en tu partitura. El c. 22 es punto de llegada importante: pequeño ritardando. Esta sección debe sentirse como expansión, no repetición.`,
        seccion: "exposicion"
    },
    {
        numero: 3,
        titulo: "Bariolaje I",
        compases: "cc. 23-28",
        imagen: "images/03_bariolaje_1.png",
        texto: `<strong>Qué es el bariolaje:</strong> Técnica donde una o más cuerdas al aire suenan continuamente mientras la melodía se desarrolla en otras cuerdas, creando efecto de bordón o pedal.

<strong>Análisis armónico:</strong> Cc. 23-24: pedal de Re (cuerda al aire) sobre Re Mayor. Cc. 25-26: el pedal continúa mientras la armonía se oscurece (si menor, Sol Mayor). Cc. 27-28: transición al siguiente segmento.

<strong>Características:</strong> Efecto de campanas o carillón. Contraste con la claridad de la exposición. Acordes implícitos de cuatro notas. Ritmo más quebrado.

<strong>Desafíos técnicos:</strong> Balance sonoro (cuerda al aire suena más fuerte). Coordinación entre notas pisadas y cuerda al aire. Cruces de cuerda precisos. Mantener el pulso rítmico.

<strong>Sugerencias:</strong> Practica primero solo la línea melódica sin cuerda al aire. Añade el pedal gradualmente. La cuerda al aire necesita menos presión de arco. El carácter cambia: de brillante a misterioso. Imagina campanas distantes.`,
        seccion: "bariolaje"
    },
    {
        numero: 4,
        titulo: "Bariolaje II",
        compases: "cc. 29-33",
        imagen: "images/04_bariolaje_2.png",
        texto: `<strong>Análisis armónico:</strong> Continuación del bariolaje con mayor actividad. Cc. 29-30: pedal de La (cuerda al aire). Cc. 31-33: regreso progresivo hacia Re Mayor, preparando el desarrollo. Final en dominante (La Mayor) creando expectativa.

<strong>Características:</strong> Mayor densidad que Bariolaje I: más notas por compás. Cambio de pedal de Re a La. Secuencias melódicas. Ascenso del registro preparando el desarrollo.

<strong>Desafíos técnicos:</strong> Mayor velocidad en los dedos. Balance con cuerda La al aire. Transición al desarrollo (c. 33-34): cambio de carácter súbito. Precisión rítmica en grupos de semicorcheas.

<strong>Sugerencias:</strong> Practica con ritmos punteados. Trabaja el c. 33 aisladamente (transición crucial). No aceleres: resiste la tentación. Controla la tensión en el brazo derecho. Practica cc. 23-33 completos como unidad.

<strong>Conexión:</strong> El Bariolaje completo es un interludio entre la claridad de la exposición y la aventura armónica del desarrollo.`,
        seccion: "bariolaje"
    },
    {
        numero: 5,
        titulo: "Episodio modulante",
        compases: "cc. 34-44",
        imagen: "images/05_episodio_modulante.png",
        texto: `<strong>Análisis armónico:</strong> El desarrollo comienza con modulaciones por varias tonalidades. Cc. 34-36: Sol Mayor (subdominante). Cc. 37-39: mi menor (relativo de Sol). Cc. 40-42: regreso hacia La Mayor (dominante). Cc. 43-44: confirmación de La Mayor con tensión.

<strong>Características:</strong> Secuencias modulantes: material transportado. Arpegios más amplios que en la exposición. El bajo se mueve cromáticamente. Mayor densidad armónica: acordes de 7ª, 9ª implícita.

<strong>Desafíos técnicos:</strong> Cambios de posición constantes (2ª a 7ª). Afinación en cromatismos. Saltos amplios (hasta octava completa). Resistencia física.

<strong>Sugerencias:</strong> Divide en mini-secciones de 2 compases. Identifica los patrones que se repiten transportados. Trabaja la memoria muscular de los saltos. Practica con drone (nota pedal Re) para sentir las modulaciones. El carácter es exploratorio e inquieto.`,
        seccion: "desarrollo"
    },
    {
        numero: 6,
        titulo: "Desarrollo escalístico",
        compases: "cc. 45-53",
        imagen: "images/06_desarrollo_escalistico.png",
        texto: `<strong>Análisis armónico:</strong> Intensifica la tensión preparando la cadenza. Cc. 45-47: fa# menor (relativo de La Mayor). Cc. 48-50: si menor (muy alejado de Re Mayor). Cc. 51-53: secuencia de dominantes Si7→Mi7→La7 (dominante de Re).

<strong>Características:</strong> Escalas y arpegios alternados. Líneas cromáticas descendentes en el bajo. Punto más alejado tonalmente de toda la pieza. Clímax de tensión antes de la cadenza.

<strong>Desafíos técnicos:</strong> Escalas rápidas con igualdad de dedos. Cambios frecuentes de dirección de arco. Afinación en tonalidades con muchas alteraciones. Resistencia máxima: 9 compases de actividad intensa. Control de la tensión corporal.

<strong>Sugerencias:</strong> Practica cada escala como ejercicio aislado con metrónomo. Variaciones de arco (legato, détaché, spiccato). Subdivide el pulso. Descansa cada 5 minutos. Crescendo hacia c. 53. El desarrollo crea la "pregunta" que la cadenza responderá.`,
        seccion: "desarrollo"
    },
    {
        numero: 7,
        titulo: "Cadenza I",
        compases: "cc. 54-63",
        imagen: "images/07_cadenza_1.png",
        texto: `<strong>Análisis armónico:</strong> Gran expansión de la dominante (La Mayor) antes de resolver. Cc. 54-60: pedal de La en el bajo. Cc. 61-63: preparación de la resolución. Todo gravita hacia Re pero sin llegar: suspensión armónica.

<strong>Características:</strong> Figuras virtuosísticas: escalas rápidas, arpegios amplios, saltos. Ritmo irregular: grupos de 3, 4, 5 notas. Escritura cuasi-improvisatoria. Acordes implícitos complejos.

<strong>Desafíos técnicos:</strong> Velocidad en pasajes escalísticos. Saltos de octava o más. Coordinación de arco en cambios rápidos. Memoria (difícil por la irregularidad). Concentración máxima.

<strong>Sugerencias:</strong> Estudia la cadenza como pieza aparte. Divide en frases, encuentra puntos de respiración. Practica con diferentes agrupaciones rítmicas. Visualiza antes de tocar. No memorices mecánicamente: entiende la lógica armónica.

<strong>Interpretación:</strong> Debe sonar improvisada. Libertad agógica permitida: rubatos, accelerandos, ritardandos. Piensa en un soliloquio: hablas directamente al público.`,
        seccion: "cadenza"
    },
    {
        numero: 8,
        titulo: "Transición al clímax",
        compases: "cc. 64-69",
        imagen: "images/08_transicion_climax.png",
        texto: `<strong>Análisis armónico:</strong> ¡Finalmente Re Mayor! Resolución esperada. C. 64: llegada a la tónica. Cc. 65-67: secuencia ascendente sobre la tónica. Cc. 68-69: llegada al registro más alto, preparando el clímax.

<strong>Características:</strong> Movimiento ascendente continuo. Arpegios que cubren tres octavas. Mayor densidad de acordes (4 notas implícitas). Impulso hacia arriba: energía cinética.

<strong>Desafíos técnicos:</strong> Registro agudísimo (7ª y 8ª posición). Afinación en posiciones extremas. Saltos amplios (1ª a 8ª posición). Claridad en tempo rápido. Control de la excitación: fácil acelerar.

<strong>Sugerencias:</strong> Trabaja por frases de 2 compases. Practica saltos exageradamente lentos. Usa referencias auditivas: canta las notas antes. Metrónomo implacable (tiende a acelerarse). Conecta cc. 54-69 para la narrativa completa.

<strong>Interpretación:</strong> La resolución a Re Mayor debe sentirse triunfal. Crescendo sostenido hacia el clímax. No aceleres: deja que la altura del registro cree la excitación.`,
        seccion: "cadenza"
    },
    {
        numero: 9,
        titulo: "Clímax",
        compases: "cc. 70-77",
        imagen: "images/09_climax.png",
        texto: `<strong>Análisis armónico:</strong> Punto culminante del preludio. Máxima altura, intensidad y brillantez. Cc. 70-73: Re Mayor con acordes desplegados de 4 notas. Cc. 74-77: descenso gradual, disminución de tensión.

<strong>Características:</strong> Registro más alto de toda la pieza (por encima del pulgar en cuerda La). Acordes muy amplios. Textura densa: máxima riqueza armónica. Después del pico (c. 73), descenso controlado.

<strong>Desafíos técnicos:</strong> Afinación en registro extremo. Acordes amplios: extensiones máximas del dedo 1 al 4. Resistencia después de todo lo anterior. Control dinámico en forte. Los dedos pueden estar doloridos.

<strong>Sugerencias:</strong> Estudia esta sección fresca, al inicio de sesiones. Trabaja la relajación: cualquier tensión se amplifica. Practica extensiones lentamente. Graba en forte para verificar claridad. Trabaja cc. 54-77 sin parar.

<strong>Interpretación:</strong> Este es TU momento: el clímax debe ser teatral. Dinámicamente en fortissimo. Vibrato expresivo pero controlado. El descenso (cc. 74-77) debe ser gradual, no repentino.`,
        seccion: "cadenza"
    },
    {
        numero: 10,
        titulo: "Descenso secuencial",
        compases: "cc. 78-88",
        imagen: "images/10_descenso_secuencial.png",
        texto: `<strong>Análisis armónico:</strong> Después del clímax, Bach nos trae de vuelta con material que recuerda la exposición. Cc. 78-81: Re Mayor firme, regreso "a casa". Cc. 82-85: breve paseo por Sol Mayor. Cc. 86-88: vuelta a Re Mayor con cadencia.

<strong>Características:</strong> Material similar a cc. 1-11 pero más condensado. Secuencias descendentes: movimiento general hacia abajo. Menor registro que el clímax. Armonía clara y estable.

<strong>Desafíos técnicos:</strong> Mantener la energía después del agotamiento del clímax. No relajarse prematuramente. Afinación precisa (el cansancio afecta la precisión). Control del arco: sonido noble, no fatigado.

<strong>Sugerencias:</strong> Practica desde aquí hasta el final. Trabaja resistencia: toca desde c. 54 hasta el final sin parar. Si llegas exhausto, revisa tu técnica en secciones anteriores. Graba el final completo para sentir el arco narrativo.

<strong>Interpretación:</strong> Debe sonar como regreso, no como derrota. Dinámicamente en mf o f, no piano. El carácter es de satisfacción, no de alivio. Mantén el tempo.`,
        seccion: "resolucion"
    },
    {
        numero: 11,
        titulo: "Acordes",
        compases: "cc. 89-96",
        imagen: "images/11_acordes.png",
        texto: `<strong>Análisis armónico:</strong> Sección más densa que sintetiza elementos de todo el preludio. Cc. 89-91: Re Mayor con acordes desplegados. Cc. 92-94: movimiento hacia Sol Mayor (subdominante). Cc. 95-96: dominante (La Mayor) preparando la coda.

<strong>Características:</strong> Acordes implícitos más densos (4 notas). Fragmentos del bariolaje reaparecen brevemente. Mayor textura: Bach resume ideas del preludio. Sensación de síntesis.

<strong>Desafíos técnicos:</strong> Acordes amplios con dedos cansados. Claridad en la textura densa. Balance entre notas de acordes. Cruces de cuerda precisos.

<strong>Sugerencias:</strong> Practica los acordes bloqueados. Trabaja el balance: decide qué nota del acorde quieres que sobresalga. Conecta con la coda: practica cc. 89-104 como unidad. Varía las dinámicas. No descuides esta sección por estar cerca del final.

<strong>Interpretación:</strong> Debe sonar rica, plena. Puedes explorar contrastes sutiles. El carácter es de plenitud: hemos llegado.`,
        seccion: "resolucion"
    },
    {
        numero: 12,
        titulo: "Coda",
        compases: "cc. 97-104",
        imagen: "images/12_coda.png",
        texto: `<strong>Análisis armónico:</strong> Cierre con brillantez y conclusión definitiva. Cc. 97-100: arpegios ascendentes en Re Mayor. Cc. 101-102: cadencia ampliada IV-I-V-I. Cc. 103-104: acorde final de Re Mayor desplegado.

<strong>Características:</strong> Recuerda el inicio (arpegios ascendentes de Re Mayor). Bach no tiene prisa por terminar: ampliación de la cadencia. Últimos compases: Re Mayor desde el grave hasta el agudo. Cierre definitivo y festivo.

<strong>Desafíos técnicos:</strong> Mantener claridad hasta el final: cada nota del último arpegio debe sonar. Afinación del acorde final: debe ser perfecta. Control del tempo. El último gesto debe ser convincente.

<strong>Sugerencias:</strong> La coda merece tanta atención como el principio. Practica los últimos 8 compases aisladamente. Decide el último acorde: ¿lo dejas resonar? ¿lo cortas? ¿cuánto vibrato? Graba múltiples finales. Piensa en el silencio después.

<strong>Interpretación:</strong> Ligero ritardando posible, sin exagerar. Dinámicamente en forte: cierre triunfal. El carácter es de conclusión satisfactoria: hemos completado el viaje.

<strong>Conexión final:</strong> Comenzamos en Re Mayor con energía, viajamos por territorios inestables, vencimos en el clímax, y volvemos transformados. La coda afirma: valió la pena el viaje.`,
        seccion: "resolucion"
    }
];
