/* PREGUNTAS DE VALLADOLID (solo la ciudad)
   Formato: Q(pregunta, respuesta correcta, [respuestas falsas...], categoria, dificultad 1-3, dato curioso, fiabilidad)
   fiabilidad: 2 = contrastada con fuentes consultadas, 1 = conocimiento general (conviene revisar)
   El juego elige 2 falsas al azar de las que pongas y mezcla las posiciones A/B/C.
   Para anadir una pregunta, copia una linea y cambia los textos (sin apostrofos). */
var PREGUNTAS=[];
function Q(q,a,w,c,d,f,v){PREGUNTAS.push({q:q,a:a,w:w,c:c,d:d,f:f,v:v});}

/* ---- HISTORIA ---- */
Q('¿Qué años fue Valladolid capital de España?','1601-1606',['1561-1566','1700-1706','1808-1813','1936-1939'],'Historia',1,'Felipe III movió la Corte aquí. Madrid volvió en 1606. Qué ingratos.',2);
Q('¿Qué rey trasladó la Corte a Valladolid?','Felipe III',['Felipe II','Carlos V','Felipe IV','Fernando VII'],'Historia',1,'Y todo por el empujón de su valido, el duque de Lerma.',2);
Q('¿Quién convenció al rey de mudar la Corte a Valladolid?','El duque de Lerma',['El conde-duque de Olivares','El marqués de la Ensenada','El cardenal Cisneros'],'Historia',2,'Lerma, valido del rey. El primer amigo bien colocado.',2);
Q('¿En qué ciudad murió Cristóbal Colón?','Valladolid',['Sevilla','Cádiz','Lisboa','Génova'],'Historia',1,'Murió el 20 de mayo de 1506. Dio la vuelta al mundo y acabó en Pucela.',2);
Q('¿En qué año murió Colón en Valladolid?','1506',['1492','1516','1498','1520'],'Historia',2,'Catorce años después de llegar a América. Ya iba cansado.',2);
Q('¿Qué escritor vivió en Valladolid entre 1604 y 1606?','Miguel de Cervantes',['Lope de Vega','Quevedo','Góngora'],'Historia',1,'Hoy su casa es un museo que se puede visitar.',2);
Q('¿Qué rey nació en Valladolid en 1605?','Felipe IV',['Felipe III','Carlos II','Felipe V'],'Historia',2,'Nació un Viernes Santo, dice la tradición. Puntual para la Semana Santa.',2);
Q('¿Qué rey de España nació en Valladolid en 1527?','Felipe II',['Carlos V','Felipe III','Fernando el Católico'],'Historia',2,'Nació en el Palacio de Pimentel. Todo muy regio.',1);
Q('¿Dónde se bautizó a Felipe IV?','Iglesia de San Pablo',['Santa María la Antigua','San Benito el Real','La Catedral'],'Historia',3,'San Pablo: gótico isabelino a tope.',2);
Q('¿Qué conde repobló Valladolid en el siglo XI?','Pedro Ansúrez',['Fernán González','Álvaro de Luna','El Cid'],'Historia',2,'Tiene estatua en la Plaza Mayor. Se lo ganó.',2);
Q('¿Qué reyes se casaron en Valladolid en 1469?','Isabel y Fernando',['Juana y Felipe','Carlos e Isabel de Portugal','Felipe II y María Tudor'],'Historia',2,'Fue en el Palacio de los Viveros. Boda de las de antes.',2);
Q('¿En qué año se publicó la primera parte del Quijote?','1605',['1595','1615','1616'],'Historia',2,'Cervantes vivía por entonces en Valladolid.',1);
Q('¿Qué desastre arrasó el centro de Valladolid en 1561?','Un incendio',['Una riada','Un terremoto','Una plaga'],'Historia',3,'Tras el fuego se reconstruyó la Plaza Mayor. Moraleja: apaga la vela.',1);

/* ---- CULTURA ---- */
Q('¿Qué poeta romántico nació en Valladolid y escribió Don Juan Tenorio?','José Zorrilla',['Gustavo Adolfo Bécquer','José de Espronceda','Rosalía de Castro'],'Cultura',1,'Tiene plaza y estatua. Y mucho verso.',2);
Q('¿Qué escritor vallisoletano escribió El camino y Los santos inocentes?','Miguel Delibes',['José Zorrilla','Jorge Guillén','Rosa Chacel'],'Cultura',1,'Su monumento está en la Plaza Zorrilla desde 2020.',2);
Q('¿Qué novela de Delibes retrata Valladolid y la Inquisición?','El hereje',['El camino','Cinco horas con Mario','Las ratas'],'Cultura',3,'Cipriano Salcedo recorre el Valladolid del siglo XVI.',2);
Q('¿Qué poeta de la Generación del 27 nació en Valladolid?','Jorge Guillén',['Federico García Lorca','Rafael Alberti','Pedro Salinas'],'Cultura',3,'Autor de Cántico. Poeta de los de verdad.',1);
Q('¿En qué año nació Miguel Delibes?','1920',['1900','1935','1950'],'Cultura',3,'Cien años después, en 2020, le pusieron monumento.',1);
Q('¿En qué año nació José Zorrilla?','1817',['1790','1850','1880'],'Cultura',3,'Murió en 1893. Dos años después ya pensaban en su monumento.',1);
Q('¿Qué escritora vallisoletana escribió Memorias de Leticia Valle?','Rosa Chacel',['Carmen Laforet','Ana María Matute','Carmen Martín Gaite'],'Cultura',3,'Una de las grandes de la Generación del 27.',1);
Q('¿En qué siglo nació la Universidad de Valladolid?','Siglo XIII',['Siglo XV','Siglo XVII','Siglo XIX'],'Cultura',3,'Una de las más antiguas de España.',1);
Q('¿En qué comunidad autónoma está Valladolid?','Castilla y León',['Castilla-La Mancha','Aragón','La Rioja'],'Cultura',1,'Región de castillos, lechazos y pinchos.',1);

/* ---- LUGARES ---- */
Q('¿Qué plaza preside la estatua del conde Ansúrez?','Plaza Mayor',['Plaza Zorrilla','Plaza de San Pablo','Plaza Colón'],'Lugares',1,'Es el principal espacio de encuentro de los vallisoletanos.',2);
Q('¿En qué plaza está el monumento a Zorrilla?','Plaza Zorrilla',['Plaza Mayor','Plaza de la Universidad','Plaza Colón'],'Lugares',1,'Aparece declamando. Seguro que rimaba hasta con el semáforo.',2);
Q('¿Desde qué plaza se entra al Campo Grande?','Plaza Zorrilla',['Plaza Mayor','Plaza de San Pablo','Plaza Colón'],'Lugares',1,'Y ahí mismo celebran los ascensos del Real Valladolid.',2);
Q('¿Qué animal es símbolo del Campo Grande?','El pavo real',['El cisne','La ardilla','El pato'],'Lugares',1,'Llegaron en 1930, regalo de una pareja. Y mandan desde entonces.',2);
Q('¿En qué año llegaron los pavos reales al Campo Grande?','1930',['1880','1955','1975'],'Lugares',3,'Un regalo de una pareja. Y ya no se fueron.',2);
Q('¿Qué fuente del Campo Grande es de 1883?','Fuente de la Fama',['Fuente del Cisne','Fuente Dorada','Fuente de Neptuno'],'Lugares',2,'La Fama, con su trompeta. Aquí hasta las fuentes presumen.',2);
Q('¿Qué fuente del Campo Grande tiene náyades y un cisne?','Fuente del Cisne',['Fuente de la Fama','Fuente del Pino','Fuente de las Ninfas'],'Lugares',3,'Es de 1887, obra de Gonzalo Bayón.',2);
Q('¿Cómo se llamó antiguamente el Campo Grande?','Campo de la Verdad',['Campo de la Fama','Prado de la Magdalena','Campo del Rey'],'Lugares',2,'Aquí no se miente. Salvo mi GPS.',2);
Q('¿Qué forma tiene el Campo Grande?','Triangular',['Circular','Cuadrada','Alargada'],'Lugares',2,'Lo rodean Acera de Recoletos, Paseo de los Filipinos y Paseo de Zorrilla.',2);
Q('¿Qué paseo del Campo Grande lleva nombre de archipiélago?','Paseo de los Filipinos',['Paseo de las Canarias','Paseo de las Baleares','Paseo de las Azores'],'Lugares',2,'Allí está también el Museo Oriental.',2);
Q('¿Qué calle comercial va de Plaza Zorrilla a la Plaza Mayor?','Calle Santiago',['Calle Platerías','Calle Cebadería','Acera de Recoletos'],'Lugares',1,'Se pasea mejor que se aparca.',2);
Q('¿Qué calle es famosa por sus edificios modernistas?','Acera de Recoletos',['Calle Santiago','Calle Platerías','Calle Cadenas de San Gregorio'],'Lugares',3,'Paseo, arquitectura y cerca del Campo Grande.',1);
Q('¿Qué era la Plaza Mayor antes de la Edad Media?','Un mercado',['Un cementerio','Un campo de torneos','Un convento'],'Lugares',3,'Siempre se ha comprado y vendido aquí. Hoy, pinchos.',2);
Q('¿Qué plaza tiene el monumento a Colón?','Plaza Colón',['Plaza Zorrilla','Plaza Mayor','Plaza de España'],'Lugares',2,'Murió en Valladolid y aquí le dedican plaza. Lo mínimo.',2);
Q('¿Qué dios romano preside el Pasaje Gutiérrez?','Mercurio',['Júpiter','Neptuno','Apolo'],'Lugares',3,'Dios del comercio en una galería comercial. Lógico.',2);
Q('¿Qué hace la fuente de la Plaza Zorrilla?','Marcar las horas',['Tocar música','Cambiar de color','Lanzar chorros de vino'],'Lugares',3,'Funciona como reloj desde 1999. Puntual, al contrario que el GPS.',2);
Q('¿Dónde celebra la afición los ascensos del Real Valladolid?','Plaza Zorrilla',['Plaza Mayor','Plaza de San Pablo','Plaza de España'],'Lugares',2,'Lugar emblemático para los pucelanos.',2);
Q('¿Qué monumento hay en la Plaza de la Universidad?','Monumento a Cervantes',['Monumento a Colón','Monumento a Zorrilla','Monumento a Felipe II'],'Lugares',3,'Es de 1877. Cervantes también estuvo por aquí.',2);
Q('¿Qué escultor firmó las estatuas de Zorrilla y Ansúrez?','Aurelio Carretero',['Gregorio Fernández','Mariano Benlliure','Victorio Macho'],'Lugares',3,'Natural de Medina de Rioseco. Tenía buena mano.',2);
Q('¿En qué actitud aparece la estatua de Zorrilla?','Declamando',['Durmiendo','A caballo','Leyendo sentado'],'Lugares',3,'De pie y declamando. Como el GPS.',2);
Q('¿Qué río atraviesa Valladolid?','El Pisuerga',['El Tormes','El Esla','El Ebro'],'Lugares',1,'Por eso Valladolid es la capital del Pisuerga.',2);
Q('¿Qué otro río cruza la ciudad, junto al Pisuerga?','El Esgueva',['El Duero','El Tormes','El Carrión'],'Lugares',3,'La primitiva ciudad nació entre sus ramales.',2);
Q('¿Qué puente histórico cruza el Pisuerga?','Puente Mayor',['Puente de Piedra','Puente Colgante','Puente de Hierro'],'Lugares',2,'En una crecida el agua llegó a saltarlo. Y sin avisar.',2);
Q('¿Qué playa urbana tiene el Pisuerga a su paso por la ciudad?','Las Moreras',['La Concha','La Barceloneta','Riazor'],'Lugares',2,'Playa en Castilla: no esperes olas, pero sí pinchos.',1);
Q('¿Qué edificio junto al Pisuerga acoge la final de las tapas?','Cúpula del Milenio',['Estadio Zorrilla','Plaza de Toros','Teatro Calderón'],'Lugares',3,'Está junto al río, a un paseo de la Plaza Mayor.',2);
Q('¿Qué teatro está frente al Monumento al Imaginero?','Teatro Calderón',['Teatro Zorrilla','Teatro Lope de Vega','Teatro Carrión'],'Lugares',3,'Y muy cerca de la iglesia de las Angustias.',2);
Q('¿Qué academia militar tiene sede junto a la Plaza Zorrilla?','Academia de Caballería',['Academia de Infantería','Academia de Artillería','Academia del Aire'],'Lugares',3,'Un edificio impresionante, con museo.',2);
Q('¿Qué escritor tiene estatua de 2020 junto al Campo Grande?','Miguel Delibes',['Miguel de Cervantes','José Zorrilla','Jorge Guillén'],'Lugares',2,'Un homenaje al escritor, en la Plaza Zorrilla.',2);

/* ---- ARTE Y MUSEOS ---- */
Q('¿Qué museo está en el Colegio de San Gregorio?','Museo Nacional de Escultura',['Museo Oriental','Museo de la Ciencia','Patio Herreriano'],'Arte',1,'Es la mayor colección de escultura religiosa de España.',2);
Q('¿Qué estilo tiene la fachada de San Gregorio?','Gótico isabelino',['Románico','Barroco','Neoclásico'],'Arte',2,'Mucho adorno. Muchísimo.',2);
Q('¿Qué edificio forma parte del Museo de Escultura?','Palacio de Villena',['Palacio de Pimentel','Palacio de Santa Cruz','Palacio Real'],'Arte',3,'Y también la Casa del Sol.',2);
Q('¿Qué escultor creó el Retablo de San Benito el Real?','Alonso Berruguete',['Gregorio Fernández','Juan de Juni','Diego de Siloé'],'Arte',3,'Está en el Museo Nacional de Escultura.',2);
Q('¿Qué escultor hizo la Virgen de las Angustias?','Juan de Juni',['Gregorio Fernández','Alonso Berruguete','Salzillo'],'Arte',2,'En la Procesión General cierra el desfile.',2);
Q('¿Qué escultor es el rey de los pasos de Semana Santa?','Gregorio Fernández',['Juan de Juni','Berruguete','Salzillo'],'Arte',1,'Su Cristo yacente es una joya del Barroco.',2);
Q('¿Quién diseñó la Catedral de Valladolid?','Juan de Herrera',['Juan de Villanueva','Juan Guas','Gil de Hontañón'],'Arte',2,'Se quedó sin acabar. Como mi ruta, pero con mejor excusa.',2);
Q('¿Qué tiene de especial la Catedral de Valladolid?','Está inacabada',['Es la más antigua de España','Es de estilo mudéjar','Está en una isla'],'Arte',2,'El proyecto de Herrera era gigantesco y no se terminó.',2);
Q('¿Qué iglesia de fachada isabelina está junto a San Gregorio?','San Pablo',['San Benito el Real','Santa María la Antigua','Las Angustias'],'Arte',2,'Una joya del gótico isabelino. Aquí bautizaron a Felipe IV.',2);
Q('¿Qué museo de Valladolid guarda arte de China y Filipinas?','Museo Oriental',['Museo de la Ciencia','Patio Herreriano','Museo del Vino'],'Arte',2,'Está en el Paseo de los Filipinos.',2);
Q('¿Qué museo de arte contemporáneo hay en Valladolid?','Patio Herreriano',['Museo Oriental','Museo de Escultura','Museo de la Ciencia'],'Arte',3,'Arte contemporáneo en plena ciudad.',1);
Q('¿A quiénes homenajea el Monumento al Imaginero?','A los escultores de pasos',['A los toreros','A los cocineros','A los poetas'],'Arte',2,'Se inauguró en 2003, cerca de las Angustias.',2);
Q('¿Qué colegio es sede del Rectorado de la Universidad?','Colegio de Santa Cruz',['San Gregorio','San Ambrosio','Santa Catalina'],'Arte',3,'Un colegio mayor del siglo XV. Vieja escuela.',2);

/* ---- FIESTAS Y TRADICIONES ---- */
Q('¿Qué día es la Procesión General de Semana Santa?','Viernes Santo',['Jueves Santo','Domingo de Ramos','Sábado de Gloria'],'Fiestas',1,'Reúne a las cofradías y a decenas de pasos. Un museo con ruedas.',2);
Q('¿Qué categoría tiene la Semana Santa de Valladolid?','Interés Turístico Internacional',['Patrimonio de la Humanidad','Interés Cultural Local','Fiesta Nacional'],'Fiestas',2,'Con razón: es un museo al aire libre.',2);
Q('¿En qué año se impulsó la Procesión General del Viernes Santo?','1920',['1850','1945','1975'],'Fiestas',3,'Desde entonces reúne a casi todas las cofradías.',2);
Q('¿Dónde se pronuncia el Pregón de la Semana Santa?','En la Catedral',['En la Plaza Mayor','En el Teatro Calderón','En San Pablo'],'Fiestas',3,'Allí arranca la Semana Santa pucelana.',2);
Q('¿Qué premio máximo da la Seminci?','La Espiga de Oro',['La Palma de Oro','La Concha de Oro','El Goya de Oro'],'Fiestas',1,'Valladolid también tiene su alfombra roja.',2);
Q('¿Qué significa Seminci?','Semana Internacional de Cine',['Semana Nacional de Cine','Seminario de Cine','Semana Internacional de Música'],'Fiestas',2,'Seminci: Semana Internacional de Cine de Valladolid.',1);
Q('¿Cuándo se celebra la Seminci?','A finales de octubre',['En marzo','En julio','En diciembre'],'Fiestas',2,'Justo cuando empieza el frío y las ganas de cine.',2);
Q('¿Cómo se llama la patrona de Valladolid?','Virgen de San Lorenzo',['Virgen del Pilar','Virgen de la Almudena','Virgen de Covadonga'],'Fiestas',2,'Y sus fiestas son en septiembre.',2);
Q('¿Qué concurso nacional reúne cada año a cocineros en la ciudad?','Pinchos y Tapas',['Lechazos y Asados','Vermú y Aceitunas','Croquetas y Tortillas'],'Fiestas',1,'Es el Concurso Nacional de Pinchos y Tapas Ciudad de Valladolid.',2);

/* ---- GASTRONOMÍA ---- */
Q('¿Qué asado típico se come en Valladolid?','El lechazo',['El cochinillo','El cocido','La fabada'],'Gastronomía',1,'Horno de leña y sin prisas. Lo contrario que mi GPS.',1);
Q('¿Qué vino blanco se hace en la provincia?','Rueda',['Albariño','Rioja','Jerez'],'Gastronomía',2,'De uva verdejo. Fresquito, como tus excusas.',1);
Q('¿Qué pincho de Los Zagales se llama como un tigre?','Tigretostón',['Obama en la Casa Blanca','Piragua Marinera','Pincho Zorrilla'],'Gastronomía',3,'Se hizo famoso. Es el único tigre dispuesto a dejarse comer.',1);

/* ---- PUCELA ---- */
Q('¿Qué apodo cariñoso recibe Valladolid?','Pucela',['Pincela','Vallita','Pisuerguita'],'Pucela',1,'Y los de aquí son pucelanos, con orgullo.',1);
Q('¿Cómo se llama a los habitantes de Valladolid?','Vallisoletanos',['Valdoletanos','Vallesanos','Pisuerganos'],'Pucela',1,'O pucelanos, si hay confianza.',1);
Q('¿De qué colores es el Real Valladolid?','Blanquivioleta',['Rojiblanco','Azulgrana','Verdiblanco'],'Pucela',1,'Como mi coche. Y mucho más constante.',1);
Q('¿Cómo se llama el estadio del Real Valladolid?','José Zorrilla',['El Molinón','Mestalla','Riazor'],'Pucela',1,'Se llama como el poeta. Y no se queja.',1);

/* ---- AMPLIACIÓN ---- */
Q('¿En qué palacio se casaron Isabel y Fernando?','Palacio de los Viveros',['Palacio de Pimentel','Palacio de Villena','Palacio de Santa Cruz'],'Historia',3,'Fue en 1469. Se casaron en Valladolid y luego mandaron en todas partes.',2);
Q('¿Qué famosa disputa sobre los indígenas se celebró en Valladolid?','La Controversia de Valladolid',['El Tratado de Tordesillas','La Disputa de Salamanca','El Concilio de Trento'],'Historia',2,'Fray Bartolomé de las Casas y Sepúlveda debatieron sobre los derechos de los indios.',2);
Q('¿En qué colegio se celebró la Controversia de Valladolid?','San Gregorio',['Santa Cruz','San Ambrosio','Santa Catalina'],'Historia',3,'El mismo colegio donde hoy está el Museo de Escultura. Debatieron de agosto de 1550 a mayo de 1551.',2);
Q('¿Qué tribunal histórico tuvo sede en Valladolid?','La Real Chancillería',['La Santa Hermandad','El Consejo de Aragón','La Casa de Contratación'],'Historia',3,'Funcionó de 1371 a 1834. Hoy su archivo guarda siglos de pleitos.',2);
Q('¿En qué río desemboca el Pisuerga?','En el Duero',['En el Tajo','En el Ebro','En el Esla'],'Lugares',2,'El Pisuerga acaba en el Duero, poco después de Valladolid.',1);
Q('¿Quién escribió Cinco horas con Mario?','Miguel Delibes',['Jorge Guillén','Camilo José Cela','Pío Baroja'],'Cultura',2,'Una viuda, un velatorio y un monólogo inolvidable.',1);
Q('¿En qué año se fundó el Real Valladolid?','1928',['1902','1950','1975'],'Pucela',3,'Nació de la fusión de dos clubes de la ciudad.',2);
Q('¿Qué sopa típica de la región lleva pan y ajo?','Sopa castellana',['Gazpacho','Salmorejo','Caldo gallego'],'Gastronomía',1,'Pan, ajo y pimentón. Calienta hasta el alma.',1);
Q('¿Qué uva da fama a los vinos blancos de Rueda?','Verdejo',['Albariño','Godello','Tempranillo'],'Gastronomía',2,'Verde, fresca y muy de por aquí.',1);
Q('¿Qué zona vallisoletana es famosa por sus rosados?','Cigales',['Toro','El Bierzo','Rías Baixas'],'Gastronomía',3,'Cigales, hogar del rosado castellano.',1);

/* ---- AMPLIACIÓN 2 (contrastada con fuentes) ---- */
Q('¿En qué año empezó la Controversia de Valladolid?','1550',['1492','1520','1600'],'Historia',2,'Duró hasta 1551 y se celebró en el Colegio de San Gregorio.',2);
Q('¿Por iniciativa de qué rey se celebró la Controversia?','Carlos I',['Felipe II','Felipe III','Fernando VII'],'Historia',3,'Carlos I quiso aclarar cómo tratar a los pueblos de América.',2);
Q('¿Qué colegio se construyó en 1496?','San Gregorio',['Santa Cruz','San Ambrosio','Santa Catalina'],'Historia',3,'Santa Cruz es de 1492. Competían a ver quién era más antiguo.',2);
Q('¿De qué tierras llegaron los repobladores de Valladolid?','Carrión y Saldaña',['Burgos y Soria','León y Astorga','Salamanca y Zamora'],'Historia',3,'Con el conde Ansúrez al frente. Desde entonces, no se han ido.',2);
Q('¿En qué año empezó la Seminci?','1956',['1936','1975','1992'],'Fiestas',3,'Lleva casi setenta años proyectando cine. Y con frío.',2);
Q('¿Qué marca de coches tiene fábrica en Valladolid desde 1953?','Renault',['Seat','Ford','Citroën'],'Pucela',2,'Mucho coche… y yo sigo perdiéndome.',2);
Q('¿Quién es el patrón de Valladolid?','San Pedro Regalado',['Santiago','San Lorenzo','San Isidro'],'Fiestas',2,'Su día es el 13 de mayo.',2);
Q('¿Qué día es San Pedro Regalado, patrón de la ciudad?','13 de mayo',['8 de septiembre','25 de julio','15 de mayo'],'Fiestas',3,'El 8 de septiembre toca la patrona, la Virgen de San Lorenzo.',2);
Q('¿Qué día es la fiesta de la Virgen de San Lorenzo?','8 de septiembre',['13 de mayo','15 de agosto','12 de octubre'],'Fiestas',3,'Fiestas patronales de Valladolid. Hasta la Vuelta ciclista se las saltó.',2);
Q('¿Qué gran vuelta ciclista tuvo una contrarreloj en Valladolid en 2025?','La Vuelta a España',['El Giro de Italia','El Tour de Francia','La Volta'],'Pucela',2,'Coincidió con las fiestas de la Virgen de San Lorenzo.',2);
Q('¿Cuántas hectáreas tiene aproximadamente el Campo Grande?','11',['3','25','40'],'Lugares',3,'Un pulmón verde en pleno centro, con pavos reales incluidos.',2);

/* ---- AMPLIACIÓN 3: BARRIOS, DEPORTE, SEMANA SANTA (contrastada con fuentes) ---- */
Q('¿Cuál es el barrio más poblado de Valladolid?','Delicias',['Parquesol','La Rondilla','Pajarillos'],'Barrios',1,'Barrio obrero nacido a finales del siglo XIX, junto al ferrocarril.',2);
Q('¿Qué llegó a Valladolid y dio origen al barrio de Delicias?','El ferrocarril',['La universidad','El tranvía','La fábrica de Renault'],'Barrios',2,'El barrio creció a finales del siglo XIX junto a las vías.',2);
Q('¿De qué barrio madrileño viene el nombre de Delicias?','Las Delicias de Madrid',['Lavapiés','Chamberí','Vallecas'],'Barrios',3,'El de Madrid está junto a la estación de Atocha. Los trenes los unían.',2);
Q('¿Qué barrio se considera el primer barrio proletario de la ciudad?','Las Delicias',['Pajarillos','La Rondilla','La Victoria'],'Barrios',3,'Nació como barrio obrero, ligado al ferrocarril.',2);
Q('¿Qué barrio recuerda en su nombre a la Corte de Felipe III?','Huerta del Rey',['Parquesol','Covaresa','La Victoria'],'Barrios',2,'Su origen está en 1601, cuando Valladolid fue capital.',2);
Q('¿Qué río bordea el barrio de Huerta del Rey?','El Pisuerga',['El Esgueva','El Duero','El Tormes'],'Barrios',3,'La finca real daba al río Pisuerga.',2);
Q('¿Qué duque impulsó la finca de Huerta del Rey?','El duque de Lerma',['El duque de Alba','El duque de Medinaceli','El duque de Osuna'],'Barrios',3,'Lerma, el valido de Felipe III, que movió la Corte aquí.',2);
Q('¿En qué década creció sobre todo el barrio de Parquesol?','Los años 80',['Los años 20','Los años 50','Los años 2000'],'Barrios',3,'Asumió la mayor parte de la expansión residencial de esa década.',2);
Q('¿Sobre qué cerro se construyó Parquesol?','Cerro de la Gallinera',['Cerro de las Contiendas','Cerro del Otero','Cerro de la Cañada'],'Barrios',3,'Un cerro con nombre de corral. Ahora, con edificios.',2);
Q('¿En qué zona de la ciudad está Parquesol?','Al suroeste',['Al noreste','Al sureste','Al norte'],'Barrios',2,'Es el barrio que consagró la expansión hacia el oeste.',2);
Q('¿Qué barrio está junto al Monasterio de Nuestra Señora de Prado?','Villa de Prado',['Delicias','La Rondilla','Belén'],'Barrios',3,'Junto al antiguo monasterio de Prado.',2);
Q('¿En qué parte de la ciudad está Covaresa?','Al sur',['Al norte','Al este','En el centro'],'Barrios',2,'Un barrio residencial en la zona sur.',2);
Q('¿En qué zona de Valladolid está La Rondilla?','Al norte',['Al sur','Al oeste','En el centro'],'Barrios',3,'Un barrio con mucho carácter, en el norte de la ciudad.',2);
Q('¿Qué pinar queda cerca de Covaresa?','Pinar de Antequera',['Pinar de Hoyocasero','Pinar de Navafría','Pinar de Valsaín'],'Barrios',2,'Un gran pinar en el sur de la ciudad.',2);
Q('¿Cuál de estos es un barrio de Valladolid?','Pajarillos',['Lavapiés','Triana','Albaicín'],'Barrios',1,'Uno de los barrios obreros de la ciudad.',2);
Q('¿Cuál de estos es un barrio de Valladolid?','La Rondilla',['El Raval','Chamberí','Vallecas'],'Barrios',1,'Barrio del norte, con mucho carácter.',2);

Q('¿En qué año se inauguró el actual estadio José Zorrilla?','1982',['1928','1951','1999'],'Deporte',2,'Fue el 20 de febrero, con un 1-0 al Athletic.',2);
Q('¿Contra qué equipo se inauguró el estadio José Zorrilla?','Athletic Club',['Real Madrid','Sevilla','Barcelona'],'Deporte',3,'Ganó el Real Valladolid 1-0, con gol de Jorge Alonso.',2);
Q('¿Qué gran torneo mundial acogió el Zorrilla en 1982?','El Mundial de fútbol',['Los Juegos Olímpicos','La Eurocopa','La Copa de Europa'],'Deporte',2,'El estadio se hizo grande para el Mundial de 1982.',2);
Q('¿Qué dos equipos jugaron en el Zorrilla la final de Copa de 1982?','Real Madrid y Sporting',['Barcelona y Betis','Athletic y Sevilla','Valencia y Zaragoza'],'Deporte',3,'Ganó el Real Madrid 2-1, poco después de inaugurarse el estadio.',2);
Q('¿De qué dos clubes nació el Real Valladolid?','Real Unión y Español',['Valladolid y Cádiz','Atlético y Racing','Gimnástico y Deportivo'],'Deporte',3,'Se fusionaron en 1928.',2);
Q('¿Cómo son las camisetas del Real Valladolid?','Rayas blancas y violetas',['Rayas rojas y blancas','Azul y grana','Verde y blanco'],'Deporte',1,'Blanquivioleta: como mi coche, pero con más goles.',2);
Q('¿Cuál es el estadio de rugby de Valladolid?','Pepe Rojo',['El Molinón','San Mamés','Riazor'],'Deporte',2,'Lleva el nombre de un histórico dirigente del rugby.',2);
Q('¿Qué dos clubes de rugby son históricos en Valladolid?','El Salvador y VRAC',['Alcobendas y Ordizia','Hernani y Gernika','Barcelona y Valencia'],'Deporte',3,'Dos de los clubes más importantes del rugby español.',2);
Q('¿Qué deporte batió en el Zorrilla su récord de asistencia en España?','El rugby',['El balonmano','El baloncesto','El atletismo'],'Deporte',3,'Unos 26.500 espectadores en una final de Copa del Rey.',2);
Q('¿Quién da nombre al estadio de rugby Pepe Rojo?','Un dirigente del rugby',['Un jugador de fútbol','Un alcalde','Un poeta'],'Deporte',3,'José Rojo Giralda, histórico dirigente del rugby vallisoletano.',2);

Q('¿Qué cofradía es la más antigua de la ciudad?','La Vera Cruz',['Las Siete Palabras','La Sagrada Pasión','El Nazareno'],'Semana Santa',3,'Su sede es la iglesia de la Vera Cruz.',2);
Q('¿En qué año se fundó la Cofradía de la Vera Cruz?','1498',['1398','1598','1698'],'Semana Santa',3,'Más de quinientos años saliendo a la calle.',2);
Q('¿En qué plaza se pronuncia el Sermón de las Siete Palabras?','Plaza Mayor',['Plaza de San Pablo','Plaza Zorrilla','Plaza de España'],'Semana Santa',1,'Se cubre con grandes lonas negras para la ocasión.',2);
Q('¿Quiénes anuncian a caballo el Sermón de las Siete Palabras?','Cofradía de las Siete Palabras',['La Policía Montada','Los Bomberos','Los Maceros'],'Semana Santa',3,'Un acto con mucha tradición, a caballo y con soneto.',2);
Q('¿Cuándo se pronuncia el Sermón de las Siete Palabras?','Al mediodía',['Al amanecer','A medianoche','A las seis de la tarde'],'Semana Santa',2,'Es uno de los actos más multitudinarios del año.',2);
Q('¿Qué cubre la Plaza Mayor durante el Sermón de las Siete Palabras?','Grandes lonas negras',['Flores blancas','Banderas rojas','Alfombras moradas'],'Semana Santa',3,'Para que el ambiente sea de recogimiento. Y de mucho respeto.',2);
Q('¿Qué lee el pregonero a caballo antes del Sermón?','Un soneto',['Una carta','Un telegrama','Un bando'],'Semana Santa',3,'Una tradición muy vallisoletana.',2);
Q('¿Dónde duermen muchas tallas de los pasos el resto del año?','Museo Nacional de Escultura',['La Catedral','Museo Oriental','El Ayuntamiento'],'Semana Santa',2,'Y se pueden visitar fuera de Semana Santa.',2);
Q('¿Qué dulce típico de Semana Santa se asocia a Valladolid?','Las hojuelas',['Las torrijas','Las marañuelas','Las flores'],'Dulces',3,'Crujientes y dignas de procesión.',2);

/* ---- AMPLIACIÓN 4: RINCONES DE LA CIUDAD ---- */
Q('¿Qué galería comercial cubierta del siglo XIX conserva una cúpula acristalada?','Pasaje Gutiérrez',['Mercado del Val','Pasaje de Lodares','Galería de las Colecciones Reales'],'Lugares',2,'Un pasaje histórico con tiendas y estructura de hierro y cristal.',1);
Q('¿En qué año se inauguró el Pasaje Gutiérrez?','1886',['1866','1896','1906'],'Lugares',3,'Es una de las galerías comerciales históricas de Valladolid.',1);
Q('¿Quién proyectó el Pasaje Gutiérrez?','Jerónimo Ortiz de Urbina',['Juan de Herrera','Alonso Berruguete','Juan de Villanueva'],'Lugares',3,'El arquitecto vallisoletano diseñó esta galería cubierta.',1);
Q('¿Qué mercado tradicional se encuentra en la Plaza del Val?','Mercado del Val',['Mercado de Portugalete','Mercado de San Benito','Mercado de las Delicias'],'Lugares',1,'Una parada clásica del centro para comprar y comer.',1);
Q('¿Qué palacio renacentista alberga el Museo de Valladolid?','Palacio de Fabio Nelli',['Palacio de Pimentel','Palacio de Villena','Palacio Real'],'Arte',2,'El museo provincial ocupa este palacio del casco histórico.',1);
Q('¿Qué antiguo monasterio acoge el Museo Patio Herreriano?','Monasterio de San Benito',['Monasterio de Prado','Colegio de San Gregorio','Palacio de Santa Cruz'],'Arte',2,'El museo de arte contemporáneo ocupa parte de su conjunto histórico.',1);
Q('¿Qué iglesia vallisoletana es célebre por su torre románica?','Santa María la Antigua',['San Pablo','San Benito el Real','Las Angustias'],'Arte',1,'Su torre es uno de los perfiles más reconocibles del centro.',1);
Q('¿En qué plaza está la iglesia de Santa María la Antigua?','Plaza de Portugalete',['Plaza de San Pablo','Plaza de Zorrilla','Plaza de la Rinconada'],'Lugares',2,'Está junto a la Catedral y muy cerca de la Universidad.',1);
Q('¿Qué antigua plaza de toros conserva una planta octogonal?','Plaza del Viejo Coso',['Plaza Mayor','Plaza de Portugalete','Plaza de España'],'Lugares',3,'El antiguo coso taurino quedó convertido en una plaza singular.',1);
Q('¿Cómo se llama la estación ferroviaria principal de Valladolid?','Valladolid-Campo Grande',['Valladolid-Delicias','Valladolid-Pisuerga','Valladolid-Zorrilla'],'Transporte',1,'Está junto al paseo del mismo nombre y al Campo Grande.',1);
Q('¿Qué puente metálico de Valladolid cruza el río Pisuerga?','Puente Colgante',['Puente Mayor','Puente de Isabel la Católica','Puente de Poniente'],'Lugares',2,'Su nombre popular recuerda su estructura suspendida.',1);
Q('¿Qué palacio fue residencia real cuando la Corte estuvo en Valladolid?','Palacio Real',['Palacio de Fabio Nelli','Palacio de Villena','Palacio de los Vivero'],'Historia',3,'La Corte de Felipe III residió en la ciudad entre 1601 y 1606.',1);
