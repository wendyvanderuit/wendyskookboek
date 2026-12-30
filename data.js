// Wendy's Kookboek — alle recepten, smoothies en gezondheidsinfo.
// Ingrediënt-notatie: "hoeveelheid|eenheid|naam". Hoeveelheid schaalt mee met het aantal personen.
// Lege hoeveelheid = naar smaak / schaalt niet.

window.LANDEN = [
  {id:"tn", intro:"De Tunesische recepten van Mama. Wendy kookte vanaf haar twaalfde naast haar moeder in de keuken en leerde zo alles op gevoel en smaak. Daarom duurde het ook zo lang voordat ze al haar recepten had: „Ja moppie, een scheutje van dit en een snufje van dat.” Toch heeft ze alles zo goed mogelijk opgeschreven, mét hoeveelheden. Zo wordt elk recept een voortreffelijke smaaksensatie. Maar volg vooral ook je hart en je smaakpapillen. Durf gewoon, doe gewoon. En Wendy hoopt dat haar kinderen de recepten doorgeven aan hún kinderen, haar kleinkinderen, net zoals iedereen die dit leest en maakt. Bismillah! ❤️", naam:"Tunesië", sub:"Mama's authentieke recepten", kleur:"#2B4C7E"},
  {id:"ma", intro:"Marokkaanse klassiekers: couscous, harira, tajines en msemmen. Geurig van kaneel, gember, saffraan en verse munt.", naam:"Marokko", sub:"Tajines, harira en msemmen", kleur:"#1f6b4f"},
  {id:"sr", intro:"Roti, rijst en sambal: Hindostaanse, Javaanse en Creoolse smaken samen op één bord. Wendy maakt het in de camper op twee pitten, dus het lukt jou ook.", naam:"Suriname", sub:"Roti, rijst en sambal", kleur:"#E8A33D", tekst:"#2a1a0c"},
  {id:"mx", intro:"Draadjeskip, romige frijoles, guacamole en feta in een warme tortilla. Feestelijk en makkelijk om met vrienden te maken.", naam:"Mexico", sub:"Fajitas, frijoles en guacamole", kleur:"#24704a"},
  {id:"id", intro:"Recepten van Bonny, geboren in Bandung en de moeder van Humphrey. Met de oelekan (vijzel) maak je het verschil: verse kruiden fijnwrijven en fruiten.", naam:"Bonny's Indonesië", sub:"De hoek van Bonny", kleur:"#8e44ad"},
  {id:"wereld", intro:"Snelle wokgerechten en curry's voor een doordeweekse avond.", naam:"Wereldkeuken", sub:"Curry's en snelle wok", kleur:"#a84300"},
  {id:"soep", intro:"Soepen en salades van vrienden: Yuna, Kaatje, Loïs en Mama. Een maaltijd in één pan.", naam:"Soepen & salades", sub:"Van vrienden, met liefde", kleur:"#0f7564"},
  {id:"pasta", intro:"Snel, makkelijk en altijd goed. Wendy's tonijnpasta is berucht: je blijft ervan eten.", naam:"Pasta", sub:"Snel en altijd goed", kleur:"#8f5a08"},
  {id:"bak", intro:"Ontbijt, brood en bakken: veel glutenvrij, uit Wendy's balansweken en van vrienden.", naam:"Ontbijt & bakken", sub:"Veel glutenvrij", kleur:"#a0522d"},
  {id:"gourmet", intro:"Gourmetten en steengrillen met kerstsfeer: veel vis, wat vlees en pannetjes onder de steen. Met slimme tips zodat niemand lang hoeft te wachten.", naam:"Gourmetten & steengrill", sub:"Kerstgourmet met vis, vlees en pannetjes", kleur:"#8b1a1a"},
  {id:"nl", intro:"Hollandse pot met een twist: zuurkool met balsamico, en aardappeltjes uit eigen tuin.", naam:"Hollands", sub:"Stamppot en meer", kleur:"#2c3e50"}
];

// Waar koop je het? Per keuken.
window.WINKELS = {
  tn: {
    tip: "Tip: koop zoveel mogelijk bij een Turkse of Marokkaanse winkel, zeker de kruiden. Platte peterselie smaakt heel anders dan krulpeterselie, en zo gaat het met veel ingrediënten.",
    eindhoven: ["Kruisstraat (Woensel): veel buitenlandse winkels, Marokkaanse groenteboeren en Turkse bakkers", "Woenselse Markt op zaterdag, aan het eind van de Kruisstraat", "Rojava Market, Nederlandplein 105-A: Syrische, Arabische en Turkse producten"],
    amsterdam: ["Elke Turkse of Marokkaanse supermarkt in de buurt: vraag naar 'kosbar' (koriander) en 'maadnus' (peterselie)"]
  },
  sr: {
    tip: "Madame Jeanette-pepers, kousenband, masala, Surinaamse maggiblokken en rotivellen haal je bij een Surinaamse toko. De supermarkt heeft Faja Lobi roti masala en kant-en-klare rotivellen.",
    eindhoven: ["A Kang Troesoe: tropische winkel met Surinaamse groenten, kruiden en sambals", "Kruisstraat (Woensel): tropische en Afrikaanse winkels"],
    amsterdam: ["Zuidoost: Badri's Tropical (Surinaamse groenten, vis, kruiden)", "Zuidoost: Toko Omoe (Surinaamse, Javaanse en Chinese ingrediënten)"]
  },
  id: {
    tip: "Trassi, salamblad, laos, kemirinoten, sereh en santen vind je bij een Indonesische of Chinese toko.",
    eindhoven: ["Kruisstraat (Woensel): Aziatische en tropische winkels"],
    amsterdam: ["Elke Chinese of Indonesische toko"]
  },
  mx: {
    tip: "Tortilla's, kidneybonen, avocado's en limoen liggen gewoon in de supermarkt. Jalapeño's en verse koriander zijn vaak goedkoper bij de Turkse super.",
    eindhoven: ["Woenselse Markt (zaterdag) voor avocado's en koriander"],
    amsterdam: []
  }
};

window.RECEPTEN = [
/* ============ SURINAME ============ */
{
  id:"roti", t:"Wendy's camper-roti", land:"sr", van:"Wendy", p:4, tijd:"1 u 15", prijs:2, video:true, top:true,
  intro:"Roti met kip, aardappel en boontjes, gemaakt op twee pitten in de camper. Elke stap heeft een filmpje en Wendy vertelt zelf wat ze doet.",
  tags:["kip","aardappel","sperziebonen","ui","knoflook","ei","peper","rotivel"],
  ing:["600|g|kippendrumsticks","1000|g|vastkokende aardappels","300|g|sperziebonen of kousenband","2||rode ui(en)","6||teentje(s) knoflook","1||rode Spaanse peper of Madame Jeanette","2|el|Faja Lobi Roti Kip Masala","1||kippenbouillonblokje(s)","3|el|Maggi (gewoon of hot)","||zwarte peper","1|tl|trassi (Surinaamse garnalenpasta, toko) of Faja Lobi Nasi Trafasie","3|el|zonnebloemolie (marinade)","3|el|zonnebloemolie (bakken en fruiten)","200|ml|water","4||ei(eren), hardgekookt (optioneel)","4||rotivel(len) (Faja Lobi), of tortilla's","||extra: Wendy's rijst (zie recept, optioneel)","||hete saus naar smaak"],
  gear:["kom om te marineren","wok of grote koekenpan met deksel","kookpan met deksel","spatel of schuimspaan","twee vorken om te plukken","pannetje voor de eieren"],
  steps:[
    ["Optioneel: kook de eieren in ± 10 min hard, spoel ze koud en pel ze. In Wendy's filmpjes zitten ze er niet bij, maar ze passen er heerlijk bij.",""],
    ["Snipper de uien en hak de knoflook fijn. Snijd de peper in ringetjes (handschoenen aan!).",""],
    ["Marinade: meng in de kom de zonnebloemolie voor de marinade, de Maggi, de masala, het verkruimelde bouillonblokje, zwarte peper en de peper. Was de kip en leg hem in de marinade.",""],
    ["Schil de aardappels en snijd ze in grote stukken. Haal de puntjes van de boontjes en breek ze doormidden.",""],
    ["Verhit 1 el olie in de wok op middelhoog vuur. Bak eerst de trassi (of de trafasie) even. Haal de kip uit de marinade (bewaar de marinade!) en bak hem rondom bruin. Scheutje water erbij, deksel erop en ± 30 min zacht laten sudderen. Schep af en toe om. Gaar = het vocht bij het bot is helder en het vlees is niet meer roze.","camper1"],
    ["Verhit de rest van de olie in de kookpan op middelhoog vuur. Fruit ui en knoflook ± 3 min. Schep de aardappels erdoor met de rest van de marinade.","camper2"],
    ["Leg de gare kip even op een bord. Doe het water bij de aardappels. Deksel erop en laat ± 10 min zacht garen, tot ze bijna gaar zijn.","camper3"],
    ["Doe de boontjes bij de aardappels. Deksel erop en nog ± 10 min garen, tot de boontjes beetgaar zijn. De aardappels mogen niet te zacht worden.",""],
    ["Pluk het vlees met twee vorken van de botjes, in draadjes. Gooi botjes en vel weg. Schep de kip en de jus uit de wok door de aardappels en boontjes.","camper4"],
    ["Laat alles nog 5 min zacht pruttelen. Eieren erbij? Rol ze door de saus tot ze warm en geel zijn.",""],
    ["Warm het rotivel op in een pan met een klein laagje olie. Schep de kip met aardappel, boontjes en een ei erop. Hete saus erbij en rol hem op tot een rotirol, of eet hem met je vingers.","camper5"]
  ],
  tip:"Lekker extra: Wendy's rijst ernaast (kijk het filmpje bij het rijst-recept). Wendy zegt: 'heel veel Maggi'. Maar Maggi en bouillon zijn erg zout: proef eerst en gebruik gerust minder. Op het etiket van de masala staat 1 volle eetlepel per 3 bouten. Wendy's extraatje: een snufje karwijzaad door de saus (mag, hoeft niet). Liever zonder botjes? Maak Wendy's kipfilet-roti. Trassi of trafasie? Trassi (blok) is pure gefermenteerde garnalenpasta en het sterkst: maximaal ½ tl. Trassie trafasie (potje) is milder: ½ à 1 tl per 500 g. Nasi en bami trafasie zijn nog milder roerbakmixen. In de Surinaamse keuken was je de kip met ½ mok witte azijn en ½ mok water; spoel af, dep droog en was je handen goed met zeep.",
  check:["Eieren stonden niet bij de ingrediënten, wel in het recept: toegevoegd (1 per persoon).","Hoeveelheid masala: van het etiket (1 volle el per 3 bouten), aangepast naar 600 g. In video 2 zegt Wendy '2 eetlepels van deze': is dat de masala of de olie?","Water bij de aardappels (200 ml): hoeveelheid geschat.","Hoe lang marineren? Dat zegt Wendy niet in de video."]
},
{
  id:"roti-kipfilet", t:"Wendy's kipfilet-roti (de lekkerste ever)", land:"sr", van:"Wendy", p:4, tijd:"1 u (+ nacht marineren)", prijs:2, top:true,
  intro:"Roti zonder botjes en zonder gedoe. De kipfilet blijft mals omdat hij er pas op het laatst weer bij gaat. Er hoeft nergens nog zout bij: de marinade en de trafasie geven al genoeg smaak.",
  tags:["kip","kipfilet","aardappel","sperziebonen","ui","knoflook","rotivel"],
  ing:["600|g|kipfilet","2|el|zonnebloemolie (marinade)","2|el|Maggi (hot of gewoon)","1|el|Faja Lobi Roti Kip Masala (marinade)","||zwarte peper","1|el|cayennepeper (marinade)","6||grote aardappel(s)","450|g|sperziebonen","2||sjalotje(s)","4||teentje(s) knoflook","3|el|zonnebloemolie (bakken en fruiten)","1|tl|Faja Lobi Nasi Trafasie","1|el|Faja Lobi Roti Kip Masala (kruidenmengsel)","150|ml|water","4||rotivel(len) (Faja Lobi), of tortilla's","||extra: Wendy's rijst (zie recept, optioneel)"],
  gear:["wok of grote pan met deksel","koekenpan","kookpan voor de aardappels","klein pannetje","bord met deksel of folie"],
  steps:[
    ["De avond ervoor: meng in een kom de olie voor de marinade, de Maggi, zwarte peper, de cayennepeper en de masala voor de marinade.",""],
    ["Schep de kipfilet erdoor. Dek af en zet hem een nacht in de koelkast.",""],
    ["Schil de aardappels en snijd ze in grote stukken.",""],
    ["Kook ze in water zonder zout tot ze bijna gaar zijn (± 12 min). Giet af. Was de pan niet af: daar zit nog smaak in.",""],
    ["Haal de puntjes van de sperziebonen.",""],
    ["Verhit 1 el olie in de koekenpan op middelhoog vuur. Bak de kipfilet ± 5 min per kant, tot hij vanbinnen niet meer roze is en het vocht helder is.",""],
    ["Leg de kip op een bord, met een deksel of folie erover.",""],
    ["Giet de jus uit de koekenpan in de wok. Doe er ongeveer 100 ml water bij.",""],
    ["Doe de sperziebonen in de wok. Deksel erop, middelzacht vuur. Laat ze ± 8 min garen: ze moeten nog stevig zijn.",""],
    ["Doe de aardappels bij de sperziebonen. Laat samen ± 10 min garen, tot ze allebei gaar zijn en de saus mooi dik is. Zo nemen de aardappels de smaak op.",""],
    ["Kruidenmengsel: snipper de sjalotjes en hak de knoflook fijn.",""],
    ["Verhit 2 el olie in het kleine pannetje op middelhoog vuur. Fruit sjalot en knoflook ± 3 min, tot ze zacht en goudgeel zijn.",""],
    ["Roer de trafasie erdoor, dan de masala voor het kruidenmengsel. 30 seconden meebakken en van het vuur.",""],
    ["Restjes jus: giet een klein scheutje water in de aardappelpan en in de koekenpan. Schraap de aanbaksels los en giet alles in de wok. Zo gaat er niks verloren.",""],
    ["Schep het kruidenmengsel door de aardappels en boontjes.",""],
    ["Trek de kip in stukjes en leg hem bovenop. Deksel erop en 2–3 min opwarmen. Dan het vuur uit: zo blijft hij mals.",""],
    ["Leg een warm rotivel op je bord, met de kip, aardappel en boontjes erop.",""]
  ],
  tip:"Lekker erbij: Madame Jeanette-sambal of een andere Surinaamse sambal uit de winkel, apart op tafel. Lekker extra: Wendy's rijst ernaast (kijk het filmpje bij het rijst-recept). Doe nergens extra zout bij: Maggi en trafasie zijn al zout. Gebruik in de marinade iets minder Maggi dan je gewend bent. Proef pas aan het eind. Zin in ei? Rol 4 gepelde hardgekookte eieren de laatste 5 minuten door de saus.",
  check:["Nieuw recept van 18 december 2026, opgeschreven uit Wendy's eigen verhaal. Hoeveelheden voor 4: zo kookte ze het voor 2 personen + 2 porties over.","Sperziebonen: 1 zak, ± 450 g, hoeveelheid geschat.","Water (150 ml in totaal): hoeveelheid geschat."]
},
{
  id:"roti-kip", t:"Surinaamse roti met kip", land:"sr", van:"Wendy", p:4, tijd:"1 u", prijs:2, video:true,
  intro:"Zoals Wendy hem thuis maakte: stukjes kip met rode ui in een gele masala-saus, aardappel en boontjes apart gebakken.",
  tags:["kipfilet","kip","aardappel","sperziebonen","ui","knoflook","rotivel"],
  ing:["600|g|kipfilet of kipdijfilet","2||rode ui(en)","3||teentje(s) knoflook","1||Madame Jeanette","||karwijzaad","||zwarte peperkorrels","2|el|roti masala","1||Surinaams maggiblok","200|ml|water","800|g|aardappels","300|g|sperziebonen","4|el|olie","4||ei(eren), hardgekookt en gepeld","4||rotivel(len) (Faja Lobi), of tortilla's","||extra: Wendy's rijst (zie recept, optioneel)"],
  gear:["grote koekenpan","tweede pan of schaal voor aardappel en boontjes","tang"],
  steps:[
    ["Schil de aardappels en snijd ze in blokjes van ± 2 cm.",""],
    ["Kook de aardappels ± 12 min in water met een snufje zout, tot ze net zacht zijn. Giet af.",""],
    ["Haal de puntjes van de sperziebonen. Kook ze ± 7 min beetgaar in een tweede pan. Giet af.",""],
    ["Snijd de kip in stukjes. Snipper de uien, hak de knoflook en snijd de peper fijn.",""],
    ["Verhit 2 el olie in de koekenpan op middelhoog vuur. Bak de rode ui en knoflook met de helft van het karwijzaad en de zwarte peperkorrels. Bak de kip met de peper ± 5 min mee. Roer de masala erdoor en blus af met het water. Verkruimel het maggiblok erin.","rotikip"],
    ["Laat de kip ± 10 min zacht pruttelen, tot hij vanbinnen niet meer roze is en het vocht helder is. Niet langer, anders wordt hij droog.",""],
    ["Doe de eieren de laatste 5 min erbij.",""],
    ["Verhit ondertussen de rest van de olie in de tweede pan. Bak aardappels en boontjes ± 5 min, tot de aardappels een goudbruin randje hebben. Schep ze in een schaal.",""],
    ["Schep alles op een rotivel, of zet de schaal en de pan op tafel.",""]
  ],
  tip:"Lekker extra: Wendy's rijst ernaast (kijk het filmpje bij het rijst-recept). Karwijzaad is Wendy's eigen extraatje: in het filmpje bakt ze de helft mee met de ui.",
  check:["Water (1 glas = ± 200 ml): hoeveelheid geschat.","Karwijzaad en zwarte peperkorrels: hoeveelheid niet genoemd. Wat doet Wendy met de andere helft van het karwijzaad?","Eieren: Whisper hoorde 'vier eiken door, de laatste vijf minuten'. Opgevat als 4 hardgekookte eieren.","In het filmpje zat de kip in een marinade ('wat water in de kom waar de marinade in zat'). Wat zit er in die marinade?"]
},
{
  id:"rijst", t:"Wendy's rijst (Surinaamse manier)", land:"sr", van:"Wendy", p:2, tijd:"25 min", prijs:1,
  intro:"Droog gekookte rijst met ui, knoflook en bouillon. Nooit afgieten! Lekker bij roti, kip en alles met saus.",
  tags:["rijst","ui","knoflook"],
  ing:["250|ml|basmatirijst (1 vol glas)","300|ml|water (iets meer dan 1 glas)","0,5||ui (of 1 sjalotje)","1||teentje(s) knoflook","1||kippenbouillonblokje(s)","1|el|slaolie"],
  gear:["pan met dikke bodem en deksel","vergiet","vork","glas om af te meten"],
  steps:[
    ["Spoel de rijst in een vergiet tot het water er helder uit komt.",""],
    ["Snipper de halve ui heel fijn en pers of plet de knoflook.",""],
    ["Verhit de slaolie in de pan op laag vuur. Fruit de ui ± 3 min.",""],
    ["Doe de knoflook erbij en fruit 30 seconden mee. Niet bruin laten worden.",""],
    ["Verkruimel het bouillonblokje in de olie en laat het goed oplossen. Roer goed, zodat er niks aanbrandt.",""],
    ["Doe de rijst erbij (1 vol glas voor 2 personen) en roer hem even door de olie.",""],
    ["Giet het water erbij: iets meer dan het glas waarmee je de rijst hebt afgemeten (± 1⅕ glas).",""],
    ["Wendy's pinktruc: zet je pink rechtop op de rijst. Het water moet tot je eerste vingerkootje komen. Breng dan aan de kook op middelhoog vuur.",""],
    ["Deksel erop en het vuur laag. Laat ± 12 min zacht garen. Schep halverwege één keer om met een vork.","rijst"],
    ["Proef. Korrel nog hard maar water op? Klein scheutje water erbij en deksel erop. Te nat? Deksel eraf en nog 2 min.",""],
    ["Vuur uit. Laat de rijst 5 min rusten met de deksel erop. Maak los met een vork.",""]
  ],
  tip:"Geen maatbeker? Meet af met een glas: 1 vol glas rijst voor 2 personen, en water iets meer dan dat glas (± 1⅕ glas). Of gebruik de pinktruc: water tot je eerste vingerkootje boven de rijst.",
  check:["Verhouding 250 ml rijst op 300 ml water aangehouden. Wendy: 'één vol glas rijst... één een vijfde water ongeveer'.","Video eindigt met 'Stoot er zelf graag over de roer' (onverstaanbaar): halverwege omscheppen met een vork laten staan."]
},
{
  id:"sambal-wendy", t:"Wendy's geroosterde Madame Jeanette-sambal", land:"sr", van:"Wendy", p:1, tijd:"40 min", prijs:1, video:true, eenheid:"potje",
  intro:"Pittige saus van geroosterde tomaatjes en gele pepertjes. 'Zo lekker!'",
  tags:["tomaat","peper","knoflook","citroen"],
  ing:["250|g|zachte cherrytomaatjes (rood en geel)","3||Madame Jeanette of gele peper(s)","1||groene peper(s)","3||teentje(s) knoflook","0,25||ui(en)","3|el|zonnebloemolie (of de olie van gemarineerde kip)","||suiker (snufje)","||balsamico (scheutje)","||gewone azijn (scheutje)","||kip- en runderbouillon (beetje)","||Maggi (beetje)","||ketchup (een druppeltje)","||vissaus (een paar druppels)","2|cm|verse gember (optioneel)","0,5|bos|verse koriander (optioneel)","||rawit: kleine, hele pittige pepertjes (optioneel, voor extra pit)","||zout naar smaak"],
  gear:["airfryer (of oven met ovenschaal en bakpapier)","vijzel of staafmixer"],
  steps:[
    ["Verwarm de oven voor op 200 °C, of gebruik de airfryer zoals Wendy.",""],
    ["Pel de knoflook. Snijd de ui in parten. Haal de steeltjes van de pepers (handschoenen aan!).",""],
    ["Pof tomaatjes, pepers, knoflook en ui met de olie, allemaal samen in de airfryer, op 180 °C ± 15–20 min (richtlijn: Wendy doet het op gevoel). Halverwege even schudden. In de oven: ± 25 min. Klaar als de tomaatjes openbarsten en bruine plekjes krijgen.","sambal"],
    ["Laat 5 min afkoelen. Schil en rasp ondertussen eventueel de gember.",""],
    ["Prak of mix alles tot een grove sambal.",""],
    ["Roer er een beetje suiker, balsamico, azijn, bouillon en Maggi door. Doe er een druppeltje ketchup en een paar druppels vissaus bij. De ketchup mag niet overheersen.",""],
    ["Gember en koriander erdoor als je wilt. Proef en maak op smaak met zout. Schep in een schoon potje.",""]
  ],
  tip:"Draag handschoenen bij Madame Jeanette: het sap brandt lang na op je vingers. Wendy gebruikt 'hele pittige pepertjes, alles wat ik had'. Bewaar de sambal in de koelkast en eet hem binnen een week op.",
  check:["Hoeveelheden zijn geschat uit de video. Wendy, klopt dit? Hoeveelheid geschat.","Gember en koriander noemt Wendy niet in de video: optioneel gemaakt.","'Geen korendertje suiker' (onverstaanbaar): een korreltje suiker?"]
},
{
  id:"kousenband", t:"Kousenband", land:"sr", van:"Wendy", p:4, tijd:"20 min", prijs:1,
  intro:"Het vaste bijgerecht bij roti.",
  tags:["sperziebonen","ui","knoflook","tomatenpuree"],
  ing:["200|g|kousenband","1||ui(en)","3||teentje(s) knoflook","1|el|olie","1|el|tomatenpuree","1|tl|suiker","1|tl|Indiase kerriepoeder","1|tl|komijnzaad","1||Surinaams maggiblok","100|ml|water"],
  gear:["kookpan met deksel"],
  steps:[
    ["Snijd de kousenband in stukjes van ± 4 cm.",""],
    ["Snipper de ui en hak de knoflook fijn.",""],
    ["Verhit de olie in de kookpan op middelhoog vuur. Fruit ui en knoflook ± 3 min.",""],
    ["Roer tomatenpuree, kerrie en komijnzaad erdoor. 1 min meebakken.",""],
    ["Doe de kousenband, het verkruimelde maggiblok, de suiker en het water erbij. Deksel erop.",""],
    ["Laat ± 8–10 min zacht koken tot de kousenband net gaar is. Een beetje bite is goed. Lekker bij de roti.",""]
  ],
  check:["Olie, water (100 ml) en kooktijd toegevoegd: hoeveelheid geschat."]
},
{
  id:"pasteitjes", t:"Surinaamse pasteitjes", land:"sr", van:"vriendin", p:20, tijd:"1 u 30", prijs:2, eenheid:"stuks",
  intro:"Bladerdeegdriehoekjes met een zoet-hartige kipvulling.",
  tags:["kip","ui","tomatenpuree"],
  ing:["300|g|kipfilet","1|blik|doperwten met wortelen","1|blik|mais","1||grote ui(en)","1|potje|kappertjes","1|blikje|tomatenpuree","2|el|bruine suiker","1||kippenbouillonblokje(s)","||zwarte peper","2|el|selderij, fijngehakt","150|g|boter","20||plakje(s) diepvries-bladerdeeg","1||ei(eren)"],
  gear:["2 bakplaten met bakpapier","wok met deksel","pan om de kip te koken","kwastje","vork","oven"],
  steps:[
    ["Leg de kipfilet in een pan en zet hem net onder water. Breng aan de kook.",""],
    ["Laat ± 15 min zacht koken, tot de kip vanbinnen niet meer roze is en het vocht helder is. Laat iets afkoelen.",""],
    ["Pluis de kip met twee vorken uit.",""],
    ["Snipper de ui. Laat doperwten, wortel en mais uitlekken.",""],
    ["Smelt de boter in de wok op middelhoog vuur. Fruit de ui ± 3 min.",""],
    ["Doe kip, tomatenpuree, mais, doperwten met wortel en kappertjes erbij. Deksel erop en 10 min zacht laten stoven.",""],
    ["Verkruimel het bouillonblokje erover. Roer suiker, peper en selderij erdoor. De vulling is klaar.",""],
    ["Laat de vulling helemaal afkoelen (± 30 min). Warme vulling maakt het bladerdeeg slap.",""],
    ["Leg ondertussen de plakjes bladerdeeg los van elkaar en laat ze 10 min ontdooien.",""],
    ["Verwarm de oven voor op 200 °C.",""],
    ["Schep een flinke eetlepel vulling op elk plakje bladerdeeg.",""],
    ["Vouw dicht tot een driehoekje. Druk de randjes aan met een vork.",""],
    ["Leg ze op de bakplaten. Klop het ei los en smeer de bovenkant in met het kwastje.",""],
    ["Bak ± 20 min, tot ze goudbruin en opgebold zijn.",""]
  ],
  tip:"Neem de vierkante diepvriesplakjes van ± 10×10 cm: 1 plakje = 1 pasteitje. Een pak heeft meestal 10 plakjes. Vulling over? Die kun je invriezen.",
  check:["Oventemperatuur en baktijd stonden er niet bij: 200 °C, ± 20 min toegevoegd.","Kip: 300 g kipfilet in plaats van '1 kippenborst', hoeveelheid geschat.","Aantal: ± 20 stuks, 1 plakje per pasteitje, hoeveelheid geschat.","Selderij: 2 el, hoeveelheid geschat."]
},
/* ============ MEXICO ============ */
{
  id:"fajitas", t:"Fajitas master: draadjeskip, frijoles en witte kaas (of fetakaas*)", land:"mx", van:"Wendy", p:4, tijd:"2 u (kip kan de dag ervoor)", prijs:2, video:true, top:true,
  intro:"Wendy's meesterwerk: kip voorgaren in bouillon, plukken, romige frijoles van kidneybonen, guacamole en feta in een warme tortilla.",
  tags:["kip","bonen","avocado","tortilla","feta","ui","peper","koriander","limoen"],
  ing:["4||kippenpoten","1||ui(en) (bouillon)","1||laurierblaadje(s)","1,25||kippenbouillonblokje(s)","1,25||runderbouillonblokje(s)","1500|ml|water","||knoflook (bouillon: best veel)","||gerookte paprikapoeder","2|blik|kidneybonen of zwarte bonen","1||rode ui(en)","1||rode ui(en) (frijoles)","1||teentje(s) knoflook (frijoles)","1||groene peper of jalapeño","0,25||groene peper (frijoles)","0,25||rode peper (frijoles)","||kaneel (klein snufje)","||komijn (klein snufje)","2||lente-uitje(s)","0,5|bos|verse koriander","1|zakje|fajita- of tacokruiden","2|el|olie","||olijfolie","2||aubergine(s) (baba ganoush)","1|el|tahini","||pindakaas (een beetje)","1|kom|guacamole (zie het recept Guacamole)","||crème fraîche (optioneel)","100|g|witte kaas (*fetakaas kan ook, maar die vindt Wendy vrij zout; het gerecht is al zout genoeg en witte kaas maakt het frisser)","8||tortilla('s)","4||limoen(en)"],
  gear:["grote soeppan","koekenpan","gietijzeren pan of grillpan","blender of staafmixer","twee vorken"],
  steps:[
    ["Leg de kip in de grote soeppan met de ui. Vul aan met water en verkruimel de kip- en runderbouillonblokjes erin.",""],
    ["Doe gerookte paprikapoeder, een beetje van de kruiden, een handje koriander, het sap van ½ limoen en de knoflook erbij.",""],
    ["Breng aan de kook en laat ± 40 min zacht pruttelen, tot het vlees makkelijk van het bot valt en vanbinnen niet meer roze is. Pas in de tweede helft het laurierblaadje erbij. Bewaar de bouillon!","kipgaar"],
    ["Haal de kip eruit en laat hem iets afkoelen. Snipper ondertussen de rode ui, snijd peper en lente-ui fijn en hak de koriander.",""],
    ["Pluk de kip van het bot en wrijf hem tussen twee handen uit elkaar, in draadjes. Schep er een beetje olijfolie en een scheut bouillon door: zo blijft hij mals. Schep rode ui, peper, lente-ui en koriander erdoor. Strooi de kruiden erover.","faj1"],
    ["Frijoles: spoel de bonen af. Laat ze even staan in water met een snufje zout en een kneepje limoen. Giet af en gril ze kort in een droge pan.",""],
    ["Doe de bonen in een pan met een paar lepels bouillon, paprikapoeder, een klein snufje kaneel, een klein snufje komijn en wat fajitakruiden. Laat even staan.",""],
    ["Fruit de rode ui voor de frijoles met de knoflook zacht in een beetje olie, met een beetje jalapeño. Doe de bonen erbij.",""],
    ["Gril de stukjes groene en rode peper. Pureer een deel van de bonen met de pepers en doe het terug in de pan. Bak ± 5 min op middelhoog vuur, tot het vocht helemaal is ingetrokken.","faj2"],
    ["Verhit de olie in de gietijzeren pan op hoog vuur. Bak kip en frijoles samen ± 5 min, tot alles heet is.",""],
    ["Maak de guacamole met 2 avocado's: zie het recept Guacamole.",""],
    ["Baba ganoush: gril de aubergines, haal het vel eraf en prak ze met tahini, een beetje pindakaas, een scheutje olijfolie, limoensap en een klein beetje water.",""],
    ["Bak de tortilla's even in de gietijzeren pan, ± 20 seconden per kant.",""],
    ["Vullen: smeer de tortilla in met baba ganoush of crème fraîche. Dan een laagje frijoles, de kip, guacamole, een beetje jalapeño en brokjes feta. Knijp er een partje limoen over en rol op.","faj3"]
  ],
  tip:"Liever kipfilet? Neem 600 g en kook hem ± 15 min, tot hij vanbinnen niet meer roze is. Wendy had te weinig kip en legde er een bevroren kipfilet bij: pan van het vuur, ± 20 min laten ontdooien in de hete bouillon, dan weer aan de kook tot hij helemaal gaar is. De bouillon die over is: perfecte basis voor soep of je rijst. Kip de dag ervoor gekookt? Snel laten afkoelen, in de koelkast bewaren en de volgende dag door en door verhitten. Wendy's tip: koop genoeg limoenen (4), en de volgende keer neemt ze alleen zwarte bonen. Mexicaanse kaas niet te krijgen? Neem feta of witte kaas.",
  check:["Hoeveelheden zijn geschat uit de video's. Wendy, wat zit er in jouw kruidenzakjes? Hoeveelheid geschat (water, olie).","Bouillon: Wendy noemt geen ui in het kookwater. Ui laten staan, klopt dat?","Na het plukken: 'een klontje blubenten erin' (onverstaanbaar, boter?). Alleen olijfolie en bouillon overgenomen.","Frijoles: 'een kwart groen en een kwart rode' peper. Zijn dat pepers of paprika's?","Baba ganoush: in video 1 met knoflook en koriander, in video 2 zonder knoflook ('een beetje bitter'). De versie van video 2 aangehouden. 'Een lepel van dit': tahini?"]
},
{
  id:"tacotubs", t:"Wendy's camper-tacotubs", land:"mx", van:"Wendy", p:4, tijd:"45 min", prijs:2, top:true,
  intro:"Krokante mini taco-bakjes met kruidig kipgehakt, een warme salsa van paprika en tomaatjes, kaas, jalapeño en verse guacamole. Gemaakt op twee pitten in de camper. Smullen!",
  tags:["kip","kipgehakt","avocado","paprika","tomaat","ui","knoflook","koriander","limoen","kaas","sla"],
  ing:["20||mini taco tubs","600|g|kipgehakt","1|zakje|kruidenmix voor burrito's of taco's","2||verse jalapeño-pepers, in ringetjes","4|el|olijfolie","2||rode uien, in blokjes","3||teentjes knoflook, fijngehakt","3||paprika's (groen, geel en oranje), in blokjes","250|g|snoeptomaatjes, in vieren","1|bos|verse koriander","0,5||ijsbergsla, losse blaadjes","150|g|jong belegen kaas, in stukjes","100|g|ingemaakte jalapeño-ringen (uit een pot)","3||rijpe avocado's","1||limoen","1|zakje|guacamole-dipmix (mild)","||zwarte peper"],
  gear:["grote koekenpan of wok","snijplank en mes","2 kommen","vork om te prakken"],
  steps:[
    ["Guacamole: prak de avocado's met een vork. Roer er 2 el rode ui, 1 teentje knoflook, een handje gehakte koriander, wat jalapeño, het sap van de limoen en de dipmix door. Peper erover, afdekken en apart zetten.",""],
    ["Meng het kipgehakt met de kruidenmix en de rest van de verse jalapeño. Laat 10 minuten staan.",""],
    ["Salsa: verhit 2 el olijfolie op middelhoog vuur. Bak de rest van de ui, de knoflook en de paprika 5 minuten. Tomaatjes erbij, nog 2 minuten. Koriander erdoor en over in een kom.",""],
    ["Bak het kipgehakt in dezelfde pan met 1 el olie op hoog vuur, 8–10 minuten. Roer het los tot het bruin en krokant is en vanbinnen niet meer roze. Over in een kom.",""],
    ["Veeg de pan schoon, 1 el olie erin. Leg de taco tubs erin en verwarm ze 1–2 minuten op middelhoog vuur tot ze warm en krokant zijn.",""],
    ["Leg in elk bakje een paar stukjes kaas en een ingemaakte jalapeño-ring. Laat de kaas 1 minuut smelten.",""],
    ["Leg er een blaadje ijsbergsla in.",""],
    ["Schep het kipgehakt erop en daarna de warme salsa.",""],
    ["Een flinke lepel guacamole erop en meteen opeten, dan blijven ze krokant.",""]
  ],
  tip:"Grote eters: reken op 5 bakjes per persoon. Geen camper? Warm de taco tubs dan 3–4 minuten op in de oven op 180 °C. Kruidenmix en dipmix zijn al zout: zout er niets meer bij.",
  check:["Nieuw recept, opgeschreven uit Wendy's foto's van 19 december 2026. Hoeveelheden voor 4 grote eters zijn ingeschat door de chef."]
},
{
  id:"huevos-rancheros", t:"Huevos rancheros", land:"mx", p:1, tijd:"25 min", prijs:1,
  intro:"Het boerenontbijt van Mexico: gebakken eieren op een krokant gebakken maïstortilla, met een warme pittige tomatensaus (salsa ranchera). Dit recept is voor 1 persoon met 2 eieren. Voor meer mensen: alles keer het aantal personen.",
  tags:["ei","tomaat","ui","knoflook","peper","tortilla","bonen","avocado","koriander"],
  ing:["2||eieren","2||maïstortilla's (klein, 15 cm)","2||rijpe tomaten (of 200 g tomatenblokjes uit blik)","0,25||witte ui","1||teentje knoflook","0,5||jalapeño of andere groene peper","2|el|zonnebloemolie","||zout","3|el|refried beans of geprakte bruine bonen","20|g|queso fresco (of milde feta)","0,25||avocado, in plakjes","1|hand|verse koriander"],
  gear:["koekenpan","steelpannetje","staafmixer of blender","vork"],
  steps:[
    ["Salsa ranchera: rooster de tomaten, ui, knoflook en peper 8–10 minuten in een droge pan tot ze zwarte plekjes hebben. Draai ze af en toe om.",""],
    ["Mix alles fijn met de staafmixer. Laat er een paar stukjes in, dat hoort zo.",""],
    ["Verhit 1 tl olie in het steelpannetje. Giet de salsa erin (pas op, het spat) en laat 5 minuten zacht pruttelen. Zout naar smaak.",""],
    ["Warm de bonen op in een pannetje met een scheutje water, roer tot ze smeuïg zijn.",""],
    ["Bak de maïstortilla's in 1 el olie op middelhoog vuur, ± 10 seconden per kant: warm en net stevig, niet hard. Op je bord.",""],
    ["Bak de eieren in de rest van de olie, 3–4 minuten, tot het wit helemaal gestold is en de dooier nog zacht.",""],
    ["Leg op elke tortilla een ei. Schep er flink salsa ranchera overheen, laat de dooier vrij.",""],
    ["Bonen ernaast, verkruimelde kaas, avocado en koriander erover. Meteen eten.",""]
  ],
  tip:"Origineel versus Nederland: queso fresco vind je hier bijna niet, milde feta of jonge geitenkaas komt dichtbij. Een serrano-peper vervang je door jalapeño (zit in de pepermix van de supermarkt). Echte maïstortilla's (100% maïs) koop je bij de toko of in de wereldkeuken-schappen; tarwetortilla's kan ook, maar zijn minder authentiek. Wendy eet hem ook op geroosterd brood: ook heerlijk.",
  check:["Recept opgezocht volgens de traditionele Mexicaanse manier (gebakken maïstortilla, gebakken eieren, salsa ranchera, bonen erbij). Vervangers voor Nederlandse winkels in de tip."]
},
{
  id:"fajita-pastaschotel", t:"Fajita-pastaschotel met kip uit de oven", land:"pasta", p:4, tijd:"65 min", prijs:2, tiktok:true,
  bron:"Fitness-kok (korte kookvideo)",
  intro:"Alles ongekookt in één ovenschaal: pasta, kip, paprika en een romige tomaten-fajitasaus. De pasta gaart in de saus, dus je hebt maar één schaal af te wassen. Eiwitrijk en vullend, ± 550 kcal per portie. Je hebt hiervoor een oven nodig. Gevonden op TikTok bij een fitness-kok.",
  tags:["kip","pasta","paprika","ui","tomaat","roomkaas","mozzarella","oven"],
  ing:["200|g|droge pasta (fusilli of penne)","650|g|kipfilet","1||ui","2||paprika's (rood en groen)","200|g|light roomkaas","4|tl|knoflookpasta (of 4 teentjes knoflook, geperst)","1|zakje|fajita-kruidenmix (± 30 g)","1|blik|tomatenblokjes (400 g)","100|ml|water","||zout","||zwarte peper","80|g|geraspte mozzarella"],
  gear:["oven","grote ovenschaal","aluminiumfolie","snijplank en mes"],
  steps:[
    ["Verwarm de oven voor op 190 °C (hetelucht 170 °C).",""],
    ["Snijd de kipfilet in blokjes van ± 2 cm.",""],
    ["Snipper de ui.",""],
    ["Snijd de paprika's in kleine blokjes.",""],
    ["Doe de droge pasta in de ovenschaal.",""],
    ["Leg de kip, ui en paprika erop.",""],
    ["Schep de roomkaas, knoflook, fajitakruiden en tomatenblokjes erbij. Strooi er wat zout en peper over.",""],
    ["Spoel het lege tomatenblik om met de 100 ml water en giet dat ook in de schaal.",""],
    ["Roer alles heel goed door, zodat alle pasta onder de saus zit.",""],
    ["Strooi de mozzarella er gelijkmatig over.",""],
    ["Dek de schaal goed af met aluminiumfolie.",""],
    ["Bak 45 minuten in de oven.",""],
    ["Haal de folie eraf en bak nog 5 minuten, tot de kaas gesmolten en goudbruin is.",""],
    ["Check de kip: snijd een groot stuk open. Het moet van binnen wit zijn en niet meer roze. Nog roze? Nog 5 minuten terug in de oven.",""],
    ["Laat de schaal 5–10 minuten rusten. De saus wordt dan dikker en de pasta trekt alles op.",""]
  ],
  tip:"Grote eters: neem 300 g pasta en giet er 150 ml extra water bij, anders blijft de pasta hard. Light roomkaas = bijvoorbeeld Philadelphia Light of huismerk 'light roomkaas naturel'. Geen fajitamix? Meng 2 tl paprikapoeder, 1 tl komijn, 1 tl knoflookpoeder, ½ tl chilipoeder en ½ tl zout. De kruidenmix is al zout: wees zuinig met extra zout.",
  check:["Opgeschreven uit Wendy's screenshots van een korte kookvideo (fitness-kok, 4 porties, 551 kcal). Eigen woorden, °C en NL-producten.","Hoeveelheid geschat voor de 'grote eters'-variant in de tip."]
},
{
  id:"carbonara-romeins", t:"Echte Romeinse carbonara", land:"pasta", p:4, tijd:"25 min", prijs:2, tiktok:true,
  bron:"Chef Mauro Bortignon (Borti Pasta Bar)",
  intro:"Carbonara zoals ze hem in Rome maken: zonder room. De romige saus komt alleen van eidooier, pecorino, een beetje Parmezaanse kaas en pastawater, met knapperig gebakken guanciale en flink zwarte peper. Gevonden op TikTok bij chef Mauro Bortignon van Borti Pasta Bar in Miami (bortipasta.com).",
  tags:["pasta","spaghetti","ei","kaas","pecorino","spek","guanciale","peper"],
  ing:["500|g|spaghetti (of rigatoni)","200|g|guanciale (of pancetta), in reepjes","6||eidooiers","2||hele eieren","80|g|Pecorino Romano, fijn geraspt","30|g|Parmigiano Reggiano, fijn geraspt","2|tl|zwarte peper, grof gemalen","||zout (voor het kookwater)"],
  gear:["grote pastapan","grote koekenpan","kom","garde of vork","rasp","kopje (voor pastawater)"],
  steps:[
    ["Zet een grote pan water op. Als het kookt: doe er een flinke schep zout in (minder dan normaal, de kaas en het spek zijn al zout).",""],
    ["Doe de eidooiers en hele eieren in een kom.",""],
    ["Klop de Pecorino en Parmigiano erdoor tot een dikke pasta.",""],
    ["Rooster de zwarte peper 30 seconden in de droge koekenpan, tot hij gaat geuren. Schep de helft door het eimengsel.",""],
    ["Leg de guanciale in de koude koekenpan. Zet het vuur middelhoog.",""],
    ["Bak de guanciale 8–10 minuten, tot het vet eruit loopt en de reepjes goudbruin en knapperig zijn.",""],
    ["Zet het vuur onder de koekenpan uit. Laat het vet in de pan zitten.",""],
    ["Kook de pasta 1 minuut korter dan op het pak staat.",""],
    ["Schep een kopje kookwater uit de pan voordat je afgiet.",""],
    ["Doe de pasta met een tang direct in de koekenpan met guanciale en vet. Hussel goed.",""],
    ["Laat de pan 1 minuut afkoelen, van het vuur af. Dit is belangrijk: anders wordt het ei roerei.",""],
    ["Roer 2–3 eetlepels kookwater door het eimengsel.",""],
    ["Giet het eimengsel over de pasta en roer en schud snel door elkaar.",""],
    ["Voeg scheutjes kookwater toe tot de saus glanzend en romig is. Het ei bindt door de warmte van de pasta, van het vuur af.",""],
    ["Verdeel over borden, strooi de rest van de peper en wat extra Pecorino erover. Eet direct op.",""]
  ],
  tip:"Guanciale (gedroogde varkenswang) vind je bij Italiaanse delicatessenzaken of online. Niet te vinden? Neem pancetta in blokjes of reepjes, of als het moet ontbijtspek in reepjes. Pecorino Romano heeft de AH en Jumbo vaak bij de kaas; anders alleen Parmigiano gebruiken. Wordt de saus te dik: scheutje kookwater erbij. Te dun: even blijven roeren, hij dikt vanzelf in. Nooit room, nooit knoflook: dat is de Romeinse regel.",
  check:["Het bijschrift noemt alleen de ingrediënten (eieren, Pecorino, Parmigiano, guanciale, peper, pastawater). Werkwijze volgens de klassieke Romeinse methode.","Hoeveelheid geschat voor 4 grote eters."]
},
{
  id:"hoisin-knoflooknoedels", t:"Knapperige hoisin-knoflooknoedels", land:"wereld", p:4, tijd:"20 min", prijs:1, tiktok:true,
  bron:"Hetty McKinnon / NYT Cooking",
  intro:"Snelle noedels met een zoet-zoute hoisin-sojasaus, veel knoflook en lente-ui. Je laat ze even met rust in de pan, zodat de onderkant knapperig wordt. Dit recept stond in de top 50 recepten van 2025 van NYT Cooking. Gevonden in een korte kookvideo: een recept van Hetty McKinnon voor NYT Cooking.",
  tags:["noedels","hoisin","soja","knoflook","lente-ui","sesam","vegetarisch"],
  ing:["400|g|gedroogde tarwe- of eiernoedels","4|el|hoisinsaus (± 60 ml)","2|el|sojasaus","1|el|sesamolie","2|tl|honing of ahornsiroop","2|el|zonnebloemolie","6||teentjes knoflook, fijngehakt","6||lente-uitjes","4|el|geroosterd sesamzaad","||zout","||peper"],
  gear:["grote pan","vergiet","grote koekenpan of wok","klein kommetje"],
  steps:[
    ["Snijd de lente-uitjes in ringetjes. Houd het witte en het groene deel apart.",""],
    ["Kook de noedels in water met zout tot ze net gaar zijn (beetgaar).",""],
    ["Giet af en spoel ze koud onder de kraan. Laat goed uitlekken.",""],
    ["Roer in het kommetje de hoisin, sojasaus, sesamolie en honing door elkaar.",""],
    ["Verhit de olie in de grote koekenpan op middelhoog vuur.",""],
    ["Bak de knoflook en het wit van de lente-ui ± 1 minuut, tot het lekker ruikt. Niet bruin laten worden.",""],
    ["Giet direct de saus erbij.",""],
    ["Doe de noedels erbij en schep om tot alles bedekt is.",""],
    ["Druk de noedels plat en laat ze 2–3 minuten met rust, tot de onderkant knapperig is.",""],
    ["Proef en breng op smaak met zout en peper.",""],
    ["Strooi het sesamzaad en het groen van de lente-ui erover. Meteen eten.",""]
  ],
  tip:"Hoisinsaus vind je bij elke supermarkt in het Aziatische schap of bij de toko. Mie-noedels uit de supermarkt werken prima. Grote eters: neem 500 g noedels en maak 1,5 keer de saus. Lekker met een gebakken ei of wokgroente erbij. Sesamzaad zelf roosteren: 2 minuten in een droge pan.",
  check:["Opgeschreven uit Wendy's screenshots (Hetty McKinnon / NYT Cooking). Oz en cups omgerekend naar gram en lepels, in eigen woorden."]
},
{
  id:"toum", t:"Toum: Libanese knoflooksaus", land:"wereld", p:8, tijd:"20 min", prijs:1, tiktok:true,
  bron:"Chef Mike (YouTube)",
  intro:"Spierwitte, luchtige knoflooksaus uit Libanon, stevig als mayonaise maar zonder ei. Het geheim is een lepel gekookte aardappel, daardoor schift de saus niet zo snel. Lekker bij kip, shoarma, gegrilde groente en brood. Dit recept maakt ± 1 pot (350 ml). Gevonden op TikTok bij Chef Mike.",
  tags:["knoflook","saus","aardappel","olie","vegetarisch","vegan","glutenvrij"],
  ing:["150|g|gepelde knoflook (± 4 bollen, 1 beker vol)","1|el|gekookte aardappel zonder schil (flinke schep)","240|ml|milde olijfolie (of zonnebloemolie)","1|snuf|zout"],
  gear:["keukenmachine (foodprocessor)","maatbeker met tuit","spatel","schone pot met deksel"],
  steps:[
    ["Kook een klein stukje aardappel gaar en laat het afkoelen. Pel het.",""],
    ["Doe de knoflook en het zout in de keukenmachine.",""],
    ["Pulseer tot de knoflook heel fijn gehakt is. Schraap de wand af met de spatel.",""],
    ["Zet de machine uit en doe de gekookte aardappel erbij.",""],
    ["Draai tot het een romige pasta is.",""],
    ["Laat de machine draaien en giet de olie er heel langzaam bij, in een dun straaltje. Dit duurt een paar minuten: niet haasten, anders schift de saus.",""],
    ["Laat daarna nog ± 5 minuten doordraaien, tot de saus wit, glad en luchtig is.",""],
    ["Schep in een schone pot en zet in de koelkast, of serveer direct.",""]
  ],
  tip:"Gebruik milde (lichte) olijfolie of zonnebloemolie, geen extra vierge: die wordt bitter in de machine. Kant-en-klaar gepelde knoflook (zakje bij de AH, Lidl of Turkse winkel) scheelt heel veel pelwerk. Haal groene kiemen uit de teentjes, die maken de saus scherp. Schift de saus toch? Doe 1 el ijswater of een extra lepel aardappel in een schone machine en giet de geschifte saus er langzaam bij. In een afgesloten pot tot 1 maand houdbaar in de koelkast.",
  check:["Opgeschreven uit Wendy's screenshots (Chef Mike). Cups omgerekend: 1 cup knoflook ≈ 150 g, 1 cup olie = 240 ml."]
},
{
  id:"linguine-pomodoro", t:"Linguine pomodoro (de favoriet van Frank Sinatra)", land:"pasta", p:4, tijd:"25 min", prijs:1, tiktok:true,
  bron:"Detroit-kok (YouTube Shorts)",
  intro:"Simpele, frisse pasta met kerstomaatjes die je in olie en boter laat openploffen, met knoflook, basilicum en een vleugje chili. Het zou de lievelingspasta van Frank Sinatra zijn geweest. Gevonden op TikTok bij Chef Mike.",
  tags:["pasta","linguine","tomaat","ui","knoflook","basilicum","peterselie","kaas","vegetarisch"],
  ing:["500|g|linguine","500|g|kerstomaatjes","1||ui","3||teentjes knoflook","3|el|olijfolie (+ extra om te besprenkelen)","20|g|roomboter","0,5|tl|chilivlokken","1|hand|verse basilicum","1|hand|verse platte peterselie, gehakt","50|g|Parmigiano Reggiano, vers geraspt","||zout","||zwarte peper"],
  gear:["grote pastapan","grote hapjespan of koekenpan","kopje (voor pastawater)","rasp"],
  steps:[
    ["Zet een grote pan water met flink zout op het vuur.",""],
    ["Was de tomaatjes en snijd ze doormidden.",""],
    ["Snipper de ui heel fijn.",""],
    ["Hak de knoflook fijn.",""],
    ["Kook de linguine tot hij net beetgaar is.",""],
    ["Schep voor het afgieten 120 ml kookwater uit de pan.",""],
    ["Verhit intussen de olijfolie en boter in de hapjespan op middelhoog vuur.",""],
    ["Doe de ui, knoflook en tomaatjes erin en zet het vuur iets hoger.",""],
    ["Strooi er zout, peper en chilivlokken over.",""],
    ["Leg de basilicumblaadjes erop.",""],
    ["Schud en bak ± 2 minuten.",""],
    ["Druk een deel van de tomaatjes plat met de achterkant van een lepel.",""],
    ["Giet het kookwater erbij en laat 3–5 minuten zacht pruttelen.",""],
    ["Doe de linguine en peterselie in de pan en hussel tot alles bedekt is.",""],
    ["Rasp de Parmigiano erover, sprenkel er nog wat olijfolie over en eet meteen.",""]
  ],
  tip:"Parmigiano Reggiano kan ook vervangen worden door Grana Padano (goedkoper). Geen kerstomaatjes in de winter? Snoeptomaatjes of een blik cherrytomaten uit blik werken ook. Spaghetti in plaats van linguine is prima.",
  check:["Opgeschreven uit Wendy's screenshots. Het bijschrift geeft geen hoeveelheden: hoeveelheid geschat voor 4 grote eters. ½ cup pastawater = 120 ml."]
},
{
  id:"stoofvlees-friet", t:"Vlaams stoofvlees met friet", land:"nl", p:4, tijd:"3,5 uur", prijs:2, tiktok:true,
  bron:"Nederlandse kok (social media)",
  intro:"Mals rundvlees dat uren zachtjes stooft in donker Belgisch bier, met ontbijtkoek en mosterd die de saus dik en zoet-zuur maken. Met friet, mayonaise en bieslook: echt Vlaams comfortfood. Gevonden op TikTok bij een Nederlandse kok; de ingrediënten zijn van hem, de werkwijze is de klassieke Vlaamse manier.",
  tags:["rundvlees","stoofvlees","bier","ui","knoflook","ontbijtkoek","mosterd","friet","aardappel"],
  ing:["1|kg|runderriblappen","2|el|bloem","3||grote uien","4||teentjes knoflook","500|ml|Belgisch donker bier (bijv. Westmalle Dubbel, Leffe Bruin of Grimbergen Dubbel)","500|ml|runderbouillon","3||laurierblaadjes","2||kruidnagels","4||takjes tijm","1|el|Dijonmosterd","2|plakken|ontbijtkoek","3|el|appelstroop","2|el|roomboter","||zout en peper","1|scheutje|azijn (optioneel)","1|kg|frietaardappelen of ovenfriet","||mayonaise","1|bosje|verse bieslook"],
  gear:["grote braadpan (gietijzer) met deksel","snijplank en mes","keukenpapier","oven of friteuse (voor de friet)"],
  steps:[
    ["Dep het vlees droog met keukenpapier.",""],
    ["Snijd het in grote blokken van ± 4 cm.",""],
    ["Bestrooi met zout en peper.",""],
    ["Bestuif het vlees met de bloem en schud het overtollige eraf.",""],
    ["Snijd de uien in halve ringen en hak de knoflook fijn.",""],
    ["Smelt 1 el boter in de braadpan op hoog vuur.",""],
    ["Bak het vlees in 2 of 3 porties rondom bruin. Niet te veel tegelijk, anders gaat het koken in plaats van bakken. Schep op een bord.",""],
    ["Doe de rest van de boter in de pan en zet het vuur middelhoog.",""],
    ["Bak de uien 10 minuten, tot ze zacht en lichtbruin zijn.",""],
    ["Bak de knoflook 1 minuut mee.",""],
    ["Doe het vlees terug in de pan.",""],
    ["Giet het bier erbij en schraap met een houten lepel de aanbaksels los.",""],
    ["Giet de bouillon erbij.",""],
    ["Leg de laurier, kruidnagels en tijm erin.",""],
    ["Besmeer de plakken ontbijtkoek met mosterd en leg ze bovenop. Niet doorroeren.",""],
    ["Breng aan de kook, doe het deksel erop en zet het vuur zo laag mogelijk.",""],
    ["Laat 2,5–3 uur zachtjes stoven. Roer af en toe. Het vlees is klaar als het uit elkaar valt met een vork.",""],
    ["Vis de laurier, tijmsteeltjes en kruidnagels eruit.",""],
    ["Roer de appelstroop erdoor. De ontbijtkoek valt nu uit elkaar en maakt de saus dik.",""],
    ["Proef. Op smaak brengen met zout, peper en eventueel een piepklein scheutje azijn.",""],
    ["Maak intussen de friet: ovenfriet volgens de verpakking, of verse friet 2 keer frituren (eerst 5 min op 160 °C, laten afkoelen, dan 2–3 min op 180 °C tot goudbruin).",""],
    ["Bestrooi de friet met zout. Serveer met het stoofvlees, mayonaise en fijngeknipte bieslook.",""]
  ],
  tip:"Runderriblappen of sukadelappen zijn het lekkerst, want ze worden heel mals. Geen Belgisch bier? Elk donker bokbier werkt ook. Kan ook in de oven: met deksel 3 uur op 150 °C. Stoofvlees is de volgende dag nog lekkerder: maak het een dag van tevoren. Grote eters: neem 1,5 kg friet.",
  check:["Ingrediënten voor 4 personen van Wendy's screenshot. De werkwijze is de klassieke Vlaamse stoofvlees-methode, in eigen woorden opgeschreven."]
},
{
  id:"tabouleh", t:"Tabouleh van mama", land:"wereld", p:4, tijd:"30 min (+ drogen)", prijs:1, tiktok:true,
  bron:"Detroit-kok (YouTube Shorts)",
  intro:"Echte Libanese tabouleh is vooral een peterseliesalade, met maar een klein beetje bulgur. Fris door citroen, zoetzuur door granaatappelmelasse en met een vleugje gedroogde munt. Dit is het recept van de oma van de kok. Gevonden op TikTok bij een kok uit Detroit.",
  tags:["peterselie","bulgur","tomaat","ui","lente-ui","citroen","munt","salade","vegetarisch","vegan"],
  ing:["4|bossen|platte peterselie (± 200 g)","1||gele ui","4||tomaten","4||lente-uitjes","50|g|fijne bulgur","2||citroenen (sap)","6|el|olijfolie","1|el|granaatappelmelasse","1|tl|gedroogde munt","1|tl|zout"],
  gear:["grote kom","vergiet of fijne zeef","scherp groot mes","snijplank","schone theedoek of slacentrifuge"],
  steps:[
    ["Was de peterselie heel goed in koud water.",""],
    ["Laat de peterselie helemaal droog worden: een paar uur of een nacht op een theedoek. Natte peterselie maakt een waterige salade.",""],
    ["Snijd de ui in heel kleine blokjes.",""],
    ["Snijd de tomaten in heel kleine blokjes.",""],
    ["Snijd de lente-uitjes in dunne ringetjes.",""],
    ["Pluk de blaadjes van de peterselie. Gooi de dikke stelen weg.",""],
    ["Rol de blaadjes tot een stevig bundeltje en snijd ze superfijn. Dit duurt even, neem de tijd.",""],
    ["Doe de bulgur in een zeef en spoel 1–2 minuten onder de koude kraan. Laat goed uitlekken.",""],
    ["Doe peterselie, ui, tomaat en lente-ui in de grote kom.",""],
    ["Strooi er zout en gedroogde munt over en pers de citroenen erboven uit.",""],
    ["Voeg de bulgur toe, zoveel als je lekker vindt.",""],
    ["Giet de olijfolie en granaatappelmelasse erover.",""],
    ["Schep alles voorzichtig om met schone handen (of handschoenen), tot het goed gemengd is. Meteen serveren.",""]
  ],
  tip:"Granaatappelmelasse (nar ekşisi) koop je bij de Turkse of Marokkaanse winkel. Geen melasse? Neem 1 el balsamico met ½ tl honing. Fijne bulgur heet bij de Turkse winkel 'köftelik bulgur'; grove bulgur kan ook, laat die dan 10 minuten wellen in heet water. De bulgur hoeft niet gekookt: hij wordt zacht van het citroen- en tomatensap. Lekker bij toum, kip of falafel.",
  check:["Opgeschreven uit Wendy's screenshots. Het bijschrift geeft geen hoeveelheden: hoeveelheid geschat voor 4 grote eters."]
},
{
  id:"linzensalade-rodekool", t:"Franse linzensalade met rode kool", land:"soep", p:4, tijd:"35 min", prijs:1, tiktok:true,
  bron:"Chef Mike (@cheifmike4, TikTok)", link:"https://www.tiktok.com/@cheifmike4/video/7716000485517413650",
  intro:"Een stevige, kleurrijke salade van groene linzen met knapperige rode kool, wortel en rode ui in een frisse mosterd-honingdressing. De warme linzen zuigen de dressing op. Lekker als lunch of als bijgerecht. Gevonden op TikTok bij een kok uit Detroit.",
  tags:["linzen","rode kool","wortel","rode ui","mosterd","honing","koriander","salade","vegetarisch"],
  ing:["300|g|groene linzen (Puy-linzen)","2||laurierblaadjes","3||teentjes knoflook, gekneusd","1|hand|verse koriander","300|g|rode kool (± ¼ kool)","2||wortels","1||rode ui","3|el|rodewijnazijn","6|el|olijfolie","1|el|Dijonmosterd","1|el|honing","||zout","||zwarte peper"],
  gear:["grote pan","vergiet","grote kom","garde of vork","rasp of scherp mes"],
  steps:[
    ["Spoel de linzen goed af in een vergiet.",""],
    ["Doe ze in de pan met ruim koud water.",""],
    ["Voeg de laurier, knoflook en een paar takjes koriander toe.",""],
    ["Breng aan de kook en laat 20–25 minuten zacht koken, tot de linzen zacht zijn maar niet uit elkaar vallen.",""],
    ["Klop intussen in de grote kom de mosterd, honing, azijn, zout en peper door elkaar.",""],
    ["Klop de olijfolie erdoor tot een gebonden dressing.",""],
    ["Snijd de rode ui in dunne ringen.",""],
    ["Snijd de wortels in dunne reepjes of rasp ze grof.",""],
    ["Snijd de rode kool in heel dunne reepjes.",""],
    ["Doe de groente in de kom en schep goed om met de dressing.",""],
    ["Giet de linzen af. Vis de laurier, knoflook en koriander eruit.",""],
    ["Doe de warme linzen bij de groente en schep voorzichtig om.",""],
    ["Proef en breng op smaak met zout en peper. Strooi er wat verse koriander over.",""]
  ],
  fcap:"Ik had geen groene linzen en probeerde het met rode linzen. Niet doen: die worden papperig en dat is echt niet lekker. Neem alleen groene linzen. Ik deed ook in één keer alle dressing erdoor, en dat was te veel. Doe dus eerst de helft, proef, en voeg pas daarna meer toe.",
  tip:"Gebruik echt alleen groene linzen. Rode linzen worden papperig en dan is de salade niet lekker. Puy-linzen (Franse groene linzen) houden hun vorm het best; je vindt ze bij AH, Jumbo of de natuurwinkel. Gewone groene of bruine linzen kunnen ook, kook ze dan korter en blijf proeven. Snel? Neem 2 potten gekookte groene linzen (uitgelekt). Geen koriander? Neem peterselie. Zout de linzen pas na het koken, anders blijven ze hard. Blijft 2–3 dagen goed in de koelkast.",
  check:["Opgeschreven uit Wendy's screenshots. Het bijschrift geeft geen hoeveelheden: hoeveelheid geschat voor 4 grote eters."]
},
{
  id:"cowboy-candy", t:"Cowboy candy: gekonfijte jalapeño's met perzik", land:"wereld", p:8, tijd:"20 min", prijs:1, tiktok:true,
  bron:"Chef Mike (YouTube)",
  intro:"Zoet, zuur en pittig tegelijk: jalapeño-ringetjes en perzik gekonfijt in een siroop van bruine suiker en appelazijn. Heerlijk op een burger, op toast met roomkaas, bij kaas of bij gegrild vlees. Dit recept maakt ± 1 grote pot. Gevonden op TikTok bij Chef Mike.",
  tags:["jalapeño","peper","perzik","suiker","azijn","inmaak","vegetarisch","vegan","glutenvrij"],
  ing:["250|g|jalapeño's (± 12 stuks)","2||rijpe perziken (of 1 blikje perziken op sap, uitgelekt)","400|g|lichtbruine basterdsuiker","240|ml|appelazijn","1|tl|inmaakkruiden (zie tip)","1|snuf|zout"],
  gear:["steelpan","snijplank en mes","huishoudhandschoenen","schone hittebestendige pot met deksel (± 750 ml)"],
  steps:[
    ["Trek handschoenen aan: jalapeño's prikken in je huid en ogen.",""],
    ["Was de jalapeño's en de perziken.",""],
    ["Snijd de jalapeño's in dunne ringetjes. Steeltjes weg.",""],
    ["Snijd de perziken in kleine stukjes. Pit weg.",""],
    ["Doe de suiker, appelazijn, inmaakkruiden en het zout in de steelpan.",""],
    ["Breng op middelhoog vuur aan de kook en roer tot de suiker is opgelost, ± 3 minuten.",""],
    ["Doe de jalapeño's en perzik erbij en roer.",""],
    ["Laat 4–5 minuten zachtjes pruttelen.",""],
    ["Haal de pan van het vuur en schep alles met de siroop in de schone pot.",""],
    ["Laat afkoelen tot kamertemperatuur.",""],
    ["Doe het deksel erop en zet de pot in de koelkast.",""]
  ],
  tip:"Inmaakkruiden (pickling spice) zijn hier lastig te vinden. Maak het zelf: ½ tl mosterdzaad, 5 zwarte peperkorrels, 1 laurierblaadje (verkruimeld), eventueel 1 kruidnagel. Jalapeño's vind je in de pepermix van de supermarkt, bij de Turkse winkel of de toko. Minder pittig? Haal de zaadjes eruit. Dit is géén houdbare inmaak voor in de kast: altijd in de koelkast bewaren en binnen ± 3 weken opeten, met een schone lepel.",
  check:["Opgeschreven uit Wendy's screenshots (Chef Mike). Cups omgerekend: 2 cups bruine suiker ≈ 400 g, 1 cup azijn = 240 ml. Hoeveelheid geschat voor jalapeño's en perziken (staat niet in het bijschrift)."]
},
{
  id:"gr-butter-chicken", t:"Butter chicken van Gordon Ramsay", land:"wereld", p:4, tijd:"1 uur (+ 3–4 uur marineren)", prijs:2,
  bron:"Gordon Ramsay (Gordon's Great Escape)",
  intro:"Gordon Ramsay maakte deze versie van de Indiase klassieker in zijn tv-serie Gordon's Great Escape. De kip marineert eerst in citroen en yoghurt met specerijen, gaat dan even de oven in en komt daarna in een romige tomaat-botersaus.",
  tags:["kip","kippendijen","yoghurt","garam masala","tomaat","room","boter","indiaas","glutenvrij"],
  ing:["800|g|kippendijfilets zonder vel","2||teentjes knoflook, geperst (marinade)","2|cm|verse gember, fijn geraspt (marinade)","0,5|tl|fijn zeezout","0,5|tl|chilipoeder (heet)","1,5|el|citroensap (marinade)","75|ml|volle yoghurt","0,5|tl|garam masala (marinade)","0,5|tl|kurkuma (marinade)","1|tl|gemalen komijn","2|el|zonnebloemolie (om te bestrijken)","1,5|el|ghee of gesmolten ongezouten roomboter","2||teentjes knoflook, fijngehakt (saus)","2|cm|verse gember, fijngehakt (saus)","1||kardemompeul","2||kruidnagels","1|tl|gemalen koriander","1|tl|garam masala (saus)","1|tl|kurkuma (saus)","1|tl|chilipoeder (heet), of naar smaak (saus)","275|ml|passata (gezeefde tomaten)","1|el|citroensap (saus)","40|g|ongezouten roomboter","100|ml|slagroom","1|el|verse koriander, gehakt"],
  gear:["2 kommen","vershoudfolie","bakplaat met ovenrooster","oven","kwastje","hapjespan of wok","vijzel of mes (voor de kardemom)","vleesthermometer (handig)"],
  steps:[
    ["Snijd de kip in stukken van 3–4 cm.",""],
    ["Doe de kip in een kom met de knoflook, gember, zout, chilipoeder en citroensap van de marinade.",""],
    ["Meng goed. Dek af met folie en zet 30 minuten in de koelkast.",""],
    ["Roer in een andere kom de yoghurt met de garam masala, kurkuma en komijn van de marinade.",""],
    ["Schep de yoghurt door de kip, tot elk stuk bedekt is.",""],
    ["Dek weer af. Zet 3–4 uur in de koelkast.",""],
    ["Verwarm de oven voor op 180 °C (hetelucht 160 °C).",""],
    ["Leg de kipstukken op het rooster boven de bakplaat. Bak 8–10 minuten.",""],
    ["Bestrijk de kip met een beetje olie en draai de stukken om.",""],
    ["Bak nog 10–12 minuten, tot de kip net gaar is: binnenin niet meer roze, het vocht helder (74 °C).",""],
    ["Kneus de kardemompeul, zodat de zaadjes eruit kunnen.",""],
    ["Verhit de ghee of boter in de hapjespan op middelhoog vuur.",""],
    ["Bak de knoflook en gember van de saus ± 1 minuut.",""],
    ["Voeg kardemom, kruidnagels, koriander, garam masala, kurkuma en chilipoeder toe.",""],
    ["Roerbak 1–2 minuten, tot het lekker gaat geuren. Laat niet aanbranden.",""],
    ["Roer de passata en het citroensap erdoor. Laat 2 minuten pruttelen.",""],
    ["Schep de kip door de saus.",""],
    ["Voeg de boter en slagroom toe. Blijf roeren tot de boter gesmolten is en de saus glad.",""],
    ["Proef. Voeg zo nodig zout of chili toe.",""],
    ["Schep in een warme schaal en strooi de koriander erover.",""]
  ],
  tip:"Lekker met basmatirijst of naan. Vis de kruidnagels eruit voor je opdient. Minder pittig? Gebruik zoete paprikapoeder in plaats van de helft van het chilipoeder.",
  check:["Eigen Nederlandse versie (grammen, °C, NL-supermarkt) van het recept van Gordon Ramsay.","'Tomato purée' (275 ml) is hier passata: zoveel tomatenpuree uit een blikje zou te sterk zijn."]
},
{
  id:"gr-lamskofta", t:"Lamskofta's met munt-yoghurtdip", land:"wereld", p:4, tijd:"35 min", prijs:2,
  bron:"Gordon Ramsay (LifeStyle FOOD)",
  intro:"Dit recept komt van Gordon Ramsay: platte koftaburgertjes van lamsgehakt met komijn, munt en peterselie, met een frisse yoghurtdip erbij.",
  tags:["lam","lamsgehakt","munt","peterselie","komijn","yoghurt","citroen","glutenvrij"],
  ing:["500|g|lamsgehakt","1||ui, fijn gesnipperd","2||teentjes knoflook, geperst","2|tl|komijnzaad (geroosterd en gemalen)","||chilivlokken, naar smaak","2|el|verse peterselie, gehakt","2|el|verse munt, gehakt","||olijfolie","||zout en zwarte peper","1|bosje|verse munt, alleen de blaadjes (dip)","0,5|tl|geroosterd komijnzaad (dip)","3|el|volle yoghurt (dip)","1|el|citroensap (dip)"],
  gear:["kleine koekenpan","grillpan (of gewone koekenpan)","mengkom","bord","vijzel (of mes)","serveerkommetje","vleesthermometer (handig)"],
  steps:[
    ["Rooster het komijnzaad (voor de koftas én de dip) 1 minuut in de droge kleine pan, tot het geurt.",""],
    ["Maal 2 tl ervan fijn in de vijzel. Houd ½ tl heel voor de dip.",""],
    ["Verhit een scheutje olie in de kleine pan op middelhoog vuur.",""],
    ["Bak de ui en knoflook zacht, ± 5 minuten.",""],
    ["Voeg de gemalen komijn en chilivlokken toe. Bak 2 minuten mee en blijf roeren.",""],
    ["Zet de pan opzij en laat het uimengsel iets afkoelen.",""],
    ["Doe het lamsgehakt in de mengkom.",""],
    ["Voeg het uimengsel, de peterselie en munt, een scheutje olie en wat zout en peper toe.",""],
    ["Kneed alles met je handen goed door elkaar.",""],
    ["Rol er balletjes van zo groot als een golfbal.",""],
    ["Druk ze plat tot burgertjes van ± 1 cm dik.",""],
    ["Leg ze op een bord met een beetje olie. Druppel ook olie over de bovenkant.",""],
    ["Dek af en zet 10 minuten in de koelkast, dan worden ze steviger.",""],
    ["Dip: kneus de muntblaadjes in de vijzel.",""],
    ["Roer de munt met de hele komijn, yoghurt, citroensap en wat peper.",""],
    ["Proef, maak op smaak met zout en schep in een kommetje.",""],
    ["Verhit de grillpan op middelhoog tot hoog vuur.",""],
    ["Gril de koftas 5–6 minuten. Draai ze halverwege om, zodat beide kanten bruin zijn.",""],
    ["Gehakt moet helemaal gaar: snijd er één open. Binnenin niet meer rood, vocht helder (71 °C).",""],
    ["Dien warm op met de dip ernaast.",""]
  ],
  tip:"Lekker in een pitabroodje met sla en tomaat, of met bulgur of couscous. Geen lamsgehakt? Half lams- en half rundergehakt werkt ook.",
  check:["Eigen Nederlandse versie van het recept van Gordon Ramsay (LifeStyle FOOD).","Hoeveelheid olie, zout en peper: naar smaak, niet in het origineel aangegeven."]
},
{
  id:"gr-tabouleh-geitenkaas", t:"Tabouleh met geitenkaas en walnoten", land:"soep", p:4, tijd:"30 min", prijs:2,
  bron:"Gordon Ramsay (Gezond met Ramsay)",
  intro:"Gebaseerd op een recept uit Gordon Ramsay's boek Gezond met Ramsay. Een frisse bulgursalade met tomaat, rode ui en peterselie, met romige geitenkaas, geroosterde walnoten en een zoetje van honing.",
  tags:["bulgur","geitenkaas","walnoten","tomaat","rode ui","peterselie","citroen","honing","salade","vegetarisch"],
  ing:["150|g|bulgur (of quinoa voor glutenvrij)","1||rode ui","3||tomaten","1|handvol|verse platte peterselie","1||citroen (rasp en sap)","125|g|zachte geitenkaas","50|g|walnoten","1|el|olijfolie","1|el|honing"],
  gear:["kookpan","zeef","grote kom","koekenpan","rasp","citruspers","snijplank en mes"],
  steps:[
    ["Doe de bulgur in de kookpan. Giet er water op tot het 3–4 cm boven de bulgur staat.",""],
    ["Breng aan de kook. Zet het vuur laag en laat 10 minuten zachtjes koken.",""],
    ["Giet af in de zeef en laat een paar minuten uitlekken en drogen.",""],
    ["Pel de ui en snijd hem in dunne ringen.",""],
    ["Snijd de tomaten open en schep de zaadjes eruit.",""],
    ["Snijd de tomaten in kleine blokjes.",""],
    ["Hak de peterselie fijn.",""],
    ["Doe ui, tomaat en peterselie in de grote kom.",""],
    ["Rasp de citroenschil erboven. Pers de citroen uit en doe 2 el sap erbij.",""],
    ["Rooster de walnoten in de droge koekenpan tot ze licht bruin kleuren. Blijf erbij, ze verbranden snel.",""],
    ["Schep de bulgur door het groentemengsel.",""],
    ["Verkruimel de geitenkaas erover.",""],
    ["Strooi de walnoten erover.",""],
    ["Druppel de olijfolie en honing eroverheen.",""]
  ],
  tip:"Glutenvrij? Kook quinoa in plaats van bulgur (± 15 min). Bulgur vind je bij de Turkse supermarkt of in de wereldschap; couscous kan ook. Lekker als lunch of als bijgerecht bij de lamskofta's.",
  check:["Eigen woorden; gebaseerd op een recept uit Gezond met Ramsay (Gordon Ramsay)."]
},
{
  id:"jo-risotto-basis", t:"Risotto: het basisrecept van Jamie", land:"pasta", p:4, tijd:"35 min", prijs:2,
  bron:"Jamie Oliver",
  intro:"Dit basisrecept is van Jamie Oliver. Volg de drie fases rustig en blijf ± 17 minuten bij de pan, dan krijg je een romige risotto met nog net een beetje bite.",
  tags:["risotto","rijst","Parmezaanse kaas","boter","witte wijn","bleekselderij","sjalot","glutenvrij","vegetarisch"],
  ing:["1,2|l|bouillon (kippen- of groentebouillon)","1|el|olijfolie","3||sjalotten, fijngehakt","0,5||struik bleekselderij, fijngehakt (zonder de taaie buitenste stengels)","2||teentjes knoflook, fijngehakt","400|g|risottorijst (arborio)","100|ml|droge witte wijn","70|g|roomboter","100|g|Parmezaanse kaas, vers geraspt (85–100 g)","||zeezout en zwarte peper"],
  gear:["2 pannen (één voor de bouillon)","soeplepel","houten lepel","rasp"],
  steps:[
    ["Fase 1. Verwarm de bouillon in een pan en houd hem heet op laag vuur.",""],
    ["Verhit de olijfolie in de andere pan op middelhoog vuur.",""],
    ["Bak sjalot, selderij en een snufje zout ± 3 minuten zacht. Niet laten kleuren.",""],
    ["Voeg de knoflook toe en bak 2 minuten mee.",""],
    ["Doe de rijst erbij en zet het vuur hoger. Vanaf nu blijf je bij de pan.",""],
    ["Roer 2–3 minuten, tot de korrels glazig zijn. De rijst mag niet bruin worden: te heet? Vuur lager.",""],
    ["Giet de wijn erbij en blijf roeren tot hij is opgenomen.",""],
    ["Fase 2. Doe een soeplepel hete bouillon en een snufje zout erbij.",""],
    ["Zet het vuur zo dat de rijst zachtjes pruttelt, niet hard kookt.",""],
    ["Roer tot de bouillon is opgenomen. Pas dan de volgende lepel erbij.",""],
    ["Herhaal ± 15 minuten.",""],
    ["Proef een korrel: zacht met nog een klein beetje bite? Dan is hij klaar. Nog te hard? Nog een lepel bouillon.",""],
    ["Maak op smaak met zout en peper.",""],
    ["Fase 3. Haal de pan van het vuur.",""],
    ["Roer voorzichtig de boter en het grootste deel van de kaas erdoor.",""],
    ["Dien meteen op en strooi de rest van de kaas erover.",""]
  ],
  tip:"Maak meer bouillon dan nodig (± 1,2 liter): halverwege bijmaken lukt niet als je moet blijven roeren. Proef de bouillon vooraf; hij mag lekker op smaak zijn. Vegetarisch? Neem groentebouillon en vegetarische Parmezaanse kaas. Variatie: risotto met paddenstoelen.",
  check:["Eigen woorden van het basisrecept van Jamie Oliver. Bouillon iets ruimer genomen (1,2 l) zoals de tip uit het kookboek."]
},
{
  id:"jo-risotto-paddenstoelen", t:"Jamie's risotto met paddenstoelen", land:"pasta", p:4, tijd:"45 min", prijs:2,
  bron:"Jamie Oliver",
  intro:"Een variatie op het risotto-basisrecept van Jamie Oliver: met gebakken paddenstoelen, tijm, peterselie en een vleugje citroen.",
  tags:["risotto","rijst","paddenstoelen","champignons","tijm","peterselie","Parmezaanse kaas","glutenvrij","vegetarisch"],
  ing:["1,2|l|bouillon (kippen- of groentebouillon)","1|el|olijfolie (risotto)","3||sjalotten, fijngehakt","0,5||struik bleekselderij, fijngehakt","2||teentjes knoflook, fijngehakt (risotto)","400|g|risottorijst (arborio)","100|ml|droge witte wijn","70|g|roomboter","100|g|Parmezaanse kaas, vers geraspt (85–100 g)","250|g|paddenstoelen (bijv. kastanjechampignons, oesterzwammen, cantharellen)","3|el|olijfolie (paddenstoelen)","1|handvol|verse tijm, alleen de blaadjes","1||teentje knoflook, fijngehakt (paddenstoelen)","1|handvol|verse peterselie, grof gehakt","1|snufje|chilipoeder","1|scheutje|citroensap","||zeezout en zwarte peper"],
  gear:["2 pannen (één voor de bouillon)","grote koekenpan","soeplepel","houten lepel","kwastje of keukenpapier","rasp"],
  steps:[
    ["Veeg de paddenstoelen schoon met een kwastje of keukenpapier.",""],
    ["Snijd ze in plakjes. Cantharellen scheur je in stukjes.",""],
    ["Verhit 1 el olie in de koekenpan op hoog vuur. Bak de paddenstoelen in 2–3 porties, niet alles tegelijk.",""],
    ["Doe per portie wat tijm erbij en bak ± 1 minuut. Schep om.",""],
    ["Voeg wat knoflook en een snufje zout toe. Bak nog een paar minuten tot ze mooi bruin zijn.",""],
    ["Doe alle paddenstoelen terug in de pan. Schep er peterselie, chilipoeder en citroensap door. Proef.",""],
    ["Hak de helft van de paddenstoelen fijn. Houd de rest apart.",""],
    ["Maak de risotto volgens het basisrecept van Jamie (fase 1): bouillon heet, sjalot, selderij en knoflook zacht, rijst glazig, wijn erbij.",""],
    ["Fase 2: roer na de eerste lepel bouillon de fijngehakte paddenstoelen erdoor.",""],
    ["Ga verder met lepel voor lepel bouillon, ± 15 minuten, tot de rijst zacht is met nog een beetje bite.",""],
    ["Fase 3: haal de pan van het vuur. Roer boter, kaas en de rest van de paddenstoelen erdoor.",""],
    ["Dien meteen op met nog wat kaas erover.",""]
  ],
  tip:"Een mix van paddenstoelen geeft de meeste smaak; cantharellen zijn extra lekker. De gebakken paddenstoelen (stap 1–6) zijn ook heerlijk los, bij vlees of op toast.",
  check:["Eigen woorden van de paddenstoelenvariant van Jamie Oliver. In het origineel staat 3 el olie bij de ingrediënten en 1 el in de bereiding: hier 1 el per portie bakken."]
},
{
  id:"jo-caesarsalade", t:"Jamie's caesarsalade met kip en bacon", land:"soep", p:4, tijd:"1 uur 15 min", prijs:2,
  bron:"Jamie Oliver",
  intro:"Een caesarsalade op de manier van Jamie Oliver: kippenpootjes en ciabatta roosteren samen in de oven met rozemarijn en bacon, met een frisse dressing van citroen, Parmezaan en crème fraîche.",
  tags:["kip","drumsticks","bacon","ciabatta","Parmezaanse kaas","sla","citroen","salade"],
  ing:["4||kippendrumsticks","1||ciabatta (afbakbrood)","3||takjes verse rozemarijn","12||dunne plakjes bacon (ontbijtspek)","75|g|Parmezaanse kaas","1|el|crème fraîche","75|g|krulsla","75|g|veldsla","1||citroen (sap)","0,5||teentje knoflook","2|el|olijfolie","||zout en peper"],
  gear:["oven","braadslede of ovenschaal","knoflookpers","citruspers","kom","rasp","vleesthermometer (handig)"],
  steps:[
    ["Verwarm de oven voor op 200 °C (hetelucht 180 °C).",""],
    ["Snijd de korst van de ciabatta en snijd het brood in repen.",""],
    ["Leg de broodrepen in de braadslede.",""],
    ["Leg de drumsticks erop.",""],
    ["Druppel de olijfolie erover.",""],
    ["Hak de rozemarijn fijn en strooi over kip en brood.",""],
    ["Hussel alles om. Leg de drumsticks weer bovenop.",""],
    ["Zet 45 minuten in de oven.",""],
    ["Haal de braadslede eruit. Leg de bacon over de kip en het brood.",""],
    ["Zet nog 15 minuten terug in de oven.",""],
    ["Controleer de kip: steek in het dikste deel, bij het bot. Vocht helder en niet roze (74 °C)? Dan is hij gaar.",""],
    ["Dressing: pers de knoflook en de citroen uit in een kom.",""],
    ["Rasp het grootste deel van de Parmezaan erbij.",""],
    ["Roer de crème fraîche erdoor. Maak op smaak met zout en peper.",""],
    ["Pluk het kippenvlees van de botten.",""],
    ["Scheur de bacon en de broodrepen in stukken.",""],
    ["Verdeel de sla over de borden.",""],
    ["Leg kip, croutons en bacon erop.",""],
    ["Schep de dressing erover en rasp de rest van de Parmezaan erover.",""]
  ],
  tip:"Laat de kip even afkoelen voor je het vlees van de botten plukt. Geen drumsticks? Kippendijen kunnen ook; controleer dan na 35 minuten.",
  check:["Eigen woorden van Jamie's caesarsalade."]
},
{
  id:"gr-briochebrood", t:"Briochebrood van Gordon Ramsay", land:"bak", p:12, tijd:"1 uur + 2–4 uur rijzen", prijs:2,
  bron:"Gordon Ramsay (Desserts van een meesterchef)",
  intro:"Dit recept komt uit het boek Desserts van een meesterchef van Gordon Ramsay. Een zacht, boterig brood met veel eieren, gebakken in twee cakevormen.",
  tags:["brood","brioche","ei","boter","bakken","gist"],
  ing:["250|g|tarwebloem","1|zakje|gedroogde gist (7 g)","1|tl|fijn zeezout","2|el|fijne kristalsuiker","6||middelgrote scharreleieren, losgeklopt","240|g|roomboter, zacht","||extra boter en bloem (voor de vormen)","1||eidooier (glazuur)","2|tl|water (glazuur)"],
  gear:["keukenmachine of mixer met deeghaken","2 cakevormen (± 25 cm)","vershoudfolie","kwastje","oven","taartrooster"],
  steps:[
    ["Spoel de mengkom om met warm water en droog hem af. Zo is de kom lekker lauw.",""],
    ["Doe bloem, gist, zout en suiker in de kom en schep om.",""],
    ["Zet de mixer op lage stand. Voeg de eieren beetje bij beetje toe, tot het deeg glad is.",""],
    ["Houd de mixer op lage stand. Voeg de zachte boter lepel voor lepel toe.",""],
    ["Wacht steeds tot de boter is opgenomen voor de volgende lepel.",""],
    ["Laat de mixer daarna nog 10 minuten draaien.",""],
    ["Dek de kom af. Laat het deeg op een warme plek rijzen tot het twee keer zo groot is.",""],
    ["Vet intussen de cakevormen in en bestuif ze met bloem.",""],
    ["Druk de lucht uit het deeg en verdeel het in 2 gelijke delen.",""],
    ["Verdeel elk deel in 3 stukken en rol er bollen van.",""],
    ["Leg 3 bollen naast elkaar in elke vorm en druk ze licht aan.",""],
    ["Dek af met folie. Laat 1–3 uur rijzen op een warme plek, tot de vormen bijna voor driekwart vol zijn. Sla dit niet over: zo wordt het brood luchtig.",""],
    ["Verwarm de oven voor op 190 °C (hetelucht 170 °C).",""],
    ["Klop de eidooier los met het water. Haal de folie eraf en bestrijk de brioches.",""],
    ["Bak 30–35 minuten, tot ze goudbruin en goed gerezen zijn.",""],
    ["Gaar? Klop op de onderkant: het klinkt hol. Of prik er een satéprikker in: die komt droog eruit.",""],
    ["Laat 5 minuten in de vormen rusten.",""],
    ["Haal ze eruit en laat helemaal afkoelen op het rooster.",""]
  ],
  tip:"Eet het brood binnen 2 dagen op. Of pak het goed in folie en vries het in: tot 6 weken houdbaar. Lekker voor wentelteefjes!",
  check:["Eigen woorden van het recept uit Desserts van een meesterchef (Gordon Ramsay).","Let op: 250 g bloem staat zo in het kookboek, maar met 6 eieren en 240 g boter lijkt dat weinig voor 2 grote broden. Mogelijk is het 500 g; controleer het boek."]
},
{
  id:"guacamole", t:"Guacamole", land:"mx", van:"Wendy", p:4, tijd:"10 min", prijs:2,
  intro:"Romig, fris en altijd op.",
  tags:["avocado","tomaat","ui","knoflook","limoen","koriander","peper"],
  ing:["2||rijpe avocado('s)","1||teentje(s) knoflook","1||tomaat(en)","1||ui(en)","1|el|limoensap","0,5||Spaanse peper","0,25|bos|verse koriander","||zout en peper"],
  gear:["kom","vork"],
  steps:[
    ["Prak de avocado fijn. Tomaat zonder zaadjes in blokjes, ui heel klein, knoflook geperst.",""],
    ["Alles met limoensap door de avocado. Op smaak met zout, peper, koriander en Spaanse peper.",""]
  ],
  tip:"Avocado nog hard? Leg hem in een zakje bij een banaan.",
  check:["Spaanse peper en koriander stonden bij de ingrediënten maar niet in de bereiding: toegevoegd.","Hoeveelheden die er niet bij stonden (olie, boter, water, kruiden): hoeveelheid geschat."]
},
{
  id:"tortillas-sander", t:"Vegetarische tortilla's à la Sander", land:"mx", van:"Sander", p:4, tijd:"25 min", prijs:1,
  intro:"Zoet, pittig en vol: bonen, ananas, rozijnen en olijven.",
  tags:["bonen","tomaat","paprika","ui","tortilla"],
  ing:["1||ui(en)","1||groene paprika('s)","1|el|olie","1|blik|tomatenblokjes","2|tl|oregano","1|mespunt|kaneel","1|blik|kidneybonen","3|el|ananasblokjes","2|el|rozijnen","15||groene olijf/olijven","100|g|geraspte kaas","8||tortilla('s)"],
  gear:["koekenpan met deksel","vergiet"],
  steps:[
    ["Snipper de ui. Snijd de paprika in reepjes. Spoel de bonen af. Halveer de olijven.",""],
    ["Verhit de olie in de koekenpan op middelhoog vuur. Smoor ui en paprika ± 5 min.",""],
    ["Doe tomatenblokjes, oregano en kaneel erbij. Laat 5 min pruttelen.",""],
    ["Roer ananas, rozijnen en bonen erdoor. 3 min warm laten worden.",""],
    ["Roer op het laatst de olijven erdoor. Schep de vulling in een kom.",""],
    ["Leg een tortilla in de droge koekenpan op middelhoog vuur.",""],
    ["Schep er vulling op en strooi er kaas over.",""],
    ["Deksel erop. Laat 1–2 min staan, tot de kaas gesmolten is.",""],
    ["Rol de tortilla op. Doe hetzelfde met de rest.",""]
  ],
  check:["Olie stond niet bij de ingrediënten: toegevoegd.","Kaas: 100 g, hoeveelheid geschat."]
},
/* ============ TUNESIË & MAROKKO ============ */
{
  id:"couscous-mama", t:"Marokkaanse couscous met vlees en groenten", land:"ma", van:"Wendy", p:6, tijd:"3 u", prijs:3, top:true,
  intro:"Een Marokkaans feestmaal (de kaneel verraadt het: die gebruik je in Tunesië niet): gestoomde couscous als een vulkaan, met lam, groenten en kikkererwten.",
  tags:["lam","couscous","wortel","aardappel","courgette","kikkererwten","ui","tomaat","koriander"],
  ing:["1250|g|middelfijne couscous (Dari)","1000|g|lamsvlees zonder bot (of rund), in grote stukken","2||grote ui(en)","2||grote tomaat(en)","1|bos|verse koriander (klein)","1|bos|platte peterselie (klein)","5||grote wortel(s)","3||aardappel(s)","4||kleine meiraap/-rapen","1||courgette(s)","500|g|pompoen","2|pot|kikkererwten","50|g|roomboter of smen","1|el|zout (vlees)","1|el|zwarte peper","1|dsl|gemalen komijn","1|dsl|kaneel","1|dsl|gemberpoeder","1|zakje|saffraanpoeder","2||runderbouillonblokje(s)","6|el|olijfolie","2500|ml|heet water (pan)","375|ml|lauw water (couscous, 1e keer)","250|ml|lauw water (couscous, 2e keer)","1|dsl|zout (couscous)","1|hand|tuinbonen (optioneel)"],
  gear:["couscouspan met keskes (stoommandje bovenop)","grote platte schaal","theedoek","draadje of keukentouw","tweede pan voor de zachte groenten"],
  steps:[
    ["Bind koriander en peterselie met een draadje samen tot een bosje. Dit heet een builtje: zo vis je de kruiden er straks makkelijk weer uit.",""],
    ["Halveer de uien en de tomaten.",""],
    ["Verhit 4 el olijfolie in het onderste deel van de couscouspan op middelhoog vuur. Bak het vlees rondom bruin (± 8 min).",""],
    ["Doe uien, tomaten en alle specerijen erbij: zout voor het vlees, zwarte peper, komijn, kaneel, gember en saffraan. Deksel erop en 20–30 min zacht sudderen.",""],
    ["Giet het hete water erbij, tot de pan half tot driekwart vol is. Doe de bouillonblokjes en het builtje erin en breng aan de kook.",""],
    ["Doe de couscous in de platte schaal. Besprenkel met het lauwe water voor de 1e keer en strooi het zout voor de couscous erover.",""],
    ["Laat de couscous door je vingers glijden tot alles los is. Niet te nat: er mogen geen klontjes in zitten.",""],
    ["Doe de couscous in de keskes (het stoommandje). Zet hem op de pan en stoom 15 min. Wikkel een theedoek om de naad, dan ontsnapt er geen stoom.",""],
    ["Snijd ondertussen de groenten. Wortels: schrappen, in de lengte doormidden en in grove stukken. Aardappels en meirapen: schillen en in vieren. Courgette en pompoen: schillen waar nodig en in grove stukken.",""],
    ["Stort de couscous terug in de schaal. Sprenkel 2 el olijfolie en het lauwe water voor de 2e keer erover. Maak los met een vork en je vingers.",""],
    ["Doe de harde groenten (wortel, aardappel, meirapen) bij het vlees. Breng weer aan de kook.",""],
    ["Zet de keskes met couscous terug op de pan en stoom nog 20 min.",""],
    ["Stort de couscous weer in de schaal en maak opnieuw los. Zet hem nog niet terug.",""],
    ["Laat vlees en groenten zacht doorkoken tot het vlees heel zacht is (± 45 min).",""],
    ["Spoel de kikkererwten af en doe ze het laatste kwartier bij het vlees.",""],
    ["Doe courgette, pompoen en tuinbonen in de tweede pan met een paar soeplepels saus uit de grote pan. Laat ± 15 min zacht garen.",""],
    ["Zet de couscous een laatste keer op de pan. Hij is klaar als de stoom er dwars doorheen komt (± 10 min).",""],
    ["Roer de boter door de couscous. Vis het builtje uit de pan.",""],
    ["Schep de couscous als een vulkaan op de schaal. Vlees in het midden, groenten eroverheen. Saus apart erbij.",""]
  ],
  tip:"Pittiger? Neem 2 verse rode pepers in plaats van de zwarte peper. In plaats van meirapen kan ook 500 g knolletjes. Toetje van de witte couscous: een bord met flink poedersuiker en kaneel, of met poedersuiker en granaatappel. Met verse muntthee.",
  check:["Kool en tuinbonen werden in de bereiding genoemd, maar stonden niet bij de ingrediënten: tuinbonen toegevoegd als optie.","Zout: 1 el gaat bij het vlees, 1 dsl over de couscous (zo staat het in het kookboek).","Pompoen: 500 g, hoeveelheid geschat.","Water: 1 glas = ± 250 ml; hete water voor de pan ± 2,5 liter, hoeveelheid geschat."]
},
{
  id:"kiptagine", t:"Kiptajine met abrikozen", land:"ma", van:"Wendy", p:4, tijd:"1 u", prijs:2,
  intro:"Zoet en geurig, met kaneel, gember en citroenrasp.",
  tags:["kip","ui","citroen","koriander"],
  ing:["1||grote boerenkip, in stukken","150|g|gedroogde abrikozen","0,5||citroen(en) (de rasp)","2||ui(en), geraspt","4|el|zonnebloemolie","0,5|dsl|gemberpoeder","0,5|dsl|kaneelpoeder","4||takje(s) koriander","200|ml|kippenbouillon","||zout en zwarte peper","||Marokkaans brood"],
  gear:["tajine (op een vlamverdeler!) of braadpan"],
  steps:[
    ["Wel de abrikozen in lauw water. Wrijf de kip in met geraspte ui, zout en peper.",""],
    ["Bak de kip bruin in de olie, roer gember en kaneel erdoor.",""],
    ["Abrikozen, citroenrasp, koriander (als bosje) en bouillon erbij. ± 35–40 min zacht met deksel tot de kip bij het bot gaar is, dan 5 min zonder tot de saus dik is.",""]
  ],
  tip:"Nieuwe kleitajine? Eerst 2,5 uur met water en een kopje olie op een vlamverdeler zetten, dan sluit de klei. Geen hele kip? Neem 1 kg kippenpoten.",
  check:[]
},
{
  id:"rode-batata", t:"Mama's rode batata", land:"tn", van:"Mama", p:4, tijd:"2 u 45", prijs:2,
  intro:"Tunesische stoofpot met lam, aardappel en paprika in een rode saus. De volgende dag lekker met macaroni.",
  tags:["lam","aardappel","paprika","ui","tomatenpuree","peper"],
  ing:["600|g|lamsvlees zonder vet of bot","2||grote ui(en)","1||blik tomatenpuree","1|el|paprikapoeder","8||grote aardappel(s)","4||Spaanse peper(s)","3||rode en gele paprika('s)","4|el|olijfolie","||zout en peper","||Arabisch brood"],
  gear:["grote pan met deksel"],
  steps:[
    ["Vlees in 4 stukken rondom aanbraden in flink olijfolie. Zout, peper en paprikapoeder erbij.",""],
    ["Uien en tomatenpuree erbij, 20 min al roerend sudderen. Pan half tot driekwart vullen met water, ± 2 uur sudderen.",""],
    ["Aardappels in de lengte in vieren erbij, plus de hele Spaanse pepers. Als de aardappels bijna gaar zijn: paprika in grote stukken erbij.",""]
  ],
  tip:"Ook lekker met doperwten en artisjokken in plaats van paprika.",
  check:["Hoeveelheden die er niet bij stonden (olie, boter, water, kruiden): hoeveelheid geschat."]
},
{
  id:"gele-batata", t:"Mama's gele batata", land:"tn", van:"Mama", p:4, tijd:"1 u 15", prijs:1, top:true,
  intro:"Kip met aardappel, knoflook en verse koriander en peterselie. Simpel en heerlijk.",
  tags:["kip","aardappel","ui","knoflook","tomaat","koriander"],
  ing:["8||kippendrumstick(s)","2||grote ui(en)","3||grote teentje(s) knoflook","2||tomaat(en)","1|tl|gemberpoeder","||zout en peper","3|el|olijfolie","0,5|bos|verse koriander (kosbar)","0,5|bos|platte peterselie (maadnus)","250|ml|water","7||grote aardappel(s)","||Arabisch brood (erbij)"],
  gear:["grote pan met deksel","staafmixer of scherp mes"],
  steps:[
    ["Pluk de blaadjes van koriander en peterselie en maal ze fijn. Wat over is kun je invriezen.",""],
    ["Snipper de uien, hak de knoflook fijn en snijd de tomaten in stukjes.",""],
    ["Verhit de olie in de grote pan op middelhoog vuur. Bak de drumsticks rondom bruin (± 8 min).",""],
    ["Doe uien, knoflook, de fijne kruiden, gember, zout, peper en tomaten erbij. Deksel erop en 10 min sudderen op laag vuur.",""],
    ["Giet het water erbij. Deksel erop en ± 30 min zacht laten sudderen.",""],
    ["Schil ondertussen de aardappels en snijd ze in de lengte in vieren.",""],
    ["Doe de aardappels erbij. Deksel erop en ± 25 min zacht koken, tot ze zacht zijn.",""],
    ["Check de kip: bij het bot niet meer roze en het vocht is helder. Serveer met Arabisch brood.",""]
  ],
  check:["Tomaten worden in de bereiding genoemd maar stonden niet bij de ingrediënten: 2 tomaten toegevoegd.","Water (1 grote kop = ± 250 ml) en olie (3 el): hoeveelheid geschat."]
},
{
  id:"jelbene", t:"Mama's jelbene", land:"tn", van:"Mama", p:4, tijd:"2 u 30", prijs:2,
  intro:"Lam met sperziebonen of doperwten in een saffraan-tomatensaus.",
  tags:["lam","sperziebonen","ui","tomatenpuree","koriander"],
  ing:["400|g|schaap- of lamsvlees","500|g|sperziebonen, snijbonen of doperwten","1||grote ui(en)","1|bos|platte peterselie","0,5|pakje|saffraan","2|tl|gemberpoeder","2|el|kosbar maadnus (koriander + peterselie, fijngehakt)","2|tl|zout","2|tl|peper","1|tl|suiker","0,5|blik|tomatenpuree","3|el|olie","1500|ml|water"],
  gear:["grote pan met deksel"],
  steps:[
    ["Snijd het vlees in blokjes en snipper de ui.",""],
    ["Pluk de peterselie zonder steeltjes en hak hem fijn. Haal de puntjes van de bonen en snijd ze in stukken.",""],
    ["Doe in de pan: olie, vlees, ui, saffraan, gember, kosbar maadnus, zout, peper, suiker en tomatenpuree. De peterselie en de bonen nog niet.",""],
    ["Deksel erop. 10 min op laag vuur, regelmatig roeren.",""],
    ["Giet water erbij tot de pan halfvol is. Leg de deksel er voor driekwart op.",""],
    ["Laat ± 2 uur zacht sudderen, tot het vlees bijna zacht is.",""],
    ["Doe de bonen en de peterselie erbij. Laat ± 20 min garen, tot de bonen zacht zijn en het vlees met een vork uit elkaar valt.",""]
  ],
  check:["De bereiding stopte na het toevoegen van de bonen: laatste stap (± 20 min garen) aangevuld. Wendy, klopt dat?","Olie en water: hoeveelheid geschat."]
},
{
  id:"ezja", t:"Mama's ezja (chakchouka)", land:"tn", van:"Mama", p:4, tijd:"30 min", prijs:1,
  intro:"Eieren gegaard in een pittige saus van tomaat en knoflook. In andere landen heet dit chakchouka.",
  tags:["ei","tomaat","knoflook","tomatenpuree","peper","paprika"],
  ing:["4||tomaat(en)","4||ei(eren)","1||klein blikje tomatenpuree","4||teentje(s) knoflook","4||Spaanse peper(s), met zaadjes","4|el|olijfolie","||zout en peper","1||groene paprika('s) (optioneel)","2||merguezworstje(s) (optioneel)"],
  gear:["koekenpan met deksel","vork"],
  steps:[
    ["Snijd de tomaten in blokjes en hak de knoflook fijn. Snijd de Spaanse pepers in ringetjes, met zaadjes.",""],
    ["Doe je paprika of merguez erbij? Snijd de paprika in reepjes of de merguez in plakjes.",""],
    ["Verhit de olijfolie in de koekenpan op middelhoog vuur. Optioneel: bak de paprika of merguez ± 5 min.",""],
    ["Doe tomaten, knoflook, tomatenpuree en Spaanse peper erbij. Zout en peper.",""],
    ["Laat ± 15 min sudderen op middelzacht vuur, af en toe roeren, tot de saus dik is en de puree niet meer zuur smaakt.",""],
    ["Breek de eieren in de saus. Roer ze met een vork voorzichtig een beetje door de tomaat.",""],
    ["Deksel erop en ± 5 min sudderen op laag vuur, tot het ei gestold is.",""]
  ],
  check:["Zout en peper toegevoegd aan de lijst.","Olijfolie: 4 el, hoeveelheid geschat."]
},
{
  id:"brik", t:"Lina's brik", land:"tn", van:"Lina", p:20, tijd:"1 u", prijs:2, eenheid:"stuks",
  intro:"Knapperige Tunesische pakketjes met tonijn, aardappel, kappertjes en ei.",
  tags:["tonijn","aardappel","ei","citroen","kaas"],
  ing:["75|g|geraspte mozzarella","2||gekookte aardappel(s)","1|bos|peterselie","1|blikje|tonijn","2|el|kappertjes","4||ei(eren)","||zwarte peper","2||citroen(en)","500|ml|zonnebloemolie (om te bakken)","20||brik- of loempiablad(en)"],
  gear:["koekenpan","natte en droge theedoek","keukenpapier","schuimspaan","keukenthermometer (handig)"],
  steps:[
    ["Ontdooi de bladen in een droge theedoek (± 45 min). Houd ze daarna onder een natte theedoek, anders worden ze hard.",""],
    ["Hak de peterselie heel fijn. Laat de tonijn uitlekken. Prak de aardappels fijn in een kom.",""],
    ["Meng aardappel, kaas, tonijn, kappertjes, peterselie, peper en eieren tot een smeuïge vulling. Te dik? Doe er nog een ei bij.",""],
    ["Giet een laag olie van ± 2 cm in de koekenpan. Verhit tot 175 °C. Geen thermometer? Een stukje blad sist meteen en kleurt binnen 30 seconden.",""],
    ["Leg een eetlepel vulling in het midden van een blad. Vouw schuin dicht tot een driehoek.",""],
    ["Leg hem in de hete olie. Schep olie over de bovenkant.",""],
    ["Draai om na ± 1 min, als de onderkant goudbruin is. Bak de andere kant ook ± 1 min.",""],
    ["Laat uitlekken op keukenpapier. Knijp citroensap erover.",""]
  ],
  check:["Mozzarella: 75 g (een half zakje), hoeveelheid geschat.","Olie, temperatuur en baktijd per kant: hoeveelheid geschat."]
},
{
  id:"macaroni-tn", t:"Mama's Tunesische macaroni", land:"tn", van:"Mama", p:4, tijd:"2 u 30", prijs:2,
  intro:"Macaroni in een rode lamssaus met laurier en kruidnagel.",
  tags:["lam","pasta","aardappel","paprika","tomatenpuree","knoflook","peper"],
  ing:["500|g|lamsvlees zonder vet of bot","2||laurierblad(eren)","2||kruidnagel(s)","4||grote teentje(s) knoflook","2|blik|tomatenpuree","1|el|zoete paprikapoeder","4|el|olijfolie","||zout en peper","2000|ml|water","3||aardappel(s)","4||Spaanse peper(s)","2||rode paprika('s)","500|g|macaroni (vlinders of grote pijpjes)"],
  gear:["grote pan","pastapan"],
  steps:[
    ["Snijd het vlees in stukken en pel de knoflook.",""],
    ["Doe vlees, laurier, kruidnagels, knoflook, tomatenpuree, paprikapoeder, olijfolie, zout en peper in de grote pan. 5 min roeren op middelhoog vuur.",""],
    ["Giet water erbij tot de pan half tot driekwart vol is. Deksel erop en ± 2 uur zacht sudderen.",""],
    ["Schil de aardappels en snijd ze in de lengte in vieren.",""],
    ["Doe aardappels en hele Spaanse pepers erbij. ± 15 min zacht koken.",""],
    ["Snijd de paprika's in grote stukken en doe ze erbij. Nog ± 10 min, tot aardappel en paprika zacht zijn.",""],
    ["Kook ondertussen de macaroni volgens de verpakking. Giet af.",""],
    ["Roer de saus door de macaroni. Leg vlees, aardappel en paprika erop.",""]
  ],
  check:["Olijfolie en water: hoeveelheid geschat."]
},
{
  id:"harira",
  t:"Harira",
  land:"ma",
  van:"Wendy",
  bron:"Taste of Maroc",
  link:"https://tasteofmaroc.com/?p=207",
  p:6,
  tijd:"1 u 45 (+ nacht weken)",
  prijs:1,
  intro:"Dé Marokkaanse maaltijdsoep met tomaat, linzen, kikkererwten, vlees en verse kruiden, zijdezacht gebonden met een bloempapje.",
  tags:["lam","rund","kip","kikkererwten","linzen","tomaat","tomatenpuree","ui","koriander","selderij","peterselie","rijst","vermicelli"],
  ing:["225|g|lams-, runds- of kippenvlees, in blokjes","3|el|olijfolie of zonnebloemolie","||een paar soepbotten (optioneel)","900|g|zachte, rijpe tomaten (± 6 grote)","1|hand|gedroogde kikkererwten, een nacht geweekt en gepeld","2|hand|groene of bruine linzen","1||grote ui, geraspt","1||stengel bleekselderij met blad (of 1 klein bosje Marokkaanse selderij)","1|bos|platte peterselie (klein), fijngehakt","1|bos|koriander (klein), fijngehakt","1|el|smen (optioneel)","1|el|zout","1|el|gemberpoeder","1,5|tl|zwarte peper","1|tl|kaneelpoeder (optioneel)","0,5|tl|kurkuma","3|el|tomatenpuree","375|ml|water (voor de tomatenpuree)","3|el|rijst of gebroken vermicelli","125|g|bloem","500|ml|water (voor het bloempapje)","710|ml|water (eerste kookronde)","2|l|water (tweede kookronde)","||partjes citroen en koriander om te serveren"],
  gear:["grote soeppan met deksel (of snelkookpan)","blender of staafmixer","zeef","rasp","kommetje","garde"],
  steps:[["De avond ervoor: zet 1 handje gedroogde kikkererwten een nacht in ruim water te weken.",""],["De volgende dag: giet de kikkererwten af en wrijf de velletjes eraf. Spoel de 2 handjes linzen en haal er steentjes en losse stukjes uit.",""],["Kook de 900 g tomaten een paar minuten in een beetje water tot ze zacht zijn. Pureer ze en zeef de schilletjes en pitjes eruit. Sneller: pureer ze rauw in de blender.",""],["Rasp de grote ui. Hak de stengel bleekselderij met blad, de peterselie en de koriander fijn. Roer de 3 el tomatenpuree los in 375 ml water.",""],["Verhit 3 el olie in de soeppan op middelhoog vuur. Bak de 225 g vlees rondom bruin.",""],["Doe erbij: de soepbotten (als je ze gebruikt), de kikkererwten, de gepureerde tomaten van stap 3, de geraspte ui, 1 el smen, 1 el zout, 1 el gember, 1,5 tl zwarte peper, 1 tl kaneel en ½ tl kurkuma. Giet er 710 ml water bij.",""],["Breng aan de kook, deksel erop, en laat 50 tot 60 minuten zachtjes koken. In de snelkookpan: 25 minuten op middelhoge druk.",""],["Doe de linzen, het tomatenpuree-water, de fijngehakte selderij, peterselie en koriander en 2 liter water erbij. Breng aan de kook en doe de deksel erop.",""],["Met rijst: laat de soep 60 minuten zachtjes koken (snelkookpan 30 min), doe de 3 el rijst erbij en kook nog 30 minuten (snelkookpan 15 min). Met vermicelli: laat de soep 90 minuten zachtjes koken (snelkookpan 45 min), doe de 3 el gebroken vermicelli erbij en kook een paar minuten tot hij zacht is.",""],["Bloempapje: klop de 125 g bloem met 500 ml water glad tot er geen klontjes meer in zitten.",""],["Proef en breng op smaak. Giet het bloempapje heel langzaam en al roerend in de soep, tot hij zijdezacht en romig is. Je hoeft niet alles te gebruiken.",""],["Laat nog 5 tot 10 minuten zachtjes koken en schep het schuim eraf. Haal de soepbotten eruit. Serveer met partjes citroen en wat verse koriander.",""]],
  tip:"Wendy maakt hem het liefst met lamsvlees. Kikkererwten, linzen en kruiden zijn het goedkoopst bij de Turkse winkel. Marokkaanse selderij heeft kleinere blaadjes en meer smaak dan de Nederlandse. In Marokko eet je er dadels bij, of Marokkaans brood. Harira wordt dik in de koelkast: doe er bij het opwarmen een scheutje water bij. Je kunt hem ook invriezen, het liefst vóór je het bloempapje erbij doet.",
  check:[]
},
{
  id:"harira-vega", t:"Vegalicious harira à la Wendy", land:"ma", van:"Wendy", p:6, tijd:"1 u 30 (+ nacht weken)", prijs:1,
  intro:"Wendy's harira zonder vlees, met rode linzen.",
  tags:["kikkererwten","linzen","tomaat","tomatenpuree","ui","citroen","koriander"],
  ing:["150|g|kikkererwten, een nacht geweekt","100|g|rode linzen","2||ui(en)","1||groot blik tomatenpuree","3||verse tomaat(en)","7||takje(s) Marokkaanse selderij","1||stengel(s) bleekselderij","6||takje(s) koriander","6||takje(s) platte peterselie","2|cm|verse gember","1|tl|Marokkaanse paprikapoeder","1|zakje|saffraan (of kurkuma)","2|tl|gemalen komijn","3||groentebouillonblokje(s)","1750|ml|water","3|el|olijfolie","||zout en peper","1||citroen(en)","||harissa naar smaak"],
  gear:["soeppan","blender"],
  steps:[
    ["Hak bleekselderij, Marokkaanse selderij, koriander en peterselie kort fijn in de blender.",""],
    ["Snipper de uien, rasp de gember en snijd de tomaten in stukjes.",""],
    ["Verhit de olie in de soeppan op middelhoog vuur. Fruit de ui ± 3 min.",""],
    ["Doe gember, de fijne kruiden, saffraan, paprikapoeder, komijn, tomaten en puree erbij. 2 min roeren.",""],
    ["Giet het water erbij en verkruimel de bouillonblokjes erin. Doe de uitgelekte kikkererwten erbij.",""],
    ["Deksel erop en ± 1 uur zacht koken, tot de kikkererwten zacht zijn.",""],
    ["Spoel de rode linzen. Doe ze erbij en kook ± 20 min zacht, tot ze uit elkaar vallen.",""],
    ["Proef en maak op smaak met zout en peper.",""],
    ["Serveer met een partje citroen en harissa.",""]
  ],
  tip:"Kikkererwten uit een pot? Die gaan samen met de linzen erin, dan is de soep in 45 min klaar. Heerlijk met een toastje pesto.",
  check:["Olie en bouillonblokjes stonden niet in de bereiding: toegevoegd.","Rode linzen (100 g) en water (1,75 liter): hoeveelheid geschat."]
},
{
  id:"chakchoeka", t:"Chakchoeka zonder vlees", land:"tn", van:"Mama", p:3, tijd:"1 u", prijs:1,
  intro:"Tunesische groenteschotel met tomaat, paprika en aardappel.",
  tags:["tomaat","tomatenpuree","paprika","aardappel","ui","knoflook"],
  ing:["2000|g|vleestomaten","1||klein blikje tomatenpuree","3||ui(en)","5||teentje(s) knoflook","1||grote rode paprika('s)","1||grote gele paprika('s)","4||grote aardappel(s)","1|tl|zoete Marokkaanse paprikapoeder","4|el|olie","||zout en peper"],
  gear:["grote pan met deksel","pan met kokend water","schaal met koud water"],
  steps:[
    ["Snijd een kruisje in de onderkant van elke tomaat.",""],
    ["Leg ze 30 seconden in kokend water. Daarna meteen in koud water.",""],
    ["Trek het vel eraf en snijd de tomaten in stukken.",""],
    ["Snipper de uien en hak de knoflook fijn. Schil de aardappels en snijd ze in blokjes. Snijd de paprika's in stukken.",""],
    ["Verhit de olie in de grote pan op middelhoog vuur. Fruit de ui ± 5 min tot hij glazig is.",""],
    ["Doe knoflook, tomatenpuree, tomaten, paprikapoeder, zout en peper erbij.",""],
    ["Laat ± 20 min zacht koken, af en toe roeren, tot de tomaten uit elkaar vallen.",""],
    ["Doe aardappel en paprika erbij. Deksel erop en ± 20 min zacht garen, tot de aardappel zacht is.",""]
  ],
  check:["Tomaten en tomatenpuree stonden er twee keer in: samengevoegd.","Laatste stap (garen tot de aardappel zacht is) aangevuld.","Olie (4 el) en kooktijd tomaten: hoeveelheid geschat."]
},
{
  id:"chorba", t:"Chorba", land:"ma", van:"Wendy", p:4, tijd:"1 u 15", prijs:2,
  intro:"Heldere soep met kalfsvlees, groenten en vermicelli.",
  tags:["wortel","aardappel","tomaat","ui"],
  ing:["250|g|kalfspoulet","2||wortel(s)","2||meiknolletje(s)","2||aardappel(s)","2||takje(s) selderij","3||trostomaat(en)","1|bos|platte peterselie","1||ui(en)","50|g|vermicelli","1|el|olie","1|dsl|zout","0,5|dsl|zwarte peper","1|mespunt|saffraan","2000|ml|water"],
  gear:["soeppan met deksel","pannetje met kokend water"],
  steps:[
    ["Snijd vlees, wortels, meiknolletjes, aardappels en selderij in kleine blokjes. Hak de peterselie fijn en snipper de ui.",""],
    ["Doe alles in de soeppan met zout, peper, saffraan en olie. Giet het water erbij en breng aan de kook.",""],
    ["Ontvel ondertussen de tomaten: snijd een kruisje in de onderkant, leg ze 30 seconden in kokend water en trek het vel eraf.",""],
    ["Prak de tomaten fijn met een vork en roer ze door de soep.",""],
    ["Deksel erop en 1 uur zacht laten koken, tot het vlees zacht is.",""],
    ["Doe de vermicelli erbij. Deksel schuin erop en nog ± 10 min koken, tot de vermicelli zacht is.",""],
    ["Meteen opdienen met Marokkaans brood.",""]
  ],
  tip:"50 g vermicelli is ongeveer een half Marokkaans theeglas.",
  check:["Olie stond in de lijst maar niet in de bereiding: toegevoegd.","Vermicelli: 50 g, hoeveelheid geschat."]
},
{
  id:"tajine-dadels", t:"Rundertajine met dadels", land:"ma", van:"Wendy", p:4, tijd:"3 u 15", prijs:3,
  intro:"Langzaam gestoofd rundvlees met het zoete accent van dadels en verse munt.",
  tags:["rund","aardappel","tomaat","ui","knoflook","citroen"],
  ing:["500|g|riblappen (rund)","1||ui(en)","2||teentje(s) knoflook","3||tomaat(en)","2|el|olijfolie","1|tl|saffraanpoeder","1|tl|kaneel","1|tl|gemberpoeder","500|ml|runderbouillon","0,5||citroen(en) (sap)","500|g|aardappels","200|g|gedroogde dadels","5||takje(s) verse munt","||zout en peper"],
  gear:["tajine of braadpan"],
  steps:[
    ["Snipper de ui en hak de knoflook fijn.",""],
    ["Snijd het vlees in 8–10 stukken. Snijd de tomaten in stukjes.",""],
    ["Verhit de olijfolie in de tajine of braadpan op middelhoog vuur. Bak vlees, ui en knoflook ± 6 min, tot het vlees rondom bruin is.",""],
    ["Doe zout, peper, tomaten, saffraan, kaneel en gember erbij. 1 min meebakken.",""],
    ["Giet bouillon en citroensap erbij. Deksel erop en ± 2 uur zacht stoven op laag vuur.",""],
    ["Schil de aardappels en snijd ze in grote stukken.",""],
    ["Doe aardappels en dadels erbij. Nog ± 1 uur stoven, tot het vlees zo zacht is dat het met een vork uit elkaar valt.",""],
    ["Scheur de muntblaadjes en strooi ze erover.",""]
  ],
  tip:"Lamsbout zonder bot kan ook in plaats van rundvlees. Dien op met grote stukken Marokkaans brood.",
  check:["Munt stond in de lijst maar niet in de bereiding: toegevoegd als garnering.","Rund of lam: rundvlees in de lijst, lam als optie in de tip."]
},
{
  id:"mhemmer", t:"Mhemmer (aardappelomelet)", land:"tn", van:"Mama", p:6, tijd:"1 u", prijs:1,
  intro:"Dikke omelet van aardappelpuree, wortel en doperwtjes. In punten snijden.",
  tags:["ei","aardappel","wortel"],
  ing:["7||ei(eren)","6||middelgrote aardappel(s)","3||wortel(s)","100|g|diepvriesdoperwten","4||takje(s) platte peterselie","||zout en zwarte peper","3|el|(olijf)olie"],
  gear:["koekenpan met anti-aanbaklaag","grote deksel om te keren"],
  steps:[
    ["Kook de aardappels in de schil ± 20 min, tot ze zacht zijn. Giet af.",""],
    ["Schil de wortels en snijd ze in kleine blokjes. Kook ze met de doperwten ± 8 min beetgaar. Giet af.",""],
    ["Pel de warme aardappels en prak ze fijn. Hak de peterselie fijn.",""],
    ["Klop de eieren los in een grote kom.",""],
    ["Meng aardappel, groente, peterselie, zout en peper door de eieren.",""],
    ["Verhit 2 el olie in de koekenpan op laag vuur. Giet het mengsel erin en strijk het glad.",""],
    ["Bak ± 15 min op laag vuur, tot de onderkant goudbruin is en de bovenkant bijna gestold.",""],
    ["Leg de grote deksel op de pan en keer de omelet erop.",""],
    ["Doe de rest van de olie in de pan. Laat de omelet terug in de pan glijden en bak de andere kant ± 10 min.",""],
    ["Snijd in punten.",""]
  ],
  check:["Olie (3 el), doperwten (100 g) en kooktijden: hoeveelheid geschat."]
},
{
  id:"harissa", t:"Harissa", land:"tn", van:"Mama", p:1, tijd:"45 min", prijs:1, eenheid:"potje",
  intro:"De Arabische sambal. Lekker bij harira, couscous en eieren.",
  tags:["peper","knoflook"],
  ing:["40|g|gedroogde rode pepers","5||teentje(s) knoflook","0,5|dsl|gemalen koriander","1|tl|karwijpoeder","0,5|dsl|zout","50|ml|water","2|el|olijfolie"],
  gear:["foodprocessor (of een scherp mes)","plastic handschoenen","kom","schoon potje"],
  steps:[
    ["Doe handschoenen aan. Haal de steeltjes en pitjes uit de pepers.",""],
    ["Week de pepers 30 min in lauw water.",""],
    ["Laat ze goed uitlekken. Pel de knoflook.",""],
    ["Maal pepers en knoflook heel fijn in de foodprocessor. Geen foodprocessor? Hak ze met een scherp mes zo fijn mogelijk.",""],
    ["Roer zout, koriander, karwij en het water erdoor.",""],
    ["Schep de harissa in een schoon potje. Giet er een laagje olijfolie op: zo blijft hij goed.",""],
    ["Bewaar in de koelkast en gebruik binnen 2 weken.",""]
  ],
  check:["De 5 cl water uit de bereiding stond niet in de lijst: toegevoegd.","Olijfolie voor het laagje bovenop: 2 el, hoeveelheid geschat."]
},
{
  id:"salade-ma", t:"Marokkaanse tomaten-paprikasalade", land:"ma", van:"Wendy", p:4, tijd:"40 min", prijs:1,
  intro:"Frisse salade met ontvelde tomaat en paprika, komijn en ingelegde citroen.",
  tags:["tomaat","paprika","knoflook","koriander","ei","citroen"],
  ing:["1||grote rode paprika('s)","1||grote groene paprika('s)","6||trostomaat(en)","0,5|bos|verse koriander","4||takje(s) platte peterselie","2||teentje(s) knoflook","1|mespunt|gemalen komijn","50|ml|olijfolie","1|el|olie (paprika bakken)","25|g|ingelegde citroen","||zout en zwarte peper","50|g|zwarte olijven","2||ei(eren)"],
  gear:["koekenpan","pan met kokend water","kom met ijswater (koud water met ijsblokjes)","schaal"],
  steps:[
    ["Zet een kom met koud water en ijsblokjes klaar.",""],
    ["Kook de eieren in 10 min hard. Leg ze in het ijswater en pel ze.",""],
    ["Snijd een kruisje in de onderkant van de tomaten. Leg ze 30 seconden in kokend water en dan in het ijswater.",""],
    ["Trek het vel eraf. Haal de zaadjes eruit en snijd de tomaten in blokjes.",""],
    ["Verhit de olie in de koekenpan op middelhoog vuur. Bak de hele paprika's ± 15 min, steeds draaien, tot het vel zwart wordt en loslaat.",""],
    ["Laat de paprika's iets afkoelen. Trek het vel eraf, haal de zaadjes eruit en snijd ze in blokjes.",""],
    ["Hak koriander en peterselie fijn. Pers de knoflook. Snijd de ingelegde citroen in kleine stukjes.",""],
    ["Meng tomaat, paprika, kruiden, knoflook, citroen, komijn, olijfolie, zout en peper.",""],
    ["Garneer met olijven, partjes ei en een beetje koriander.",""]
  ],
  check:["Olie om de paprika te bakken (1 el): hoeveelheid geschat."]
},
/* ============ INDONESIË ============ */
{
  id:"telor", t:"Sambal goreng telor à la Bonny", land:"id", van:"Bonny", p:4, tijd:"35 min", prijs:1,
  intro:"Van Bonny, de moeder van Humphrey: gebakken eieren in een smeuïge santensaus.",
  tags:["ei","ui","knoflook","tomatenpuree","kokos","peper"],
  ing:["6||ei(eren)","1||ui(en)","1||teentje(s) knoflook","4||kemirinoten","1||salamblad(eren)","3|cm|laos","1||klein blikje tomatenpuree","50|g|santen","50|ml|melk","2||takje(s) selderij","1|tl|suiker","1|snufje|zout","1|tl|sambal oelek","3|el|zonnebloemolie of margarine","2|el|gebakken uitjes"],
  gear:["oelekan (vijzel)","pan voor de eieren","koekenpan"],
  steps:[
    ["Kook de eieren in 10 min hard. Spoel ze koud en pel ze.",""],
    ["Pel ui en knoflook. Oelek ui, knoflook en kemirinoten fijn in de vijzel. Hak de selderij fijn.",""],
    ["Verhit de olie in de koekenpan op middelhoog vuur. Bak de eieren rondom lichtbruin (± 5 min). Leg ze op een bord.",""],
    ["Fruit het gevijzelde mengsel met het salamblad en de laos ± 3 min in dezelfde pan.",""],
    ["Roer tomatenpuree, melk, selderij, zout en suiker erdoor.",""],
    ["Brokkel de santen erin. Laat op zacht vuur smelten tot de saus smeuïg is (± 5 min).",""],
    ["Roer de sambal erdoor. Leg de eieren in de saus en laat ze 2 min warm worden.",""],
    ["Strooi de gebakken uitjes erover.",""]
  ],
  tip:"50 g santen is ongeveer ⅛ blok. Pittiger? Meer sambal.",
  check:["Laos stond in de lijst maar niet in de bereiding: toegevoegd bij het fruiten.","Gebakken uitjes stonden niet in de lijst: toegevoegd.","Melk, selderij, sambal en olie: hoeveelheid geschat."]
},
{
  id:"boontjes", t:"Sambal goreng boontjes à la Bonny", land:"id", van:"Bonny", p:4, tijd:"25 min", prijs:1,
  intro:"Sperziebonen met witte kool in een pittige santensaus.",
  tags:["sperziebonen","ui","knoflook","kokos","peper"],
  ing:["300|g|sperzieboontjes","150|g|witte kool","1||ui(en)","1||teentje(s) knoflook","1|el|sambal trassi","1|el|laospoeder","1|el|Javaanse suiker","1||stengel(s) sereh","1||salamblad(eren)","50|g|santen","2|el|olie","||zout","100|ml|water"],
  gear:["oelekan (vijzel)","wok met deksel"],
  steps:[
    ["Haal de puntjes van de bonen en breek ze in 3–4 stukjes. Snijd de kool in reepjes.",""],
    ["Pel ui en knoflook. Oelek ui, knoflook, sambal, laos en suiker fijn in de vijzel.",""],
    ["Verhit de olie in de wok op middelhoog vuur. Fruit het mengsel ± 3 min goudgeel.",""],
    ["Doe de kool erbij en roerbak 2 min.",""],
    ["Kneus de sereh. Doe santen, sereh, salamblad en het water erbij. Laat ± 4 min stoven.",""],
    ["Doe de bonen erbij. Deksel erop en ± 10–12 min zacht koken. Ze mogen nog een beetje bite hebben.",""],
    ["Vis sereh en salamblad eruit. Proef en doe er zout naar smaak bij.",""]
  ],
  tip:"50 g santen is ongeveer ⅛ blok.",
  check:["De bonen werden in de bereiding niet meer genoemd na het breken: stap toegevoegd.","'3 el uien' vervangen door 1 ui."]
},
{
  id:"ajam-smoor", t:"Ajam smoor à la Bonny", land:"id", van:"Bonny", p:4, tijd:"35 min", prijs:2,
  intro:"Simpel bijgerecht: kip in ketjap en citroen.",
  tags:["kip","kipfilet","ui","knoflook","citroen"],
  ing:["500|g|kipfilet of kip in stukjes","2||ui(en)","2||teentje(s) knoflook","3|el|olie of boter","2||schijfje(s) laos","1|el|citroensap","1|el|ketjap manis","200|ml|water","||zout"],
  gear:["wok of hapjespan"],
  steps:[
    ["Snijd de kip in stukjes. Snipper de uien en hak de knoflook fijn.",""],
    ["Verhit de helft van de olie in de wok op hoog vuur. Bak de kip ± 4 min rondom bruin. Hij hoeft nog niet gaar te zijn.",""],
    ["Schep de kip uit de wok op een bord.",""],
    ["Doe de rest van de olie in de wok. Fruit ui, knoflook en laos ± 3 min op middelhoog vuur.",""],
    ["Giet water, citroensap en ketjap erbij. Doe de kip terug.",""],
    ["Laat ± 15 min zacht koken zonder deksel, tot de kip vanbinnen niet meer roze is en de saus iets is ingedikt. Te droog? Scheutje water erbij.",""],
    ["Proef en doe er zout naar smaak bij.",""]
  ],
  check:["Olie: 3 el in totaal, hoeveelheid geschat."]
},
/* ============ WERELD ============ */
{
  id:"curry-gamba", t:"Gele curry met gamba's en asperges", land:"wereld", van:"Wendy", p:2, tijd:"30 min", prijs:3, video:true,
  intro:"Snelle gele curry met groene asperges, rode ui, cherrytomaatjes en gemarineerde gamba's. Met rijst.",
  tags:["garnalen","tomaat","ui","peper","rijst","kokos"],
  ing:["250|g|gamba's","250|g|groene asperges","0,5||rode ui(en)","4||grote teentjes knoflook","1||rode Spaanse peper","250|g|cherrytomaatjes","1|tl|Thaise gele currypasta (bijv. Fairtrade Original)","1|tl|zout","0,25||kippenbouillonblokje(s)","||water (scheutje)","200|ml|kokosmelk","2|el|olie","1|tl|sambal of hete saus (optioneel)","150|g|basmatirijst"],
  gear:["wok","koekenpan","kom om te marineren","pan voor de rijst"],
  steps:[
    ["Zet eerst de rijst op: kook hem volgens de verpakking (± 12 min).",""],
    ["Bak de Spaanse peper even in de olie. Laat afkoelen.",""],
    ["Marineer de rauwe gamba's met de afgekoelde peper en olie en een paar schijfjes knoflook. Breek de harde onderkant van de asperges af en snijd ze in stukjes. Bewaar de topjes.","gamba"],
    ["Snijd de rode ui in partjes. Halveer de tomaatjes. Los het stukje bouillonblokje op in een scheutje water.",""],
    ["Verhit de olie uit de marinade in de wok op hoog vuur. Bak de rode ui en de knoflookschijfjes heet op met een snufje zout. Goed roeren, zodat het niet verbrandt.",""],
    ["Roer de gele currypasta erdoor en bak even mee.",""],
    ["Haal de wok van het vuur. Doe de asperges en tomaatjes erbij.",""],
    ["Giet de bouillon erbij en laat even indikken.",""],
    ["Bak de gamba's apart in de koekenpan ± 2–3 min, tot ze helemaal roze en niet meer glazig zijn.",""],
    ["Giet de kokosmelk bij de curry en laat indikken. Schep de gamba's erdoor.",""],
    ["Roer sambal naar smaak erdoor. Serveer met de rijst.",""]
  ],
  check:["Hoeveelheden geschat uit de video. Deel 2 van de video komt nog. Hoeveelheid geschat (rijst, asperges, tomaatjes, sambal).","'Een theelepel kawaii zout' (onverstaanbaar): Hawaïaans zout? Nu: een snufje zout.","'Iets van vier tenen knoflook... klaar voor de balsamate gereisd': 4 grote tenen knoflook voor de basmatirijst? Niet overgenomen.","Cherrytomaatjes noemt Wendy niet in de video: laten staan."]
},
/* ============ SOEPEN & SALADES ============ */
{
  id:"minestrone", t:"De lekkerste Yuna-minestrone", land:"soep", van:"Yuna", p:6, tijd:"45 min", prijs:1,
  intro:"Volle groentesoep met witte bonen. Tip van Yuna: schort aan als de tomaten erin gaan!",
  tags:["ui","knoflook","wortel","tomaat","bonen","aardappel","pasta"],
  ing:["1||hele grote ui(en)","4||teentje(s) knoflook","6||waspeen/-penen","150|g|gesneden prei","4,5||runderbouillonblokje(s)","1|hand|verse kruiden: tijm, oregano, selderij, peterselie","2||stengel(s) bleekselderij","1|potje|witte bonen (klein)","2|blik|tomatenblokjes","1500|ml|water","2||aardappel(s)","50|g|(rijst)pasta (optioneel)","||zwarte peper en tabasco","2|el|olie"],
  gear:["grote soeppan"],
  steps:[
    ["Snipper de ui en hak de knoflook. Snijd de waspeentjes en de bleekselderij in blokjes. Hak de kruiden fijn.",""],
    ["Schil de aardappels en snijd ze in blokjes.",""],
    ["Verhit de olie in de soeppan op middelhoog vuur. Fruit de ui ± 3 min glazig.",""],
    ["Doe knoflook en wortel erbij, dan de prei. 5 min sudderen en roeren.",""],
    ["Verkruimel de bouillonblokjes erover. Doe kruiden, bleekselderij en bonen erbij en roer 2 min.",""],
    ["Schort aan! Doe tomaat, water en aardappel erbij. Breng aan de kook.",""],
    ["Laat ± 20 min zacht koken, tot de aardappel zacht is.",""],
    ["Pasta erbij? Kook hem de laatste 10 min mee.",""],
    ["Maak op smaak met zwarte peper en tabasco.",""]
  ],
  check:["Olie om te fruiten toegevoegd.","Prei (150 g) en pasta (50 g): hoeveelheid geschat."]
},
{
  id:"linzensoep-laila", t:"Mama's linzensoep", land:"soep", van:"Mama", p:6, tijd:"35 min", prijs:1,
  intro:"Romige rode-linzensoep met komijn en gedroogde munt. Lekker met harissa en citroen.",
  tags:["linzen","ui","tomatenpuree","citroen"],
  ing:["40|g|roomboter","2||grote ui(en)","1||groot blik tomatenpuree","1||grote mok rode linzen","1|tl|komijnpoeder","4||runderbouillonblokken","2000|ml|warm water","2|el|gedroogde munt"],
  gear:["soeppan","staafmixer"],
  steps:[
    ["Uien fruiten in boter. Tomatenpuree en komijn erbij en blijven roeren.",""],
    ["Linzen, bouillon en water erbij, zacht koken tot de linzen gaar zijn (10–20 min).",""],
    ["Pureren, munt erdoor en nog even mixen.",""]
  ],
  check:["Zout: neem gerust de helft van de bouillonblokjes en geef smaak met munt, komijn en citroen.","Hoeveelheden die er niet bij stonden (olie, boter, water, kruiden): hoeveelheid geschat."]
},
{
  id:"courgettesoep", t:"Kaatje's courgettesoep", land:"soep", van:"Kaatje", p:4, tijd:"30 min", prijs:1,
  intro:"Snelle groene soep met mosterd en kerrie. Met zalm erbij is het een maaltijdsoep.",
  tags:["courgette","ui","knoflook"],
  ing:["2||courgette(s)","2||ui(en)","2||teentje(s) knoflook","0,5|el|mosterd","1|el|olie","1|tl|kerriepoeder","1|tl|paprikapoeder","1500|ml|kippen- of groentebouillon","||room, gruyère of croutons (optioneel)"],
  gear:["soeppan","staafmixer"],
  steps:[
    ["Stoof courgette, ui en knoflook in de olie. Mosterd, kerrie en paprika even meebakken.",""],
    ["Bouillon erbij, ± 20 min koken en pureren.",""]
  ],
  tip:"Maaltijdsoep: snijd rauwe zalm in stukjes en laat die na het pureren 2–3 minuten zacht meegaren tot de zalm niet meer glazig is.",
  check:[]
},
{
  id:"pastasalade-kaatje", t:"Kaatje's pastasalade (gevaarlijk lekker)", land:"soep", van:"Kaatje", p:6, tijd:"20 min", prijs:2,
  intro:"Vlinderpasta met cherrytomaatjes, zongedroogde tomaat, rucola en basilicumdressing.",
  tags:["pasta","tomaat","knoflook","kaas","noten"],
  ing:["500|g|vlinderpasta","500|g|cherrytomaatjes","2|potje|zongedroogde tomaatjes","150|g|rucola","50|g|Grana Padano","50|g|pijnboompitten","2||teentje(s) knoflook","8|el|olijfolie","30|g|basilicum (of pesto)"],
  gear:["pastapan","droge koekenpan","grote schaal","kaasschaaf"],
  steps:[
    ["Kook de pasta volgens de verpakking. Spoel koud af en laat uitlekken.",""],
    ["Rooster de pijnboompitten ± 3 min in de droge koekenpan op middelhoog vuur, tot ze goudbruin zijn. Blijf erbij: ze verbranden snel.",""],
    ["Halveer de cherrytomaatjes. Laat de zongedroogde tomaatjes uitlekken en snijd ze in reepjes.",""],
    ["Dressing: pers de knoflook, hak de basilicum fijn en meng met de olijfolie.",""],
    ["Meng pasta, tomaatjes, rucola en dressing in de grote schaal.",""],
    ["Schaaf de Grana Padano erover en strooi de pijnboompitten erop.",""]
  ],
  check:["Bereiding ontbrak: stappen toegevoegd.","Grana Padano en pijnboompitten (elk 50 g), cherrytomaatjes en rucola: hoeveelheid geschat."]
},
{
  id:"mosterdsoep", t:"Mosterdsoep", land:"soep", van:"vriendin", p:4, tijd:"1 u 15", prijs:1,
  intro:"Romige soep met grove mosterd, prei en aardappel.",
  tags:["aardappel","ui"],
  ing:["100|g|roomboter","2||prei(en)","3||aardappel(s)","1000|ml|water","2||kippenbouillontablet(ten)","100|g|grove mosterd","||zout en peper"],
  gear:["soeppan","staafmixer"],
  steps:[
    ["Snijd de preien in ringen en spoel ze goed in een vergiet. Schil de aardappels en snijd ze in blokjes.",""],
    ["Smelt de boter in de soeppan op middelzacht vuur. Smoor de prei ± 5 min tot hij zacht is.",""],
    ["Roer de helft van de mosterd erdoor.",""],
    ["Giet het water erbij en verkruimel de bouillontabletten erin.",""],
    ["Doe de aardappel en de rest van de mosterd erbij. Breng aan de kook.",""],
    ["Deksel erop en ± 1 uur zacht laten trekken.",""],
    ["Pureer de soep glad.",""],
    ["Proef. Maak op smaak met zout, peper en eventueel nog wat mosterd.",""]
  ],
  check:[]
},
{
  id:"linzensoep-lois", t:"Linzensoep à la Loïs", land:"soep", van:"Loïs", p:6, tijd:"40 min (+ nacht weken)", prijs:1,
  intro:"Linzensoep met bospeen, pompoen en verse spinazie in de kom.",
  tags:["linzen","wortel","ui","knoflook","spinazie","peper"],
  ing:["300|g|rode linzen","2||groentebouillonblok(ken)","2||knoflook-kruidenbouillonblok(ken)","1800|ml|water","5||bospeen/-penen","0,5||flespompoen","3||stengel(s) bleekselderij","2||grote ui(en)","1||rode peper(s)","3||teentje(s) knoflook","||zeezout en zwarte peper","200|g|spinazie"],
  gear:["kom om te weken","zeef","soeppan","staafmixer","soepkommen"],
  steps:[
    ["De avond ervoor: spoel de linzen en zet ze een nacht in ruim koud water.",""],
    ["Schil de pompoen met een dunschiller. Haal de pitten eruit en snijd hem in blokjes.",""],
    ["Snijd bospeen, bleekselderij en uien in stukken. Snijd de peper fijn en hak de knoflook.",""],
    ["Breng het water met de bouillonblokken aan de kook.",""],
    ["Doe peen, pompoen, ui en bleekselderij erin. 10 min koken.",""],
    ["Giet de linzen af. Doe ze met peper en knoflook in de soep. Nog 10 min koken, tot de linzen zacht zijn.",""],
    ["Pureer de soep. Maak op smaak met zout en peper.",""],
    ["Leg een handje rauwe spinazie in elke kom en schep de hete soep erop.",""]
  ],
  check:["Week- en kookstap voor de linzen toegevoegd."]
},
/* ============ PASTA ============ */
{
  id:"orzo-oven", t:"Romige citroen-orzo met kip", land:"pasta", tiktok:true, bron:"alisonhavens_ (Instagram)", p:4, tijd:"55 min", prijs:2,
  intro:"Alles op één bakplaat: de orzo garen in bouillon met kruidenkaas, tomaatjes en asperges, en de kip ligt erboven op een rooster. Al het lekkere vocht druppelt zo in de orzo. Idee gezien bij alisonhavens_ op Instagram; dit is onze eigen Nederlandse versie.",
  tags:["kip","orzo","pasta","asperges","tomaat","citroen","kaas"],
  ing:["300|g|orzo (risoni)","750|ml|kippenbouillon","2||kruidenkazen (Boursin knoflook & fijne kruiden, 150 g per stuk)","0,5||citroen (sap)","200|g|cherrytomaatjes","1|bos|groene asperges (± 250 g), in stukken","1|tl|Italiaanse kruiden","0,5|tl|uienpoeder","||zwarte peper","6||kippendijfilets (± 700 g)","2|el|olijfolie","1|tl|knoflookpoeder","1|tl|paprikapoeder","1|tl|citroenpeper of Italiaanse kruiden","30|g|roomboter"],
  gear:["oven","diepe bakplaat (ovenschaal met rand)","ovenrooster dat over de bakplaat past","grote kom","vleesthermometer (handig)"],
  steps:[
    ["Verwarm de oven voor op 200 °C (hetelucht 180 °C).",""],
    ["Strooi de orzo over de bakplaat. Leg de twee kruidenkazen er heel op.",""],
    ["Giet de bouillon en het citroensap erover. Verdeel de tomaatjes en asperges erover en bestrooi met de Italiaanse kruiden, uienpoeder en peper.",""],
    ["Meng in een kom de kip met olijfolie, knoflookpoeder, paprikapoeder, citroenpeper en wat peper.",""],
    ["Leg het rooster over de bakplaat en de kip erop. Op elk stuk kip een klontje boter.",""],
    ["35–45 minuten in de oven, tot de kip goudbruin is, het vocht helder en de binnenkant niet meer roze (74 °C), en de orzo zacht.",""],
    ["Haal het rooster eraf. Roer de gesmolten kaas door de orzo tot het romig is. Kip erbovenop en opdienen.",""]
  ],
  tip:"Geen rooster dat past? Leg de kip dan direct op de orzo, de orzo wordt dan nog smaakvoller. Bouillon en kruidenkaas zijn al zout: zout er niets meer bij. Grote eters: neem 400 g orzo en 1 liter bouillon.",
  check:["Eigen Nederlandse versie (grammen, °C, NL-supermarkt) van een idee van alisonhavens_ (Instagram)."]
},
{
  id:"pasta-tonijn", t:"Wendy's pasta tonijn", land:"pasta", van:"Wendy", p:2, tijd:"20 min", prijs:1, top:true, video:true,
  intro:"Pas op, je blijft hiervan eten!",
  tags:["pasta","tonijn","tomaat","ui","knoflook","courgette"],
  ing:["150|g|penne of macaroni","1|blik|gepelde tomaten","125|ml|crème fraîche","1||ui(en)","1||teentje(s) knoflook","1|blikje|tonijn op olie","1|tl|Italiaanse kruiden","1||runderbouillonblokje(s)","1|el|olijfolie","||peper","100|g|courgette of champignons (optioneel)","20|g|Parmezaanse kaas"],
  gear:["pastapan","koekenpan"],
  steps:[
    ["Zet water op en kook de pasta volgens de verpakking.",""],
    ["Snipper de ui en hak de knoflook. Snijd eventueel courgette of champignons in stukjes.",""],
    ["Verhit de olijfolie in de koekenpan op middelhoog vuur. Fruit ui, knoflook (en courgette of champignons) ± 4 min.",""],
    ["Doe tomaten, kruiden en het verkruimelde bouillonblokje erbij. Prak de tomaten fijn en laat ± 8 min sudderen.",""],
    ["Doe de tonijn met een beetje olie uit het blikje erbij. Roer crème fraîche en peper erdoor.",""],
    ["Giet de pasta af en schep hem door de saus. Laat alles nog 1 min samen warm worden: zo wordt hij extra romig. Kijk in het filmpje hoe Wendy het doet.","tonijn"],
    ["Rasp Parmezaan erover.",""]
  ],
  tip:"Restje opwarmen? Schep met een lepel pasta uit de pan in een koekenpan en warm hem kort op. Niet superheet: de crème fraîche zit erdoor.",
  check:["Knoflook werd genoemd bij de courgette maar stond niet in de lijst: toegevoegd.","Crème fraîche (125 ml), kruiden en Parmezaan: hoeveelheid geschat.","In het filmpje gebruikt Wendy macaroni: toegevoegd als keuze.","'Ik denk 1 minuut 30': opwarmen in de magnetron? Niet overgenomen."]
},
{
  id:"portobello", t:"Laura's gevulde portobello's met rucolapasta", land:"pasta", van:"Laura", p:2, tijd:"40 min", prijs:2, video:true,
  intro:"Gevulde portobello's uit de oven op spaghetti met rucola. 'Waanzinnig lekker, ook voor niet-vegetariërs!'",
  tags:["pasta","kaas","knoflook","citroen","noten"],
  ing:["2||teentje(s) knoflook","2||portobello('s)","4||takje(s) peterselie","4|el|Parmezaanse kaas (of Pecorino)","4|el|olijfolie","0,5|tl|tijm","125|ml|crème fraîche","0,5|el|citroensap","2|el|pijnboompitten","150|g|spaghetti","||zout","30|g|rucola"],
  gear:["koekenpan","ovenschaal ± 20×30 cm","pastapan","oven"],
  steps:[
    ["Verwarm de oven voor op 175 °C. Hak de knoflook fijn. Veeg de portobello's schoon, draai de steeltjes eruit en snijd die klein.","porto"],
    ["Knip de peterselie fijn en meng met de helft van de kaas.",""],
    ["Verhit 1 el olie in de koekenpan op middelhoog vuur. Bak de helft van de knoflook met de steeltjes en tijm ± 3 min.",""],
    ["Roer crème fraîche, 1 el pijnboompitten en het peterseliemengsel erdoor.",""],
    ["Vet de ovenschaal in met een beetje olie. Leg de portobello's erin en vul ze.",""],
    ["Sprenkel 2 el olie en het citroensap erover. Strooi de rest van de kaas en de laatste pijnboompitten erop.",""],
    ["Bak ± 20 min, tot de kaas goudbruin is en de portobello zacht.",""],
    ["Kook ondertussen de spaghetti volgens de verpakking.",""],
    ["Giet af. Meng met de gescheurde rucola, de rest van de knoflook, de laatste olie en een snufje zout.",""],
    ["Leg de portobello's op de spaghetti.",""]
  ],
  check:["Pijnboompitten werden in de bereiding gebruikt maar stonden niet bij de ingrediënten: toegevoegd.","Pijnboompitten: 1 el in de vulling, 1 el erover."]
},
{
  id:"kipragout", t:"Kipragout met Wendy's rijst en broccoli", land:"nl", van:"Wendy", p:2, tijd:"35 min", prijs:2,
  intro:"Comfortfood op twee pitten: Wendy's luchtige rijst, ragout uit een pot opgepept met gefruite rode ui en knoflook, en broccoli. Snel, weinig afwas. Kijk in het filmpje hoe Wendy het doet.",
  tags:["kip","rijst","broccoli","ui","knoflook"],
  ing:["250|ml|rijst (1 vol glas), gekookt volgens Wendy's rijst-recept","1||pot kippenragout (Moeke's Kippenragout of een andere goede ragout)","1||rode ui, in blokjes","2||teentjes knoflook, fijngehakt","1|el|roomboter","1||broccoli, in roosjes","1||kippenbouillonblokje (broccoli)","||zwarte peper"],
  gear:["pan met deksel (rijst)","pan met deksel (broccoli)","wok of hapjespan met deksel"],
  steps:[
    ["Kook de rijst zoals in Wendy's rijst-recept: slaolie, knoflook, een half uitje en een kippenbouillonblokje, dan 1 vol glas rijst en iets meer dan 1 glas water. Het eerste deel van het filmpje laat zien hoe.","kipragout"],
    ["Smelt de boter in de wok op middelhoog vuur. Fruit de rode ui 3 minuten, knoflook erbij, nog 1 minuut.",""],
    ["Stoom de broccoli in een pan met een bodempje water en het kippenbouillonblokje, 5–6 minuten tot beetgaar. Giet af.",""],
    ["Schep de ragout uit de pot bij de ui en roer door. Zacht laten warmen tot het borrelt, roer af en toe. Schep de broccoli erdoor.",""],
    ["Peper erover en opdienen met de rijst.",""]
  ],
  tip:"Ragout uit een pot is al zout: doe er geen zout meer bij. Lekker met een kneepje citroen of wat peterselie erover.",
  check:["Recept opgeschreven uit Wendy's filmpje (19 dec 2026). Hoeveelheden ingeschat: Wendy checkt nog even.","Broccoli: Whisper hoorde 'een kutje broccoli, getroomd met een kitbouillon... in de pan... en afgroten'. Opgevat als: broccoli gestoomd met kippenbouillon en afgegoten. Een heel blokje of minder?","Het tweede deel (ragout met rode ui en boter) is in het filmpje niet te verstaan: laten staan."]
},
{
  id:"aardappeltjes", t:"Aardappeltjes uit eigen tuin", land:"nl", van:"Wendy", p:4, tijd:"35 min", prijs:1, video:true,
  intro:"Goudbruin gebakken aardappeltjes. Iedereen graait ze zo uit de schaal.",
  tags:["aardappel","knoflook","ui"],
  ing:["1000|g|kleine aardappeltjes of krieltjes","3|el|olie of bakboter","2||teentje(s) knoflook","||zout en peper","1|tl|paprikapoeder of verse kruiden"],
  gear:["grote pan met deksel","schaal"],
  steps:[
    ["Was de aardappeltjes. Snijd grote in blokjes of halveer ze.",""],
    ["Kook ze ± 8 min voor in water met een snufje zout. Giet af en laat 5 min uitdampen: dan worden ze knapperiger.","aard2"],
    ["Verhit de olie in de grote pan op middelhoog vuur. Bak de aardappels ± 15–20 min goudbruin. Schep elke paar minuten om. Leg de deksel er af en toe even op.","aard1"],
    ["Pers de knoflook. Doe knoflook en kruiden de laatste 2 min erbij.",""],
    ["Proef en strooi zout en peper erover.",""]
  ],
  check:["Hoeveelheden en kruiden geschat uit de video's. Wendy, wat doe jij er nog op? Hoeveelheid geschat."]
},
{
  id:"tortilla-quiche", t:"Tortilla-quiche", land:"mx", van:"Instagram-inspiratie", p:2, tijd:"35 min", prijs:1,
  intro:"Een tortilla als bodem, gevuld met ei, hüttenkäse, spinazie en kaas. Snel en eiwitrijk.",
  tags:["ei","tortilla","spinazie","kaas","paprika","yoghurt"],
  ing:["1||grote tortilla('s)","4||ei(eren)","100|g|hüttenkäse","1|hand|spinazie","0,5||rode paprika('s)","50|g|geraspte kaas","||zout en peper","1|tl|olie (invetten)"],
  gear:["ronde ovenschaal","kom","garde of vork","oven"],
  steps:[
    ["Verwarm de oven voor op 180 °C.",""],
    ["Vet de ovenschaal in en leg de tortilla erin.",""],
    ["Klop eieren en hüttenkäse los in een kom. Zout en peper erbij.",""],
    ["Snijd de paprika in blokjes.",""],
    ["Giet het eimengsel op de tortilla. Verdeel paprika en spinazie erover.",""],
    ["Strooi de kaas erop.",""],
    ["Bak ± 20–25 min, tot het ei in het midden gestold is.",""],
    ["Snijd in punten.",""]
  ],
  check:["Nagemaakt naar een Instagram-filmpje. Dat filmpje is van iemand anders, dus staat het hier niet bij."]
},
{
  id:"msemmen", t:"Msemmen (Marokkaanse pannenkoekjes)", land:"ma", van:"Wendy's favoriet", p:15, tijd:"2 u", prijs:1, eenheid:"stuks",
  intro:"Vierkante, gelaagde platbroodjes. Lekker met honing of kaas. Het vouwen zie je het best in een filmpje: kijk hieronder bij een Marokkaanse kok.",
  tags:["kaas"],
  ing:["360|g|bloem","150|g|fijne griesmeel","1|tl|zout","300|ml|lauw water","50|g|gesmolten boter","50|ml|zonnebloemolie","50|g|fijne griesmeel (om te strooien)","||honing of kaas om te serveren"],
  gear:["grote schaal","schone doek","ingeolied werkblad","grote koekenpan"],
  steps:[
    ["Meng bloem, griesmeel en zout in de grote schaal.",""],
    ["Giet het lauwe water er beetje bij beetje bij, tot je een bal hebt die niet plakt.",""],
    ["Kneed 10 min. Smeer in met wat olie en laat 20 min rusten onder een doek.",""],
    ["Maak met geoliede handen bolletjes zo groot als een tennisbal. Insmeren, afdekken en 15 min laten rusten.",""],
    ["Duw een bolletje op het geoliede werkblad zo dun uit dat je er bijna doorheen kijkt.",""],
    ["Smeer er wat gesmolten boter over en strooi er griesmeel op.",""],
    ["Vouw boven- en onderkant naar het midden, dan links en rechts: een vierkantje. Doe dit met alle bolletjes en laat ze 15 min rusten.",""],
    ["Duw een vierkantje 3× zo groot. Smeer er een beetje boter op.",""],
    ["Verhit wat olie in de koekenpan op middelhoog vuur. Bak het vierkantje ± 2 min per kant. Keer nog een paar keer, tot beide kanten goudbruin zijn (± 5 min in totaal).",""],
    ["Doe hetzelfde met de rest. Serveer met honing of kaas.",""]
  ],
  tip:"Hij mag opbollen tijdens het bakken: even plat drukken. Hij moet taai-zacht zijn, maar niet rauw.",
  kijk:[["Kuzina With Simo (Marokkaanse kok, YouTube)","https://www.youtube.com/results?search_query=Kuzina+With+Simo+How+To+Make+Msemen"],["Taste of Maroc: msemmen stap voor stap met foto's","https://tasteofmaroc.com/msemen-recipe/"]],
  check:["Baktijd per stuk (± 5 min): hoeveelheid geschat."]
},
{
  id:"quinoa-ontbijt", t:"Quinoa-ontbijt voor een rustige bloedsuiker", land:"bak", van:"vriendin", p:2, tijd:"20 min", prijs:2,
  intro:"Warm ontbijt van quinoa in amandelmelk met kaneel, noten en bessen. Vult lang en houdt je bloedsuiker rustig.",
  tags:["noten","bessen","kaneel"],
  ing:["150|g|quinoa (biologisch)","250|ml|amandelmelk","200|ml|water","1|tl|kaneel","30|g|amandelen of andere noten","100|g|bosbessen of gojibessen"],
  gear:["fijne zeef","pannetje met deksel","koekenpan voor de noten"],
  steps:[
    ["Spoel de quinoa in een fijne zeef onder de kraan. Zo is hij minder bitter.",""],
    ["Breng amandelmelk, water en quinoa aan de kook in het pannetje.",""],
    ["Zet het vuur laag. Deksel erop en ± 15 min zachtjes koken, af en toe roeren, tot het vocht op is.",""],
    ["Rooster ondertussen de noten ± 3 min in een droge koekenpan.",""],
    ["Schep in kommen. Strooi kaneel, bessen en noten erover.",""]
  ],
  check:["Vocht verhoogd naar ± 450 ml (amandelmelk + water): 250 ml was te weinig voor 150 g quinoa. Hoeveelheid geschat.","Kaneel: 1 tl in plaats van 3 tl."]
},
{
  id:"wortelsoep", t:"Wortelsoep met kip en kokos", land:"soep", van:"vriendin", p:6, tijd:"45 min", prijs:1,
  intro:"Romige wortelsoep met gember en koriander die je makkelijk een maaltijdsoep maakt.",
  tags:["wortel","kipfilet","kip","ui","knoflook","kokos","gember","koriander"],
  ing:["1000|g|worteltjes","2000|ml|kippenbouillon","300|g|kipfilet","1||ui(en)","2||teentje(s) knoflook","2|cm|verse gember","1|tl|sambal","400|ml|kokosmelk","0,5|bos|verse koriander"],
  gear:["soeppan","staafmixer"],
  steps:[
    ["Breng de bouillon aan de kook. Leg de kipfilet erin.",""],
    ["Laat ± 15 min zacht koken, tot de kip vanbinnen niet meer roze is en het vocht helder is. Haal hem eruit.",""],
    ["Schil de wortels en snijd ze in stukken. Snipper de ui, hak de knoflook en rasp de gember.",""],
    ["Doe wortel, ui, knoflook, gember en sambal in de bouillon. Laat ± 20 min zacht koken, tot de wortel zacht is.",""],
    ["Snijd ondertussen de kip in stukjes.",""],
    ["Pureer de soep glad.",""],
    ["Doe kip en kokosmelk erbij en warm 3 min door. Strooi gehakte koriander erover.",""]
  ],
  tip:"Lekker met taugé, rijstmie of lente-ui erdoor.",
  check:["Kooktijden stonden er niet bij: aangevuld.","Gember, sambal en koriander: hoeveelheid geschat."]
},
/* ============ HOLLANDS ============ */
{
  id:"zuurkoolstamp", t:"Super lekkere zuurkoolstamp", land:"nl", van:"Wendy", p:3, tijd:"1 u 20", prijs:2, top:true, video:true,
  intro:"Zuurkool met speklappen, mosterd, balsamico en appelmoes. Uit Wendy's eigen handschrift.",
  tags:["zuurkool","aardappel","spek","knoflook"],
  ing:["1500|g|kruimige aardappels","500|g|zuurkool (1 zak, bijv. biologische of kruidenzuurkool)","3||speklap(pen), ongekruid","50|g|Blue Band of andere bakboter","50|ml|kookroom","3|tl|Zaanse mosterd (grote theelepels)","1||kippenbouillonblokje(s)","||zwarte peper en zout uit de molen","2||teentje(s) knoflook","3|el|balsamicocrème met sinaasappel (bijv. Italiamo, Lidl)","300|g|appelmoes"],
  gear:["koekenpan met deksel","kookpan","stamper of vork"],
  steps:[
    ["Schil de aardappels en snijd ze in blokjes. Snijd 1 teentje knoflook in schijfjes en hak het andere fijn.",""],
    ["Verhit een flinke scheut bakboter in de koekenpan tot hij heel heet is. Bak de speklappen aan één kant krokant. De andere kant blijft nog rauw. Zet het vuur dan laag.",""],
    ["Doe in de kookpan de zuurkool met het vocht uit de zak en een heel klein beetje water. Laat ± 15 min voorgaren op laag vuur. Leg op iedere speklap een flinke theelepel Zaanse mosterd, wat zwarte peper en een klein beetje zout. Schep dan alle zuurkool met vocht op de speklappen.","zk1"],
    ["Leg de knoflookschijfjes erbij en verkruimel ½ bouillonblokje over de zuurkool. Deksel erop en ± 30 min op laag vuur laten sudderen, tot de speklappen gaar zijn: vanbinnen niet meer roze en het vlees is zacht. Zo krijgt de zuurkool de smaak van het spek.","zk2"],
    ["Kook ondertussen de aardappels met het andere ½ bouillonblokje en de gehakte knoflook ± 20 min, tot ze kruimig zijn. Giet af en vang het kookvocht op.",""],
    ["Schep een flinke scheut balsamicocrème door de zuurkool. Haal de speklappen eruit en snijd ze in stukjes. Wil je ze krokant? Bak ze straks nog even op in de lege aardappelpan.","zk3"],
    ["Prak de aardappels in een pan met een beetje kookvocht. Maak de stamp smeuïg met de rest van de boter, de room, een beetje balsamicocrème en zwarte peper. Nog te stijf? Een scheutje kookvocht erbij.","zk4"],
    ["Schep de stamp op de zuurkool en leg het spek erbij. Zet er appelmoes naast.",""]
  ],
  tip:"Minder zuur? Gebruik bij het voorgaren een scheutje appelsap in plaats van water, laat de zuurkool langer sudderen (± een uur) en spoel hem liever niet af: dan verdwijnen smaak en vitamines. Werk niet alleen met melk of boter: met het kookvocht van de aardappels wordt de stamp veel lekkerder. Extra zout is niet nodig: de bouillon en het zout op de speklappen zijn genoeg. Geen balsamicocrème? Neem 1 eetlepel balsamico-azijn. Bij 4 personen: 4 speklappen en 4 theelepels mosterd.",
  check:["Kookroom en balsamicocrème stonden wel bij de ingrediënten maar niet in de bereiding: met de video's aangevuld (balsamico door de zuurkool én door de stamp).","Aardappels: Wendy zegt '1,5 kilo' in video 1 (was 1200 g ongeschild). Geschild of ongeschild gewogen? De oude verhouding 2:1 uit de tip is weggehaald.","Knoflook: in video 2 gaat knoflook in schijfjes bij de zuurkool en 'een beetje knoflook' bij het kookwater (was: hele teen bij de zuurkool).","Speklappen: aan één kant heet aanbakken, andere kant rauw (video 1 en 2). Was: zacht bakken op laag vuur.","Zuurkool voorgaren: Wendy zegt 'een kwartiertje' (was ± 30 min).","Bakboter (50 g) en appelmoes (300 g): hoeveelheid geschat.","Video 1: 'Zo lang het loopt, het is een uur' is onverstaanbaar. Totale tijd 1 u 20 laten staan."]
},
/* ============ UIT WENDY'S KOOKBOEK ============ */
{
  id:"pompoensoep-bas", t:"Bas' magnifieke pompoensoep", land:"soep", van:"Bas", p:12, tijd:"1 u 15", prijs:2,
  intro:"Romige pompoensoep met rode peper en kurkuma, met sambalbroodjes erbij. Van Bas, een spontane ontmoeting op het Chili Fest. Goed in te vriezen.",
  tags:["ui","knoflook","peper","koriander"],
  ing:["3000|g|pompoen","400|g|slagroom","3||teentje(s) knoflook","2||sjalot(ten)","1||rode peper(s)","3||kippenbouillonblokje(s)","2|el|lichte sojasaus","2|el|Tabasco","1|tl|kurkuma","1|el|zeezout (op smaak)","||versgemalen peper","2|el|arachideolie","3|el|Shaoxing-rijstwijn of droge sherry","2500|ml|koud water","1200|g|crème fraîche (garnering)","300|g|taugé (garnering)","6||bosuitje(s) (garnering)","1|bos|verse koriander","6||rookworst(en) (optioneel)","12||kleine afbakbroodje(s)","50|g|roomboter (broodjes)","3|el|sambal oelek (broodjes)"],
  gear:["grote braadpan met deksel","staafmixer of blender","grill of oven met grillstand","bakplaat","soepkommen"],
  steps:[
    ["Snijd de pompoen in parten. Schep pitten en draden eruit met een lepel.",""],
    ["Schil de parten en snijd het vruchtvlees in grove stukken.",""],
    ["Snipper de sjalotten. Snijd de rode peper in dunne ringetjes, met de pitjes erin.",""],
    ["Pel de knoflook en snijd hem zo fijn mogelijk.",""],
    ["Maak de pan heel heet op hoog vuur. Doe de arachideolie erin.",""],
    ["Bak sjalot, peper, knoflook en kurkuma. Blijf goed roeren.",""],
    ["Wordt de sjalot glazig? Blus af met de rijstwijn of sherry.",""],
    ["Doe de pompoen erin. Giet koud water erbij tot de pompoen net onder staat. Deksel erop.",""],
    ["Kookt het? Zet het vuur middel-laag en laat 30–40 min zacht borrelen tot de pompoen zacht is. Roer af en toe, zodat niets aanbakt.",""],
    ["Rookworst erbij? Leg hem heel in de soep. Haal hem er na 20 min uit, laat iets afkoelen en snijd hem in reepjes.",""],
    ["Pureer de soep met de staafmixer. Of laat hem langer pruttelen tot hij stevig dik is.",""],
    ["Roer slagroom, bouillonblokjes, sojasaus, zout en peper erdoor.",""],
    ["Doe de Tabasco er beetje bij beetje bij en blijf proeven. Hij mag iets pittiger, want de crème fraîche komt er nog bij. Zet de soep op een laag pitje.",""],
    ["Verwarm de grill (of de oven op grillstand, ± 220 °C).",""],
    ["Snijd de broodjes doormidden. Smeer ze rood in met sambal en leg er een reepje boter op.",""],
    ["Leg ze op de grill met de buitenkant naar beneden. ± 3 min, tot de onderkant knapperig is.",""],
    ["Draai ze om en grill nog ± 2 min, tot de boter gesmolten is. Zet ondertussen de soepkommen even op of naast de grill om warm te worden.",""],
    ["Doe bosui-ringetjes, taugé en worstreepjes in de warme kommen.",""],
    ["Schep de soep erop. Klodder crème fraîche erop en blaadjes koriander erover. Warm broodje erbij!",""]
  ],
  tip:"3 kg pompoen = 3 pompoenen van ± 1 kg, of 1 grote. Geen sjalotten? Neem 1 middelgrote ui. 400 g slagroom = 2 kleine bekertjes. Tabasco: 2 el staat zo in het kookboek, begin met de helft. Extra lekker: geef de pompoen eerst een rooksmaakje op de barbecue. Koemelkvrij? Sla de crème fraîche over of neem koemelkvrije room. Kon Poei!",
  check:["Garnering stond per 2 personen: omgerekend naar 12 personen (×6).","Water stond niet in de lijst: toegevoegd (± 2,5 liter, hoeveelheid geschat).","Rookworst is optioneel (voor niet-vegetariërs).","Broodjes pas na de soep gegrild, zodat ze warm op tafel komen. Grilltemperatuur en aantal broodjes (12): hoeveelheid geschat."]
},
{
  id:"broccolisoep-inge", t:"Inge's broccolisoep", land:"soep", van:"Inge", p:4, tijd:"35 min", prijs:1,
  intro:"Snelle groene soep die je eindeloos kunt variëren: met zalm, garnalen, kruidenkaas of geroosterde noten.",
  tags:["ui","knoflook","aardappel"],
  ing:["800|g|broccoli","2||ui(en)","2||teentje(s) knoflook","1|el|olie, ghee of roomboter","1000|ml|water","1|el|biologisch bouillonpoeder","1||aardappel(s) of zoete aardappel(s) (optioneel, voor binding)","100|ml|slagroom, crème fraîche of kokosmelk","||peper en kruiden naar smaak","||topping: zalmsnippers, garnalen, kruidenkaas of geroosterde walnoten"],
  gear:["soeppan","staafmixer"],
  steps:[
    ["Snijd de broccoli in roosjes. Snijd de steeltjes klein.",""],
    ["Snipper de uien en hak de knoflook fijn.",""],
    ["Fruit ui, knoflook en broccolisteeltjes ± 5 min in de ghee of boter.",""],
    ["Giet het water erbij. Voeg de roosjes, het bouillonpoeder en eventueel de aardappel in blokjes toe.",""],
    ["Laat 15–20 min koken tot alles zacht is.",""],
    ["Pureer de soep glad.",""],
    ["Roer de room, crème fraîche of kokosmelk erdoor. Breng op smaak met peper en kruiden.",""],
    ["Schep in kommen en maak af met je topping.",""]
  ],
  tip:"Maaltijdsoep: snijd een rauwe zalmmoot in stukjes en laat die na het pureren 1–2 min meegaren tot hij niet meer glazig is. Werkt ook met bloemkool, courgette, paprika of venkel.",
  check:["Water stond niet in de lijst: toegevoegd.","Hoeveelheid geschat: aantal personen (4), water, bouillonpoeder en room.","Bouillonpoeder: 1 el voor 1 liter, hoeveelheid geschat."]
},
{
  id:"thaisoep-siem", t:"Siem's pittige Thaise soep", land:"soep", van:"Siem", p:4, tijd:"45 min", prijs:2,
  intro:"Rode curry met kokosmelk, gerookte tofu en veel groente. Als soep of over rijst. Hoe langer hij staat, hoe lekkerder.",
  tags:["ui","knoflook","tomaat","paprika","kokos","peper","koriander","yoghurt"],
  ing:["1||ui(en)","0,75|potje|rode currypasta (Sinwah, van de toko)","2||paksoi","200|g|oesterzwammen","4||tomaat(en)","1||paprika('s)","200|g|gerookte tofu","5||gedroogde rode peper(s)","2|blik|kokosmelk","200|ml|water","1||groentebouillonblokje(s)","8||teentje(s) knoflook","2|el|olie","4|el|magere kwark, Griekse yoghurt of crème fraîche light","1|hand|verse koriander","250|g|zilvervliesrijst of noodles (als maaltijd)"],
  gear:["grote soeppan"],
  steps:[
    ["Snipper de ui en hak de knoflook fijn.",""],
    ["Snijd paksoi, oesterzwammen, tomaten en paprika in stukken. Snijd de tofu in blokjes.",""],
    ["Verhit de olie in de soeppan op middelhoog vuur. Fruit ui, knoflook en 2 gedroogde pepertjes ± 3 min.",""],
    ["Bak de tofu mee tot hij goudbruin is (± 5 min). Vlees? Bak tot het vanbinnen niet meer roze is.",""],
    ["Roer de currypasta erdoor. Bak 2–3 min mee en schep veel om.",""],
    ["Bak de paprika en de oesterzwammen ± 3 min mee.",""],
    ["Doe de rest van de pepers erbij.",""],
    ["Giet de kokosmelk erbij.",""],
    ["Voeg het water en het bouillonblokje toe.",""],
    ["Doe de tomaten en de paksoi erbij.",""],
    ["Laat minstens 15–20 min zacht borrelen, niet te hard. Hoe langer, hoe lekkerder. Te dik? Scheutje water erbij.",""],
    ["Kook ondertussen de rijst of noodles volgens de verpakking.",""],
    ["Serveer als soep, of schep hem over rijst of noodles.",""],
    ["Klodder kwark of yoghurt in het midden en strooi er een berg verse koriander over.",""]
  ],
  tip:"Currypasta: een half tot driekwart potje, naar hoe pittig je hem wilt. In plaats van tofu kan ook vlees of vis. Maak extra veel en laat het een dag of twee staan: curry leeft! (Dan wel zonder vlees.) Groene curry kan ook: kook dan citroengras mee en knijp er op het laatst limoen over. Kin Khao!",
  check:["Olie om te fruiten toegevoegd.","Hoeveelheid geschat: oesterzwammen, knoflook (8 teentjes), water (± 200 ml), tofu (200 g), kwark (4 el) en rijst.","Kooktijd aangevuld.","Groente uit Siem's recept: paksoi, oesterzwammen, tomaat en paprika."]
},
{
  id:"pastasalade-sander", t:"Sander's pastasalade (Mmmmm…)", land:"soep", van:"Sander", p:4, tijd:"30 min", prijs:2,
  intro:"Glutenvrije pastasalade met tonijn, sperziebonen, ansjovis, kappertjes en ei, in laagjes op kropsla.",
  tags:["pasta","tonijn","sperziebonen","ui","paprika","ei","sla","tomaat"],
  ing:["250|g|glutenvrije pasta (rijst, boekweit of mais)","||zout","2|blik|tonijn op water","300|g|sperziebonen","1|blikje|ansjovis","1||grote ui(en)","1||rode paprika('s)","3|el|kappertjes","4||ei(eren)","1||krop sla","2||tomaat(en) (optioneel)","4|el|olijfolie","1|el|balsamicoazijn"],
  gear:["pastapan","pan voor bonen en eieren","grote schaal"],
  steps:[
    ["Kook de pasta al dente in water met wat zout. Spoel koud af.",""],
    ["Halveer de sperziebonen. Kook ze al dente (± 6 min) en spoel koud af.",""],
    ["Kook de eieren hard (10 min). Pel ze en snijd ze in parten.",""],
    ["Spoel alle groente goed.",""],
    ["Snijd de ui en de paprika in kleine blokjes. Snijd de ansjovis klein.",""],
    ["Meng ui, paprika, bonen, kappertjes, ansjovis en uitgelekte tonijn.",""],
    ["Schenk de olijfolie en een scheutje balsamico erover en meng.",""],
    ["Bekleed een schaal met kropsla.",""],
    ["Leg er om en om een handje pasta en een handje vulling op.",""],
    ["Maak af met de eieren en eventueel tomaten.",""]
  ],
  check:["Olijfolie en balsamico stonden alleen in de bereiding: toegevoegd aan de lijst.","De eieren werden in de bereiding niet genoemd: als garnering toegevoegd.","Kooktijden aangevuld.","Tomaten (2) en balsamico (1 el): hoeveelheid geschat."]
},
{
  id:"couscoussalade-daantje", t:"Daantje's overheerlijke couscoussalade", land:"soep", van:"Daantje", p:4, tijd:"25 min", prijs:2,
  intro:"Frisse vegetarische couscous met paprika, tomaat, verse kruiden, citroen-knoflookdressing en feta.",
  tags:["couscous","paprika","tomaat","feta","knoflook","citroen","koriander","munt"],
  ing:["300|g|couscous","300|ml|water","||zout","1|el|olijfolie","1|el|boter","3||lente-uitje(s)","1||grote gele paprika('s)","3||tomaat(en)","1|hand|verse platte peterselie","1|hand|verse koriander","1|hand|verse munt","75|ml|olijfolie (dressing)","1||citroen(en) (sap)","3||teentje(s) knoflook","||zout en peper","1||blok verse feta","||Turks brood en tzatziki (erbij)"],
  gear:["pan met deksel","grote kom"],
  steps:[
    ["Breng het water aan de kook met wat zout en 1 el olijfolie.",""],
    ["Haal de pan van het vuur. Roer de couscous erdoor en laat 5 min wellen.",""],
    ["Roer er een flinke lepel boter door, even op een laag pitje.",""],
    ["Snijd de lente-ui en de paprika in stukjes.",""],
    ["Haal het vruchtvlees uit de tomaten en snijd ze in stukjes. Zo wordt de salade niet drassig.",""],
    ["Meng de groente door de couscous.",""],
    ["Snijd peterselie, koriander en munt fijn en meng ze erdoor.",""],
    ["Dressing: meng 75 ml olijfolie met het citroensap en de geperste knoflook. Zout en peper erbij.",""],
    ["Roer de dressing door de couscous.",""],
    ["Snijd of verkruimel de feta erover.",""]
  ],
  tip:"Couscous bevat gluten. Lekker met Turks brood en tzatziki.",
  check:["Hoeveelheid geschat: aantal personen (4) en de verse kruiden (1 handje per soort)."]
},
{
  id:"nasi-laura", t:"Laura's vegetarische nasi", land:"wereld", van:"Laura", p:4, tijd:"35 min", prijs:1,
  intro:"Gebakken rijst met kerrie, sambal en veel groente. Met een eitje en kroepoek erbij.",
  tags:["rijst","ui","knoflook","peper","paprika","wortel","ei","koriander"],
  ing:["300|g|rijst (ongekookt)","2|el|zonnebloemolie","1||ui(en)","2||teentje(s) knoflook","1||rode peper","1|tl|sambal","1|tl|gele Surinaamse kerriepoeder","2|el|sojasaus","100|g|doperwten","3||lente-uitje(s)","1||paprika('s)","2||wortel(s)","150|g|kool (bijv. witte kool)","100|g|taugé","200|g|tofu of vega-blokjes (optioneel)","1|hand|verse koriander","4||ei(eren)","||kroepoek"],
  gear:["pan voor de rijst","wok","koekenpan"],
  steps:[
    ["Kook de rijst volgens de verpakking en laat hem helemaal afkoelen.",""],
    ["Snipper de ui, hak de knoflook fijn en snijd de rode peper in ringetjes.",""],
    ["Snijd de groente in stukjes.",""],
    ["Bak ui, knoflook, peper, sambal, kerriepoeder en sojasaus 2–3 min in de olie.",""],
    ["Tofu of vega-blokjes? Bak die nu eerst goudbruin mee.",""],
    ["Bak de groente mee tot hij beetgaar is (± 5 min).",""],
    ["Schep de afgekoelde rijst erdoor en bak alles goed warm.",""],
    ["Bak in een koekenpan per persoon een eitje.",""],
    ["Serveer met verse koriander, het eitje en kroepoek.",""]
  ],
  check:["Hoeveelheid geschat: het recept had geen hoeveelheden, alles is ingeschat voor 4 personen.","Het koken van de rijst is als stap toegevoegd."]
},
{
  id:"aardappels-sander", t:"Sander's roasted potatoes", land:"nl", van:"Sander", p:4, tijd:"55 min", prijs:1,
  intro:"Krieltjes uit de oven met rozemarijn, grof zeezout, puntpaprika, courgette en knoflook in de schil.",
  tags:["aardappel","paprika","courgette","knoflook"],
  ing:["1000|g|kleine aardappeltjes of krieltjes","||grof zeezout","3||takje(s) verse rozemarijn","2||rode puntpaprika's","1||courgette(s)","6||teentje(s) knoflook, in de schil","4|el|mooie olijfolie"],
  gear:["grote ovenschaal","oven"],
  steps:[
    ["Verwarm de oven voor op 220 °C.",""],
    ["Was de aardappeltjes goed. Snijd ze met schil in de lengte in tweeën of vieren.",""],
    ["Snijd de puntpaprika en de courgette in grove stukken.",""],
    ["Leg de aardappels in de ovenschaal, met paprika, courgette en knoflook eromheen.",""],
    ["Strooi zeezout en rozemarijn erover. Giet er royaal olijfolie over.",""],
    ["Rooster ± 45 min in de oven. Check en draai ze regelmatig om, tot ze goudbruin en zacht zijn.",""]
  ],
  tip:"Heerlijk met een kabeljauwfilet en een frisse salade, of gewoon zo. Zalig met zure mayo.",
  check:["Hoeveelheid geschat: het recept had geen hoeveelheden, alles is ingeschat voor 4 personen.","Hoeveelheden die er niet bij stonden (olie, boter, water, kruiden): hoeveelheid geschat."]
},
{
  id:"bolognese-wendy", t:"Wendy's verrukkelijke spaghetti bolognese", land:"pasta", van:"Wendy", p:4, tijd:"45 min", prijs:2,
  intro:"Bolognese met verse tomaten, paprika, champignons en courgette. Met een rucolasalade en Parmezaan.",
  tags:["rund","pasta","ui","knoflook","tomaat","paprika","courgette","sla","kaas"],
  ing:["500|g|rundergehakt","1|el|olie","1||grote ui(en)","3||teentje(s) knoflook","6||gewone tomaat(en)","2||runderbouillontablet(ten)","||zwarte peper","1||rode paprika('s)","0,5||gele paprika('s) (saus)","250|g|champignons","1||courgette(s)","2||laurierblad(eren)","1|tl|Italiaanse keukenkruiden of verse basilicum","1|snufje|Aromat","500|g|spaghetti","||zout (kookwater)","||harissa (aan tafel)","50|g|Parmezaanse kaas","75|g|rucola (salade)","2||tomaat(en) (salade)","0,5||gele paprika('s) (salade)","2|el|olijfolie (salade)","1|el|azijn (salade)"],
  gear:["wok met deksel","pastapan","slakom"],
  steps:[
    ["Snipper de ui en hak de knoflook fijn. Snijd de tomaten en de rode paprika in stukken.",""],
    ["Verhit de olie in de wok op middelhoog vuur. Bak het gehakt rul en bruin (± 5 min).",""],
    ["Bak ui en knoflook 2 min mee.",""],
    ["Doe de 6 tomaten in stukken erbij, met de rode paprika, de bouillontabletten, de laurier en de Italiaanse kruiden.",""],
    ["Deksel erop. Laat ± 25 min sudderen op laag vuur, tot de tomaten een lekker sausje zijn.",""],
    ["Snijd de champignons in plakjes, de courgette in blokjes en de halve gele paprika voor de saus in stukjes.",""],
    ["Kook de spaghetti in veel water met zout, volgens de verpakking.",""],
    ["Doe de champignons in de saus en laat ze 3 min meegaren.",""],
    ["Voeg de gele paprika en de courgette toe. Laat nog ± 5 min meegaren.",""],
    ["Breng op smaak met zwarte peper en Aromat. Haal de laurierblaadjes eruit.",""],
    ["Giet de spaghetti af. Schep er een paar lepels saus door: alleen het rode vocht, zonder gehakt of groente. Dan plakt de spaghetti niet.",""],
    ["Salade: meng rucola, tomaat en gele paprika met olijfolie, azijn en een snufje zout.",""],
    ["Zet saus, spaghetti, salade, harissa en Parmezaan op tafel.",""]
  ],
  tip:"Harissa pas aan tafel: dan kan iedereen (ook Yuna) zelf kiezen hoe pittig.",
  check:["Italiaanse kruiden stonden niet in de bereiding: toegevoegd bij de tomaten.","Olie om te bakken toegevoegd aan de lijst.","Kooktijd courgette aangevuld.","Champignons, rucola, Parmezaan en dressing: hoeveelheid geschat."]
},
{
  id:"bolognese-ricardo", t:"Ricardo's nog lekkerdere spaghetti bolognese", land:"pasta", van:"Ricardo", p:4, tijd:"3 u 30", prijs:2,
  intro:"Langzaam gepruttelde bolognese met rode wijn, bleekselderij en rozemarijn. Twee tot drie uur geduld, dan smult iedereen.",
  tags:["rund","pasta","ui","knoflook","wortel","selderij","tomaat","kaas"],
  ing:["1000|g|gehakt half-om-half","2||ui(en)","5||teentje(s) knoflook","3||stengel(s) bleekselderij","1||grote wortel(s)","1||runderbouillontablet(ten)","2||laurierblad(eren)","1||stengel(s) rozemarijn","300|ml|rode wijn","800|g|gepelde tomaten uit blik","3|el|olijfolie","500|g|spaghetti","||zout (kookwater)","100|g|geraspte kaas","50|g|Parmezaanse kaas"],
  gear:["braadpan","pastapan"],
  steps:[
    ["Snipper de uien en hak de knoflook fijn. Snijd bleekselderij en wortel klein.",""],
    ["Verhit de olijfolie in de braadpan op middelhoog vuur. Fruit de groenten met laurier en rozemarijn ± 5 min.",""],
    ["Voeg het gehakt toe en bak het rul en bruin (± 8 min).",""],
    ["Giet de wijn erbij. Laat ± 15 min koken tot de wijnsmaak eraf is.",""],
    ["Voeg de gepelde tomaten en de verkruimelde bouillontablet toe.",""],
    ["Laat de saus 2 à 3 uur op laag vuur pruttelen, deksel half erop. Te droog? Scheutje water erbij.",""],
    ["Kook de spaghetti in veel water met zout, volgens de verpakking.",""],
    ["Haal laurier en rozemarijn uit de saus.",""],
    ["Serveer de saus op de spaghetti met geraspte kaas en Parmezaan.",""]
  ],
  tip:"Tomaten: 800 g is 2 blikken van 400 g. Wijn: 300 ml is ongeveer 2 volle glazen. Wil je hem voller? Neem 2 bouillontabletten of 3 laurierblaadjes.",
  check:["Hoeveelheid geschat: bleekselderij (3 stengels, 'een paar').","Stap om laurier en rozemarijn eruit te halen toegevoegd.","Wijn, olie en kaas: hoeveelheid geschat."]
},
{
  id:"lasagna-ricardo", t:"Ricardo's lasagne bolognese", land:"pasta", van:"Ricardo", p:4, tijd:"4 u (incl. saus)", prijs:2,
  intro:"Ricardo's langzame bolognese in laagjes met zelfgemaakte bechamel, ham en kaas.",
  tags:["rund","pasta","ui","knoflook","wortel","selderij","tomaat","kaas"],
  ing:["1000|g|gehakt half-om-half","2||ui(en)","5||teentje(s) knoflook","3||stengel(s) bleekselderij","1||grote wortel(s)","1||runderbouillontablet(ten)","2||laurierblad(eren)","1||stengel(s) rozemarijn","300|ml|rode wijn","800|g|gepelde tomaten uit blik","3|el|olijfolie","85|g|echte roomboter","85|g|bloem","1000|ml|melk","1|snufje|nootmuskaat","||zout en peper","250|g|lasagnebladen (om te koken)","1|el|olie (kookwater)","150|g|plakjes ham","150|g|geraspte kaas","50|g|Parmezaanse kaas"],
  gear:["braadpan","2 steelpannen","grote pan voor de bladen","emmer of bak koud water","ovenschaal","oven"],
  steps:[
    ["Saus: snipper de uien, hak de knoflook en snijd bleekselderij en wortel klein.",""],
    ["Verhit de olijfolie in de braadpan op middelhoog vuur. Fruit de groenten met laurier en rozemarijn ± 5 min.",""],
    ["Bak het gehakt erbij rul en bruin (± 8 min).",""],
    ["Giet de wijn erbij en laat ± 15 min koken tot de wijnsmaak eraf is.",""],
    ["Doe tomaten en verkruimelde bouillontablet erbij. Laat 2 à 3 uur op laag vuur pruttelen. Te droog? Scheutje water.",""],
    ["Haal laurier en rozemarijn uit de saus. Verwarm de oven voor op 200 °C.",""],
    ["Bechamel: smelt de boter in een steelpan op laag vuur. Niet bruin laten worden.",""],
    ["Roer de bloem er beetje bij beetje door. 1 min roeren: dit heet een roux.",""],
    ["Verwarm in een andere pan de melk tot hij bijna kookt.",""],
    ["Roer de melk scheutje voor scheutje door de roux, tot de saus iets dikker is dan slagroom. Te dik? Nog een scheutje melk.",""],
    ["Breng op smaak met nootmuskaat, zout en peper.",""],
    ["Breng een grote pan water met zout en de olie aan de kook. Kook de lasagnebladen ± 8–10 min (kijk op de verpakking), tot ze zacht maar nog stevig zijn.",""],
    ["Laat ze afkoelen in een emmer koud water. Leg ze daarna los op een bord: zo plakken ze niet.",""],
    ["Vul de ovenschaal: bechamel, bolognese, ham, geraspte kaas, Parmezaan, lasagnebladen.",""],
    ["Herhaal tot alles op is. Eindig met bechamel, bolognese, ham, geraspte kaas en Parmezaan.",""],
    ["Bak ± 30 min in de oven op 200 °C, tot hij borrelt en goudbruin is.",""]
  ],
  tip:"Tomaten: 800 g is 2 blikken van 400 g. Wijn: 300 ml is ongeveer 2 volle glazen. Wil je hem voller? Neem 2 bouillontabletten of 3 laurierblaadjes. Boter: 85 g is ongeveer ⅓ pakje.",
  check:["De bolognesesaus is die van Ricardo's spaghetti bolognese: ingrediënten en stappen hier overgenomen.","Hoeveelheid geschat: bloem, lasagnebladen, ham, geraspte kaas, wijn en olie.","Kooktijd lasagnebladen: ± 8–10 min, kijk op de verpakking."]
},
{
  id:"pompoensoep-humphrey", t:"Humphrey's Thaise pompoensoep", land:"soep", van:"Humphrey", p:4, tijd:"40 min", prijs:1,
  intro:"Pompoensoep met citroengras, peper en kokosmelk. Met rijst en kip erbij is het een volle maaltijd.",
  tags:["kokos","knoflook","peper","koriander"],
  ing:["1|el|olie","1|el|boter","2||teentje(s) knoflook","2||sjalotje(s)","2||rode pepertje(s)","2||stengel(s) citroengras","1000|ml|kippenbouillon","1000|g|pompoen in blokjes","400|ml|kokosmelk","1|hand|basilicumblaadjes of koriander","1|hand|taugé"],
  gear:["soeppan","staafmixer"],
  steps:[
    ["Hak knoflook, sjalotjes en pepertjes fijn. Kneus het citroengras.",""],
    ["Verhit olie en boter in de pan. Fruit knoflook, sjalot, peper en citroengras.",""],
    ["Giet de bouillon erbij en breng aan de kook.",""],
    ["Voeg de pompoen toe. Laat ± 20 min garen tot hij zacht is. Roer af en toe.",""],
    ["Haal het citroengras eruit.",""],
    ["Pureer de soep.",""],
    ["Roer pas daarna de kokosmelk erdoor.",""],
    ["Strooi gescheurde basilicum of koriander met taugé erover.",""]
  ],
  tip:"Volwaardige maaltijd: serveer met rijst en stukjes gekookte kip.",
  check:["Het recept had geen ingrediëntenlijst: hoeveelheden geschat voor 4 personen.","Hoeveelheden die er niet bij stonden (olie, boter, water, kruiden): hoeveelheid geschat."]
},
{
  id:"noedelsoep-aida", t:"Aïda's Thaise noedelsoep", land:"soep", van:"Aïda", p:4, tijd:"40 min", prijs:2,
  intro:"Maaltijdsoep met groene curry, sereh, gember, kokosmelk en bami. Kan prima zonder vlees.",
  tags:["sperziebonen","courgette","linzen","rund","gember","koriander","peper","kokos","knoflook","pasta"],
  ing:["1|hand|sperziebonen","1|hand|broccoli","1|hand|lente-ui","1|hand|courgette","1||stengel(s) sereh (citroengras)","2|cm|verse gember","2||teentje(s) knoflook","||gemalen peper","2||runderbouillonblokje(s)","1000|ml|heet water","6|el|rode linzen","1|el|vissaus","2||kleine rawit-peper(s)","1|tl|groene Thaise currypasta (flinke)","1|hand|taugé","1|hand|verse koriander, gehakt","250|g|rosbief- of biefstukreepjes (optioneel)","2|el|zoete sojasaus (marinade)","1|el|sesamolie (marinade)","400|ml|kokosmelk","1|el|olie (wokken)","250|g|bami (of rijstnoedels)"],
  gear:["vijzel","soeppan","wok","pan voor de bami","grote soepkommen"],
  steps:[
    ["Meng de zoete sojasaus en de sesamolie in een kom. Schep de vleesreepjes erdoor en laat marineren terwijl je verder gaat.",""],
    ["Kneus de sereh in de vijzel en rasp de gember.",""],
    ["Breng het water met de bouillonblokjes aan de kook in de soeppan.",""],
    ["Voeg rode linzen, sereh en gember toe. Houd warm op klein vuur.",""],
    ["Snijd de groente in stukjes en hak de knoflook fijn.",""],
    ["Verhit de olie in de wok op hoog vuur. Wok het vlees met lente-ui en knoflook ± 2 min, tot het niet meer rood is.",""],
    ["Doe de groente erbij, behalve taugé en koriander. Flink omscheppen.",""],
    ["Roer de pepertjes en de groene curry erdoor.",""],
    ["Giet de bouillon met sereh en gember erbij.",""],
    ["Voeg kokosmelk, koriander en vissaus toe. Laat zacht doorkoken tot de linzen gaar zijn (± 10 min).",""],
    ["Kook in een aparte pan de bami 5 min. Spoel af onder koud water.",""],
    ["Doe vlak voor het opdienen de taugé in de soep.",""],
    ["Leg de bami onderin de soepkom en schep de soep erop. Eventueel nog wat zoete sojasaus en peper erover.",""]
  ],
  tip:"Glutenvrij? Neem rijstnoedels in plaats van bami.",
  check:["Kokosmelk stond niet in de lijst: toegevoegd.","Olie om te wokken toegevoegd.","Hoeveelheid geschat: knoflook, kokosmelk, vlees, bami en de marinade (2 el sojasaus, 1 el sesamolie)."]
},
{
  id:"couscous-kip-humphrey", t:"Humphrey's couscous met kip en gekarameliseerde ui", land:"ma", van:"Humphrey", p:4, tijd:"1 u 15", prijs:2,
  intro:"Kip in saffraanbouillon met kikkererwten, en zoete ui met honing, rozijnen en kaneel.",
  tags:["kip","couscous","kikkererwten","ui","koriander","gember","kaneel"],
  ing:["1||hele biologische kip","1|tl|kurkuma","1|tl|gemberpoeder","1|tl|versgemalen peper","||zout","3|el|zonnebloemolie","2|el|olijfolie","1||witte ui(en)","10||saffraandraadje(s)","1500|ml|kippenbouillon","1|hand|gehakte peterselie","1|hand|gehakt korianderblad","100|g|kikkererwten uit blik, afgespoeld","3||witte ui(en) (gekarameliseerd)","100|g|rozijnen","1|el|boter","4|el|honing","1|tl|kaneel","300|g|couscous","300|ml|kokend water (couscous)"],
  gear:["braadpan","koekenpan","kom voor de couscous"],
  steps:[
    ["Snijd de kip in 8 stukken (of vraag het de slager). Wrijf ze in met kurkuma, gember, peper en zout.",""],
    ["Verhit beide oliën in de braadpan op middelhoog vuur. Bak de kip ± 10 min rondom bruin.",""],
    ["Snipper de witte ui, bak 3 min mee en voeg de saffraan toe.",""],
    ["Giet de bouillon erop en voeg de verse kruiden toe.",""],
    ["Laat op middelhoog vuur ± 35–40 min zacht koken, tot de kip gaar is: bij het bot niet meer roze en het vocht helder.",""],
    ["Voeg de laatste 5 min de kikkererwten toe. Breng op smaak met zout.",""],
    ["Was de rozijnen en laat ze 10 min wellen in warm water.",""],
    ["Snijd de 3 uien in ringen. Smelt de boter in een koekenpan op laag vuur en bak de ringen ± 10 min zacht en glazig.",""],
    ["Voeg kaneel, uitgelekte rozijnen en honing toe. Laat 10 min zacht sudderen, af en toe roeren.",""],
    ["Giet het kokende water op de couscous en laat 5 min wellen. Roer los met een vork.",""],
    ["Serveer de kip op de couscous met kikkererwten en gekarameliseerde ui. De bouillon apart erbij.",""]
  ],
  tip:"Een hele kip weegt ± 1,5 kg. Liever zonder bot? Neem 600 g kippendijen: die zijn in ± 20 min gaar.",
  check:["Couscous en water stonden niet in de lijst: toegevoegd.","Hoeveelheid geschat: aantal personen (4), couscous, water en kaneel (1 tl).","Kooktijd kip met bot verlengd naar ± 35–40 min."]
},
{
  id:"mokli", t:"Mama's mokli", land:"tn", van:"Mama", p:3, tijd:"1 u 15", prijs:2,
  intro:"Tunesische krokant gebakken makreel met komijn, gebakken groente en een tomatensausje. Met stokbrood.",
  tags:["aardappel","tomaat","tomatenpuree","courgette","paprika","peper","knoflook"],
  ing:["3||grote stukken makreel, schoongemaakt (kop eraf)","1|el|komijn","||zout en peper","5||grote verse tomaat(en)","1||courgette(s)","4||grote aardappel(s)","3||paprika('s) (verschillende kleuren)","5||Spaanse peper(s)","5||teentje(s) knoflook","1||klein blikje tomatenpuree","500|ml|zonnebloemolie (bakken)","2|el|olijfolie","2||grote stokbrood/-broden","||ijsbergsla met azijndressing, ui, tomaat en komkommer (optioneel)"],
  gear:["3 koekenpannen + 1 kleintje","kommetjes","keukenpapier"],
  steps:[
    ["Was de makreel en dep hem droog.",""],
    ["Meng komijn, zout en peper. Wrijf de vis er goed mee in en laat minstens 20 min staan.",""],
    ["Snijd de tomaten in blokjes en de courgette in schijfjes. Elk in een kommetje met een beetje zout.",""],
    ["Schil de aardappels en snijd ze in schijfjes. Snijd de paprika in schijfjes. Ook elk in een kommetje met wat zout.",""],
    ["Snijd de Spaanse pepers in de lengte in. Hak de knoflook fijn.",""],
    ["Pan 1: verhit zonnebloemolie en bak de aardappelschijfjes. Schep eruit en dep droog.",""],
    ["Maak de olie weer heet en bak de courgette. Afdeppen.",""],
    ["Bak de paprika: eerst op hoog vuur, dan lang zacht tot hij zacht is. Afdeppen en het velletje eraf halen.",""],
    ["Bak de Spaanse pepers kort in hele hete olie in het kleine pannetje. Velletje eraf.",""],
    ["Pan 2: bak de tomaten in een beetje olijfolie. Dan knoflook, tomatenpuree, zout en peper erbij. Laat sudderen tot je een lekker sausje hebt.",""],
    ["Pan 3: maak flink zonnebloemolie goed heet. Bak de makreel op hoog vuur krokant.",""],
    ["Keer de vis en bak de andere kant ook krokant op hoog vuur.",""],
    ["Zet het vuur lager en laat de vis gaar worden, ± 10 min per kant. Gaar = het vlees is ondoorzichtig en laat makkelijk los van de graat.",""],
    ["Serveer de vis met de groente, het tomatensausje en stokbrood.",""]
  ],
  check:["Hoe je opdient stond er niet bij: laatste stap toegevoegd.","Hoeveelheden die er niet bij stonden (olie, boter, water, kruiden): hoeveelheid geschat."]
},
{
  id:"eiertajine", t:"Mama's eiertajine", land:"tn", van:"Mama", p:6, tijd:"1 u", prijs:2,
  intro:"Tunesische ovenschotel van ei, lamsvlees, aardappel en gruyère. Mama's recept.",
  tags:["lam","ei","kaas","aardappel","ui","knoflook"],
  ing:["300|g|lamsvlees zonder vet of bot","12||ei(eren)","150|g|geraspte gruyère","0,5|pakje|saffraan","1||ui(en)","2||teentje(s) knoflook","||zout en peper","3|el|olijfolie","3||aardappel(s)","1|el|boter of olie (invetten)"],
  gear:["pan voor de aardappels","koekenpan","grote kom","ronde taartvorm of ovenschaal van ± 26 cm","oven"],
  steps:[
    ["Verwarm de oven voor op 200 °C.",""],
    ["Kook de aardappels in de schil half gaar (± 10 min).",""],
    ["Pel ze en snijd ze in blokjes.",""],
    ["Snijd het lamsvlees in kleine blokjes. Snipper de ui en hak de knoflook.",""],
    ["Verhit de olijfolie in de koekenpan op middelhoog vuur. Bak het vlees met zout, peper, saffraan, ui en knoflook ± 10 min, al roerend, tot het vlees vanbinnen niet meer rood is.",""],
    ["Laat het vlees afkoelen. Bewaar de jus apart.",""],
    ["Klop de eieren in een kom. Roer de kaas en een snufje zout erdoor.",""],
    ["Meng vlees, aardappel en een beetje jus door de eieren.",""],
    ["Vet de vorm goed in en giet het eimengsel erin.",""],
    ["Bak ± 25 min. Prik er een vork in: is het vanbinnen droog? Dan is hij klaar.",""]
  ],
  tip:"Wil je hem hoger of voor meer mensen? Neem tot 16 eieren. De rest van de jus is lekker erbij.",
  check:["Hoeveelheid geschat: aantal personen (6).","Boter of olie om de vorm in te vetten toegevoegd aan de lijst.","Vorm (± 26 cm) en olijfolie: hoeveelheid geschat."]
},
{
  id:"lamsbout-oma", t:"Mama's lamsbout uit de oven", land:"tn", van:"Mama", p:6, tijd:"1 u 45", prijs:3,
  intro:"Lamsbout met saffraan, ingesmeerd met boter en steeds begoten. Aan tafel citroen erover. Zoals Mama hem vroeger maakte.",
  tags:["lam","citroen"],
  ing:["2000|g|lamsbout met bot","190|g|Blue Band (bakboter)","2|zakje|saffraan","||zout en peper","2|el|olie","1||citroen(en)","250|ml|kokend water","||frietjes of brood (erbij)"],
  gear:["ovenschaal","lepel om te begieten","vleesthermometer (handig)","aluminiumfolie","oven"],
  steps:[
    ["Haal de bout 30 min van tevoren uit de koelkast.",""],
    ["Verwarm de oven voor op de hoogste stand (± 230 °C).",""],
    ["Snijd de lamsbout op 3 plekken in, tot op het bot.",""],
    ["Wrijf hem goed in met saffraan, zout en peper.",""],
    ["Vet de ovenschaal in met de olie en leg de bout erin.",""],
    ["Snijd de Blue Band in blokjes. Stop wat in de sneden en leg de rest om de bout.",""],
    ["Doe een paar eetlepels water in de schaal.",""],
    ["Zet de bout 20 min in de oven.",""],
    ["Draai hem om en begiet met de jus. Nog 20 min in de oven.",""],
    ["Zet de oven lager, op 180 °C. Bak nog ± 45–60 min. Begiet elke 15 min met de jus en giet wat kokend water ernaast als de schaal droog wordt.",""],
    ["Is hij klaar? Meet in het dikste deel, niet tegen het bot: rosé bij 60–63 °C, doorbakken bij 70 °C. Geen thermometer? Prik erin: helder vocht = doorbakken.",""],
    ["Dek af met folie en laat 10 min rusten.",""],
    ["Snijd in plakken. Giet aan tafel citroensap erover.",""]
  ],
  tip:"Blue Band: 190 g is ongeveer ¾ pakje. Op Mama's manier mag er tussendoor nog een klontje extra bij.",
  check:["Olie gebruikt om de schaal in te vetten.","Garing: in het kookboek staat 2× 20 min op de hoogste stand. Voor een hele bout met bot is dat te kort, daarom daarna nog ± 45–60 min op 180 °C. Een vleesthermometer helpt.","Hoeveelheid geschat: aantal personen (6), gewicht van de bout (± 2 kg) en kokend water."]
},
{
  id:"guinese-kip", t:"Mama's Guinese kip", land:"wereld", van:"Mama", p:6, tijd:"1 u 15", prijs:2,
  intro:"Alles in één pan: kip, tomaat, paprika, wortel en aardappel. Met een pittig Madame Jeanette-sausje en rijst.",
  tags:["kip","aardappel","wortel","paprika","tomaat","tomatenpuree","ui","knoflook","peper","rijst"],
  ing:["3||kippenbout(en), in tweeën","2||paprika('s)","2||tomaat(en)","1||klein blikje tomatenpuree","1||blikje water (met het tomatenpureeblikje)","2||grote ui(en)","5||teentje(s) knoflook","3||Surinaams Maggi-blokje(s)","2||grote wortel(s)","1|tl|suiker","2||laurierblaadje(s)","200|ml|zonnebloemolie","||peper en zout","8||aardappel(s)","250|ml|koud water","5||Madame Jeanette-peper(s)","1|tl|suiker (pepersaus)","0,25||Surinaams Maggi-blokje (pepersaus)","300|g|rijst"],
  gear:["grote pan met deksel","klein pannetje","boterhamzakje (voor je hand)","pan voor de rijst"],
  steps:[
    ["Snijd de paprika's in grove stukken en halveer de tomaten.",""],
    ["Snijd de uien en de knoflook fijn en de wortels in schijfjes.",""],
    ["Doe kip, groente, tomatenpuree met 1 blikje water, Maggi, suiker, laurier, olie, peper en zout samen in de grote pan. Goed roeren.",""],
    ["Deksel erop en laat ± 1 uur zacht garen. Niet meer met een lepel roeren: schud de pan met de deksel erop.",""],
    ["Na een half uur: giet de olie die bovenop drijft in het kleine pannetje.",""],
    ["Doe een flinke scheut koud water (niet te veel) en de aardappels in vieren in de grote pan. Deksel weer erop.",""],
    ["Snijd de Madame Jeanettes klein, met een boterhamzakje om je hand. Doe ze in het pannetje met olie.",""],
    ["Voeg 1 tl suiker en ¼ Maggi-blokje toe. Laat ± 30 min op zacht vuur staan.",""],
    ["Kook ondertussen de rijst.",""],
    ["Klaar als de aardappels zacht zijn en de kip gaar is: bij het bot niet meer roze, het vocht helder.",""],
    ["Serveer met de rijst en het pepersausje erbij.",""]
  ],
  tip:"In plaats van suiker kan ook 3 el ketjap manis. Liever minder zout? Neem 2 à 3 kippenbouillonblokjes in plaats van 3 à 4 Maggi-blokjes. Ook lekker met 6 kippenpoten in plaats van 3 bouten. De olie is ± ⅕ fles.",
  check:["In de lijst stond ook '2 grote blikken tomatenpuree' naast het kleine blikje: het kleine blikje aangehouden. Wendy, klopt dat?","Wat je met het pepersausje doet stond er niet bij: apart erbij gezet.","Hoeveelheid geschat: aantal personen (6).","Zonnebloemolie (± ⅕ fles = 200 ml): hoeveelheid geschat.","Hoeveelheden die er niet bij stonden (olie, boter, water, kruiden): hoeveelheid geschat."]
},
{
  id:"kip-bardo", t:"Bardo's kip met bladerdeeg en broccoli", land:"wereld", van:"Bardo", p:4, tijd:"1 u", prijs:2,
  intro:"Gewokte kip met groente en een pittig roomsausje, in bladerdeeg met broccoli uit de oven. Ziet er vet uit!",
  tags:["kip","kipfilet","ui","knoflook","paprika","courgette","ei"],
  ing:["500|g|kipfilet","2|tl|kipkruiden","2|el|olie","1||ui(en)","2||teentje(s) knoflook","250|g|champignons","1||paprika('s)","1||courgette(s)","1||broccoli","125|ml|crème fraîche","1|el|azijn","2|el|chilisaus","8||plakje(s) bladerdeeg","1||ei(eren)","1|tl|boter (invetten)"],
  gear:["wok","pan voor de broccoli","ovenschaal of bakvorm","kwastje","oven"],
  steps:[
    ["Haal het bladerdeeg uit de vriezer en laat het ontdooien.",""],
    ["Snijd de kip in blokjes en bestrooi met de kipkruiden.",""],
    ["Snijd ui, knoflook, champignons, paprika en courgette in stukjes.",""],
    ["Verhit de olie in de wok op hoog vuur. Wok de kip ± 3 min.",""],
    ["Doe de groente erbij en wok nog ± 4 min, tot de kip vanbinnen niet meer roze is.",""],
    ["Meng azijn, crème fraîche en chilisaus tot een sausje. Giet het over de kip.",""],
    ["Verwarm de oven voor op 200 °C.",""],
    ["Snijd de broccoli in roosjes en kook ± 4 min. Giet af.",""],
    ["Vet de bakvorm in en bekleed hem met bladerdeeg. Houd een paar plakjes over.",""],
    ["Schep de kip met groente erin. Leg de broccoli erbovenop.",""],
    ["Snijd het overgebleven bladerdeeg in banen en leg die eroverheen.",""],
    ["Klop het ei los en bestrijk het bladerdeeg ermee met het kwastje.",""],
    ["Bak ± 30 min, tot het bladerdeeg goudbruin is.",""]
  ],
  tip:"Groente naar keuze: prei of witlof kan ook.",
  check:["Hoeveelheid geschat: het recept had geen hoeveelheden, alles is ingeschat voor 4 personen.","Oventemperatuur geschat (200 °C)."]
},
{
  id:"kip-wendy-lieke", t:"Kip à la Wendy & Lieke", land:"wereld", van:"Wendy & Lieke", p:4, tijd:"1 u 10", prijs:2,
  intro:"Aangepaste versie van Bardo's kip: een hartige taart met kip, champignons en broccoli onder een laagje kaas.",
  tags:["kip","kipfilet","ui","knoflook","ei","kaas"],
  ing:["1||pak iQuiche-taartdeeg (alleen het bloemzakje)","50|g|boter (deeg)","50|ml|water (deeg)","300|g|kipfilet","1||ui(en)","2||teentje(s) knoflook","250|g|champignons","1||kippenbouillonblokje(s)","||zout en peper","1||broccoli, met stronk","125|ml|crème fraîche","1|el|chilisaus","2||ei(eren)","1|el|azijn","100|g|geraspte kaas","1|el|olie (bakken)","1|tl|boter (invetten)","1|el|bloem (voor je handen)"],
  gear:["mixer of deeghakker","folie","koekenpan","pan voor de broccoli","vergiet","springvorm","oven"],
  steps:[
    ["Deeg: hak het bloemzakje met de boter en het water in de mixer tot een bal. De saus van het pak gebruik je niet.",""],
    ["Dek af met folie en laat 10 min staan.",""],
    ["Verwarm de oven voor op 200 °C.",""],
    ["Snijd de kipfilet in stukjes, de ui in snippers, de knoflook fijn en de champignons in plakjes.",""],
    ["Verhit de olie in de koekenpan op middelhoog vuur. Bak de kip ± 3 min.",""],
    ["Bak ui, knoflook en champignons mee. Verkruimel het bouillonblokje erover, met zout en peper. Bak tot de kip vanbinnen niet meer roze is (± 5 min).",""],
    ["Snijd de broccoli met stronk klein. Blancheer kort (± 2 min) en giet af.",""],
    ["Meng de broccoli door de kip. Laat alles uitlekken in een vergiet.",""],
    ["Klop de crème fraîche met de chilisaus, de eieren en de azijn.",""],
    ["Vet de springvorm in. Druk het deeg op de bodem en tegen de zijkanten. Plakt het? Wat bloem op je handen.",""],
    ["Doe het kip-broccolimengsel in de vorm. Giet het crème-fraîchemengsel erover.",""],
    ["Strooi de geraspte kaas erover.",""],
    ["Bak ± 35 min in de oven, tot de vulling gestold is en de kaas goudbruin.",""]
  ],
  tip:"Geen iQuiche? Neem 1 rol kant-en-klaar hartig taartdeeg, of 150 g bloem met een snufje zout en dezelfde boter en water. Lekker met chilisaus ernaast.",
  check:["Hoeveelheid geschat: broccoli (1 stuk) en aantal personen (4).","Olie om te bakken en boter om in te vetten toegevoegd.","Kaas (100 g = ± ¾ zakje), crème fraîche en vervanging voor het iQuiche-deeg: hoeveelheid geschat."]
},
{
  id:"bladerdeeg-geitenkaas-inge", t:"Inge's bladerdeeg met geitenkaas en dadel", land:"bak", van:"Inge", p:8, eenheid:"stuks", tijd:"30 min", prijs:2,
  intro:"Hapjes van bladerdeeg met zachte geitenkaas, dadel en knoflook. In 15 minuten uit de oven.",
  tags:["kaas"],
  ing:["8||vierkante plakje(s) bladerdeeg","8||dadel(s)","100|g|zachte geitenkaas (met honing is extra lekker)","2||teentje(s) knoflook","1||eigeel"],
  gear:["bakplaat met bakpapier","kwastje","oven"],
  steps:[
    ["Laat het bladerdeeg iets ontdooien. Verwarm de oven voor op 180 °C.",""],
    ["Ontpit de dadels en snijd ze in stukjes. Hak de knoflook fijn (niet persen).",""],
    ["Meng dadel, geitenkaas en knoflook en draai er balletjes van.",""],
    ["Leg op elk plakje een balletje en vouw het mooi dicht.",""],
    ["Smeer met een kwastje een beetje eigeel erop.",""],
    ["Bak ± 15 min in de oven tot ze goudbruin zijn.",""]
  ],
  check:["Hoeveelheid geschat: aantal plakjes, dadels, geitenkaas en knoflook."]
},
{
  id:"banoffee-lieke", t:"Lieke's banoffeetaart", land:"bak", van:"Lieke", p:8, eenheid:"stukken", tijd:"1 u (+ 2 u koelkast)", prijs:2,
  intro:"Krokante bodem, zachte karamel van gecondenseerde melk, banaan en chocolade.",
  tags:["banaan"],
  ing:["150|g|bloem","150|g|koude boter, in blokjes","100|g|bruine suiker","1||blikje gezoete gecondenseerde melk","2||banaan/bananen","50|g|chocolade, gehakt","1|tl|boter (invetten)"],
  gear:["kom","deegroller","ronde taartvorm van ± 24 cm","koekenpan","oven"],
  steps:[
    ["Verwarm de oven voor op 180 °C.",""],
    ["Kneed de bloem met 100 g boter en 50 g suiker tot een deeg.",""],
    ["Rol het deeg uit en bekleed er een ingevette ronde taartvorm mee.",""],
    ["Bak de bodem een half uur. Laat afkoelen.",""],
    ["Smelt de rest van de boter (50 g) in een koekenpan.",""],
    ["Voeg de rest van de suiker (50 g) en de gecondenseerde melk toe. Laat 15 min zachtjes koken en roer goed.",""],
    ["Giet de karamel in de taart en zet hem 2 uur in de koelkast.",""],
    ["Snijd de bananen in plakjes en leg ze erop. Strooi de chocolade erover.",""]
  ],
  check:["Boter om de vorm in te vetten toegevoegd.","Hoeveelheid geschat: aantal stukken (8) en vorm (± 24 cm).","Hoeveelheden die er niet bij stonden (olie, boter, water, kruiden): hoeveelheid geschat."]
},
{
  id:"appelplaattaart-lena", t:"Lena's appelplaattaart", land:"bak", van:"Lena", p:12, eenheid:"stukken", tijd:"50 min", prijs:1,
  intro:"Snelle appeltaart van de bakplaat met kaneelsuiker. Geen gedoe met een vorm.",
  tags:["appel","kaneel"],
  ing:["300|g|bloem","150|g|suiker","150|ml|melk","50|g|boter","2|tl|bakpoeder","1|zakje|vanillesuiker","4||appel(s)","1|el|kaneel","1|el|suiker (om te strooien)"],
  gear:["grote kom","mixer of garde","pannetje","bakplaat van de oven (± 30×40 cm)","bakpapier","spatel","oven"],
  steps:[
    ["Verwarm de oven voor op 200 °C. Leg bakpapier op de bakplaat.",""],
    ["Smelt de boter in een pannetje op laag vuur. Laat iets afkoelen.",""],
    ["Meng bloem, suiker, bakpoeder en vanillesuiker in de kom.",""],
    ["Giet de melk en de gesmolten boter erbij. Mix tot een glad, dik beslag.",""],
    ["Smeer het beslag met een natte spatel uit over de bakplaat, ± 1 cm dik. Het hoeft de plaat niet helemaal te vullen.",""],
    ["Schil de appels, haal het klokhuis eruit en snijd ze in schijfjes.",""],
    ["Druk de appelschijfjes in het beslag.",""],
    ["Meng kaneel en suiker en strooi het erover.",""],
    ["Bak 30–35 min. Prik met een satéprikker: komt hij er droog uit? Dan is hij klaar.",""]
  ],
  check:["Hoeveelheid geschat: appels (4) en aantal stukken (12).","Bakpapier staat nu bij de benodigdheden.","Boter wordt gesmolten; het is een dik beslag (geen kneeddeeg)."]
}
];

/* ============ SMOOTHIES & DRANKJES ============ */
// Regel: altijd groen + fruit + iets vets of eiwitrijks (avocado, noten, zaden, kokos, yoghurt).
window.SMOOTHIES = [
  {id:"s-wendy", t:"Wendy's groene smoothie", video:"smoothie", seiz:["lente","zomer","herfst","winter"], tags:["spinazie","banaan","appel","peer","kokos","avocado","noten"],
   ing:["2 handen verse spinazie (diepvriesspinazie eerst even verhitten en laten afkoelen)","1 kleine banaan","1 peer (of groene appel)","handje druiven (of ½ avocado voor minder suiker)","150 ml kokosmelk light","water naar behoefte"],
   hoe:"Spinazie onderin, dan fruit, kokosmelk en water erbij. Blenden tot het glad is.",
   waarom:"Een beetje vet zorgt dat de suiker rustiger binnenkomt. Kokosmelk bevat wel veel verzadigd vet: houd het bij een scheutje, of neem avocado of noten. Druiven en banaan zijn wel zoet: vervang de druiven door avocado of een handje noten als je op je bloedsuiker let."},
  {id:"s-inge", t:"Smoothie van Inge", seiz:["lente","zomer","herfst","winter"], tags:["kokos","ananas","avocado","appel","spinazie","selderij","zaden"],
   ing:["250 ml kokoswater (zonder suiker)","¼ ananas","1 avocado (of een handje noten)","1 appel","2 stengels bleekselderij","100 g spinazie","1 el hennepzaad"],
   hoe:"Kokoswater, ananas, avocado en appel eerst blenden. Dan bleekselderij en spinazie. Hennepzaad erover.",
   waarom:"Avocado en hennepzaad geven vet en eiwit: de suiker uit het fruit komt rustiger in je bloed. Spinazie en selderij geven vezels."},
  {id:"s-lente", t:"Lente: postelein-peer", seiz:["lente"], tags:["spinazie","peer","citroen","noten","yoghurt"],
   ing:["1 handje postelein of spinazie","1 peer","sap van ½ citroen","15 g walnoten","100 g Griekse yoghurt","water naar behoefte"],
   hoe:"Peer, citroen, noten en yoghurt blenden. Groen erbij en nogmaals blenden.",
   waarom:"Winterpostelein is een frisse bladgroente van het voorjaar. Walnoten geven plantaardige omega-3. Yoghurt en noten maken hem vullend."},
  {id:"s-rabarber", t:"Lente: aardbei-rabarber", seiz:["lente","zomer"], tags:["aardbei","yoghurt","zaden","sla"],
   ing:["150 g aardbeien","1 stengel rabarber, gestoofd zonder suiker","2 handen sla","1 el gemalen lijnzaad","100 g kwark of yoghurt"],
   hoe:"Alles behalve de sla blenden, dan de sla erbij.",
   waarom:"Lijnzaad geeft vezels die vocht opnemen en je darmen helpen. Kwark geeft eiwit."},
  {id:"s-zomer-bes", t:"Zomer: bessen-boost", seiz:["zomer"], tags:["bessen","spinazie","avocado","citroen"],
   ing:["1 kop gemengde bessen (bosbes, framboos, aardbei)","150 g spinazie","½ avocado","sap van ½ limoen","water of ijsblokjes"],
   hoe:"Diepvriesbessen eerst 1 minuut kort koken en laten afkoelen (vooral verstandig bij minder weerstand). Dan bessen, avocado, limoen en water blenden. Spinazie erbij.",
   waarom:"Frambozen en aardbeien horen bij het fruit met het minste suiker, en alle bessen geven veel vezels en antioxidanten. Buiten het seizoen is diepvries prima: kook diepvriesbessen wel even 1 minuut voor de zekerheid."},
  {id:"s-komkommer", t:"Zomer: fresh up komkommer", seiz:["zomer"], tags:["komkommer","citroen","munt","avocado"],
   ing:["10 cm komkommer","sap van 1 citroen","handje munt","¼ avocado","500 ml water","ijsblokjes"],
   hoe:"Alles in één keer blenden.",
   waarom:"Bijna geen suiker en heel veel vocht. Ideaal op een warme dag in de camper."},
  {id:"s-herfst", t:"Herfst: appel-boerenkool-kaneel", seiz:["herfst","winter"], tags:["appel","boerenkool","noten","kaneel"],
   ing:["1 zoetzure Hollandse appel","2 blaadjes boerenkool zonder steel","1 el amandelpasta of handje amandelen","½ tl kaneel","250 ml (amandel)melk"],
   hoe:"Appel, amandel, kaneel en melk blenden. Boerenkool erbij en lang blenden.",
   waarom:"Appel uit eigen land is nu op z'n best. Kaneel en amandel maken hem warm van smaak en vullend."},
  {id:"s-braam", t:"Herfst: braam-peer", seiz:["herfst"], tags:["bessen","peer","spinazie","zaden"],
   ing:["100 g bramen","1 peer","1 hand spinazie of snijbiet","1 el chiazaad","water"],
   hoe:"Fruit en chia blenden, groen erbij. Laat 5 min staan, dan wordt hij dikker.",
   waarom:"Bramen en peer zijn nu in seizoen. Chiazaad geeft veel vezels."},
  {id:"s-winter", t:"Winter: groene citrus", seiz:["winter"], tags:["sinaasappel","andijvie","avocado","gember"],
   ing:["1 hele gepelde sinaasappel (niet het sap!)","1 kiwi","150 g andijvie","½ avocado","1 cm gember","water"],
   hoe:"Fruit, avocado en gember blenden. Andijvie erbij.",
   waarom:"Hele sinaasappel in plaats van sap: dan houd je de vezels en stijgt je bloedsuiker minder snel. Gember is lekker verwarmend."},
  {id:"s-kokos", t:"Winter: kokos-bessen uit de vriezer", seiz:["winter","herfst"], tags:["kokos","bessen","spinazie","noten"],
   ing:["150 g diepvriesbessen","200 ml kokosmelk (light) of kokoswater","1 hand spinazie","1 el notenpasta","water"],
   hoe:"Kook de diepvriesbessen voor de zekerheid 1 minuut kort en laat ze afkoelen. Dan alles blenden.",
   waarom:"Ingevroren bessen houden hun antioxidanten. Kokos en noten zorgen dat het fruit rustig binnenkomt."}
];

window.DRANKJES = [
  {t:"Citroenwater om de dag te beginnen", tekst:"Groot glas lauw water (eerst gekookt, dan afgekoeld) met een halve citroen. Drink met een rietje en spoel je mond na met water. Poets je tanden pas na een half uur: zuur maakt het glazuur even zacht."},
  {t:"Citruswater", tekst:"Sinaasappel, limoen en citroen in partjes in een kan. Even aandrukken met een lepel, ijs en water erbij."},
  {t:"Framboos-limoenwater", tekst:"2 limoenen uitknijpen boven een kan, de limoenen erbij met frambozen, licht aandrukken, ijs en water."},
  {t:"Ananas-muntwater", tekst:"Munt even pletten, stukjes ananas erbij, aandrukken, ijs en water."},
  {t:"Marokkaanse muntthee", tekst:"1 el groene thee in de pot, scheut kokend water, minuutje laten staan en afgieten. Bosje verse munt erin, suiker naar smaak (Mama: 6 lepels!), vullen met kokend water."},
  {t:"Yogithee koud", tekst:"Zet een zakje Yogi-thee met een liter kokend water, laat afkoelen en een uur trekken. Koud drinken."}
];

/* ============ GEZOND LEVEN — levels ============ */
window.GEZOND = [
  {lvl:1, t:"Bloedsuiker in balans", kort:"Waarom je na een witte boterham weer trek krijgt",
   uitleg:["Een rustige bloedsuiker draait om het hormoon insuline. Snelle koolhydraten (wit brood, snoep, sap) laten je bloedsuiker snel stijgen. Je lichaam maakt dan veel insuline aan en daarna zakt je suiker weer snel. Bij veel mensen geeft dat daarna weer trek in zoet.","Het idee: eet onbewerkt, combineer koolhydraten altijd met eiwit, vet en vezels, en kies als vuistregel (geen officieel advies) voor producten met een lage glykemische index (GI)."],
   wetenschap:"Dat vezels, eiwit en vet je bloedsuiker rustiger laten stijgen, klopt. Uitspraken als 'alleen suiker, geen vet, veroorzaakt aderverkalking' zijn te kort door de bocht: zout en verzadigd vet tellen ook mee. Gebruik het als handige vuistregel, niet als wet.",
   keuken:["Smoothie? Altijd groen + avocado, noten of zaden erbij.","Hele sinaasappel in plaats van sap.","Rijst of brood? Zet er groente en eiwit naast.","Zin in zoet? Eerst een handje noten."],
   recepten:["harira-vega","s-inge","ezja"]},
  {lvl:2, t:"Bloeddruk", kort:"Minder zout, meer groente, kalium en beweging",
   uitleg:["De best onderzochte manier van eten bij hoge bloeddruk heet DASH: veel groente, fruit, volkoren, peulvruchten, noten, vis en weinig zout, suiker en rood vlees.","In Nederland is het advies maximaal 6 gram zout per dag. Let op: Maggi, bouillonblokjes, sojasaus en kant-en-klare kruidenmixen zitten vol zout."],
   wetenschap:"Onderzoek laat zien dat DASH de bloeddruk verlaagt, met en zonder hoge bloeddruk, en nog meer samen met minder zout, beweging en gezond gewicht. Bespreek bloeddrukmedicatie altijd met je huisarts.",
   keuken:["Halveer de Maggi en de bouillonblokjes (een blokje bevat al gauw 4–5 gram zout), proef eerst. Dat geldt ook voor de soepen hieronder.","Smaak uit kruiden: koriander, peterselie, komijn, gember, knoflook, citroen.","Kalium uit spinazie, banaan, peulvruchten en aardappel in de schil.","Elke week peulvruchten: linzen, kikkererwten, bonen.","Let op: slik je bloeddrukmedicijnen (zoals ACE-remmers of kaliumsparende plaspillen) of heb je nierproblemen? Overleg dan eerst met je huisarts of apotheker voordat je veel extra kalium eet."],
   recepten:["linzensoep-lois","harira","chakchoeka"]},
  {lvl:3, t:"Overgang & sterke botten", kort:"Calcium, vitamine D en eiwit",
   uitleg:["Na de overgang neemt de botmassa sneller af omdat oestrogeen daalt. Calcium is de bouwsteen, vitamine D zorgt dat je lichaam het opneemt, en eiwit houdt je spieren sterk.","Advies in Nederland: vrouwen van 50 tot 70 jaar slikken elke dag 10 microgram vitamine D. Vanaf 70 jaar is dat 20 microgram voor iedereen. Ook kinderen tot en met 3 jaar, zwangeren, en vrouwen en mannen met een getinte of donkere huid of die weinig buiten komen, krijgen 10 microgram per dag."],
   wetenschap:"Vitamine D samen met calcium remt het botverlies bij vrouwen na de overgang. Veel 'overgangssupplementen' hebben geen bewezen effect: wees er kritisch op.",
   keuken:["Calcium: yoghurt, kwark, kaas, feta, of sojadrink met calcium.","Vette vis 1× per week voor vitamine D en omega-3.","Eiwit bij elke maaltijd: ei, peulvruchten, vis, kip, noten.","Elke dag even naar buiten. Je supplement slik je het hele jaar door, elke dag. Van oktober tot maart maakt je huid bijna geen vitamine D aan."],
   recepten:["mhemmer","s-lente"]},
  {lvl:4, t:"Gewrichten: artrose", kort:"Mediterraan eten en gezond gewicht",
   uitleg:["Bij artrose helpt afvallen (bij overgewicht) het meest: elke kilo minder is minder druk op knieën en heupen. Combineer het met bewegen.","Het mediterrane patroon (olijfolie, groente, peulvruchten, vis, noten, kruiden) wordt het vaakst in verband gebracht met minder pijn en stijfheid."],
   wetenschap:"De meeste, vaak kleine onderzoeken wijzen in de richting van het mediterrane eetpatroon bij artrose; hard bewijs is er nog weinig. Losse supplementen geven wisselende resultaten. Het westerse patroon (veel bewerkt, suiker, vet vlees) hangt samen met meer klachten.",
   keuken:["Bak in olijfolie in plaats van boter.","Vette vis (makreel, sardines) voor omega-3.","Kurkuma, gember en knoflook: Mama's keuken zit er vol mee.","Minder bewerkt vlees en suiker."],
   recepten:["salade-ma","chorba","courgettesoep"]},
  {lvl:5, t:"Vezels: je darmen blij", kort:"30–40 gram per dag",
   uitleg:["Vezels zijn het deel van plantaardig eten dat je niet verteert. Ze voeden je darmbacteriën, geven een vol gevoel en laten je bloedsuiker rustiger stijgen.","Je vindt ze in groente, fruit met schil, peulvruchten, volkoren, noten en zaden (lijnzaad, chia, hennep)."],
   wetenschap:"Het Nederlandse advies is 30 tot 40 gram vezels per dag; de meeste mensen eten minder. Bouw langzaam op en drink genoeg water.",
   keuken:["Linzen of kikkererwten in je soep.","Aardappel in de schil.","1 el lijnzaad of chia in je smoothie.","Fruit blenden in plaats van persen: dan blijven de vezels erin."],
   recepten:["harira","linzensoep-laila","s-braam"]},
  {lvl:6, t:"Vitamines & mineralen", kort:"Wat is het verschil en wat heb je nodig?",
   uitleg:["Vitamines worden gemaakt door levende wezens (planten, dieren en bacteriën), bijvoorbeeld vitamine C en de B-vitamines. Vitamine D maakt je huid ook zelf in de zon. Mineralen komen uit de aarde en het water: calcium, ijzer, magnesium, kalium, zink.","Allebei heb je maar in kleine beetjes nodig, maar ze zijn onmisbaar voor je botten, energie, zenuwen en weerstand."],
   wetenschap:"Wie gevarieerd eet, krijgt meestal genoeg binnen. Te veel slikken kan ook schadelijk zijn. Uitzondering: extra vitamine D voor kinderen tot en met 3 jaar, zwangeren, vrouwen vanaf 50, iedereen vanaf 70, en mensen met een getinte of donkere huid of die weinig buiten komen.",
   keuken:["Eet de regenboog: elke dag andere kleuren groente en fruit.","Ijzer uit peulvruchten en groene bladgroente, met wat citroen erbij voor de opname.","Kalium en magnesium uit noten, bonen, spinazie en banaan."],
   recepten:["s-winter","minestrone","s-zomer-bes"]}
];

window.BRONNEN = [
  ["Gezondheidsraad: Richtlijnen goede voeding 2025","https://zoek.officielebekendmakingen.nl/blg-1226497.pdf"],
  ["RIVM: maximaal 6 gram zout per dag","https://www.rivm.nl/bibliotheek/rapporten/350050004.pdf"],
  ["Gezondheidsraad: voedingsvezel","https://www.gezondheidsraad.nl/binaries/gezondheidsraad/documenten/adviezen/2015/11/04/voedingsvezel-achtergronddocument-bij-richtlijnen-goede-voeding-2015/A1530_Achtergronddocument_RGV2015-Voedingsvezel.pdf"],
  ["DASH en bloeddruk: meta-analyse (Adv Nutr 2020)","https://pubmed.ncbi.nlm.nih.gov/32330233/"],
  ["NIH: gezondheidsvoordelen van DASH","https://www.nhlbi.nih.gov/health/dash/health-benefits"],
  ["Voedingscentrum: Vitaal ouder worden (vitamine D)","https://webshop.voedingscentrum.nl/wp-content/uploads/2026/06/Vitaal-ouder-worden.pdf"],
  ["Mediterraan eten en artrose (umbrella review, Nutrients 2023)","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10347206/"],
  ["Voeding en artrose (Rheumatology 2018)","https://pmc.ncbi.nlm.nih.gov/articles/PMC5905611"],
  ["Smoothies en bloedsuiker (Nutrients 2020)","https://pmc.ncbi.nlm.nih.gov/articles/PMC7146348"],
  ["Consumentenbond: supermarktsmoothies zijn vooral sap","https://www.consumentenbond.nl/acties-claims/nieuws/2026/nep-smoothies"],
  ["Voedingscentrum: vitamines en mineralen","https://voedingscentrum.nl/Assets/Uploads/voedingscentrum/Documents/Factsheet vitamines en mineralen2024.pdf"],
  ["This is Eindhoven: internationale supermarkten","https://www.thisiseindhoven.com/en/city-life/feeling-at-home/international-supermarkets"]
];

// Ingrediënten voor de koelkast-kiezer: [tag, label]
window.KOELKAST = [
  ["kip","Kip"],["kipfilet","Kipfilet"],["lam","Lam"],["rund","Rundvlees"],["spek","Spek"],["tonijn","Tonijn"],["garnalen","Garnalen"],["ei","Eieren"],
  ["aardappel","Aardappels"],["rijst","Rijst"],["pasta","Pasta"],["couscous","Couscous"],["rotivel","Rotivellen"],["tortilla","Tortilla's"],
  ["linzen","Linzen"],["kikkererwten","Kikkererwten"],["bonen","Bonen (blik)"],
  ["ui","Ui"],["knoflook","Knoflook"],["tomaat","Tomaten"],["tomatenpuree","Tomatenpuree"],["paprika","Paprika"],["courgette","Courgette"],["wortel","Wortel"],["sperziebonen","Sperziebonen"],["spinazie","Spinazie"],["boerenkool","Boerenkool"],["andijvie","Andijvie"],["sla","Sla"],["zuurkool","Zuurkool"],["komkommer","Komkommer"],["selderij","Bleekselderij"],
  ["avocado","Avocado"],["appel","Appel"],["peer","Peer"],["banaan","Banaan"],["bessen","Bessen"],["aardbei","Aardbeien"],["ananas","Ananas"],["sinaasappel","Sinaasappel"],["citroen","Citroen / limoen"],
  ["kokos","Kokos (melk/water)"],["noten","Noten"],["zaden","Zaden (lijn/chia/hennep)"],["yoghurt","Yoghurt / kwark"],["kaas","Kaas"],["feta","Feta"],["peper","Pepers"],["koriander","Koriander / peterselie"],["gember","Gember"],["munt","Munt"],["kaneel","Kaneel"]
];

window.WINKELS.ma=window.WINKELS.tn;

// Hoeken op thema
window.HOEKEN = [
  {id:"friends", naam:"Lekker van anderen", sub:"Recepten met een naam erachter", kleur:"#2E7D6B", intro:"Elk recept hier kreeg Wendy van een vriend, collega of familielid. Ze heeft ze allemaal vaak gemaakt en met liefde opgegeten."},
  {id:"camper", naam:"Wendy's camperkeuken", sub:"Twee pitten, weinig afwas", kleur:"#8a4b2a", intro:"Makkelijke, snelle en gezonde maaltijden die Wendy in haar camper maakt: op twee gaspitjes, zonder oven en met weinig afwas. Dezelfde recepten vind je ook in hun eigen land-hoek."},
  {id:"tiktok", naam:"TikTok-recepten", sub:"Uit korte kookvideo's", kleur:"#1f1f2e", intro:"Recepten die Wendy zag in korte kookvideo's en zelf wil maken. In eigen woorden opgeschreven, met grammen en ingrediënten uit de Nederlandse supermarkt. Bij elk recept staat wie het bedacht heeft."},
  {id:"otto", naam:"Ottolenghi", sub:"Midden-Oosterse smaken", kleur:"#2c3e50", intro:"Recepten van Yotam Ottolenghi, in Wendy's eigen woorden opgeschreven. Bij elk recept staat de link naar zijn eigen site."},
  {id:"chefs", naam:"Gordon & Jamie", sub:"Recepten van bekende chefs", kleur:"#5a3e2b", intro:"Favorieten van Gordon Ramsay en Jamie Oliver, in Wendy's eigen woorden opgeschreven, met de chef erbij genoemd."},
  {id:"saus", naam:"Sausjes", sub:"Dips, dressings en sambal", kleur:"#c0392b", intro:"Sausjes, dips en dressings om bij je eten te zetten: van Wendy's eigen sambal tot toum en cowboy candy."},
  {id:"vega", naam:"Vega", sub:"Zonder vlees of vis", kleur:"#1e7a46", intro:"Vegetarische recepten. Tip: gebruik groentebouillon in plaats van kippen- of runderbouillon."},
  {id:"vegan", naam:"Vegan", sub:"Helemaal plantaardig", kleur:"#0f7564", intro:"Zonder vlees, vis, ei of zuivel. Check je bouillonblokje: kies een plantaardige."},
  {id:"broodjes", naam:"Zalige broodjes", sub:"Snel, warm en belegd", kleur:"#b5651d", img:"p/broodje-rosbief-ei.jpg", intro:"Wendy's lekkerste broodjes, vaak ad hoc bedacht: snel klaar, warm uit de pan en royaal belegd."},
  {id:"groenten", naam:"Heerlijke groenten", sub:"Groente in de hoofdrol", kleur:"#4f7a2a", img:"p/linzensalade-rodekool.jpg", intro:"Recepten waarin groente de ster is: knapperig, kleurrijk en vol smaak. Ook voor wie denkt dat hij geen groente lust."},
  {id:"buiten", naam:"Buiten koken", sub:"Op vuur en rocketstove", kleur:"#3d4a2a", img:"p/hoek-buiten.jpg", intro:"Gekookt in de buitenlucht: op de rocketstove, boven het vuur of in de gietijzeren pan naast de camper. Simpel, puur en super lekker."},
  {id:"hf", naam:"Rustige bloedsuiker", sub:"Weinig snelle koolhydraten", kleur:"#8e44ad", intro:"Onbewerkt, veel groente, peulvruchten en eiwit, weinig snelle koolhydraten. Lees bij Gezond leven (level 1) hoe het werkt."}
];
window.VEG=["chinese-kastanjechampignons","guacamole","knoflookbroccoli-cambozola","tortillas-sander","harira-vega","chakchoeka","mhemmer","harissa","salade-ma","msemmen","ezja","telor","linzensoep-lois","courgettesoep","pastasalade-kaatje","portobello","aardappeltjes","tortilla-quiche","kousenband","quinoa-ontbijt","broccolisoep-inge","thaisoep-siem","couscoussalade-daantje","nasi-laura","aardappels-sander","bladerdeeg-geitenkaas-inge","banoffee-lieke","appelplaattaart-lena"];
window.VEGAN=["chinese-kastanjechampignons","guacamole","harira-vega","chakchoeka","harissa","linzensoep-lois","aardappeltjes","quinoa-ontbijt"];
window.HF=["harira-vega","linzensoep-lois","salade-ma","ezja","chorba","courgettesoep","guacamole","gele-batata","tortilla-quiche","quinoa-ontbijt","wortelsoep","linzensoep-laila","mhemmer"];

/* uitbreiding Wat heb ik in huis */
KOELKAST.push(["champignons", "Champignons"]);
KOELKAST.push(["broccoli", "Broccoli"]);
KOELKAST.push(["aubergine", "Aubergine"]);
KOELKAST.push(["pompoen", "Pompoen"]);
KOELKAST.push(["prei", "Prei"]);
KOELKAST.push(["asperges", "Asperges"]);
KOELKAST.push(["mais", "Maïs"]);
KOELKAST.push(["erwten", "Erwten"]);
KOELKAST.push(["kool", "Kool (rode/witte/paksoi)"]);
KOELKAST.push(["room", "Room / crème fraîche"]);
KOELKAST.push(["boter", "Boter"]);
KOELKAST.push(["melk", "Melk"]);
KOELKAST.push(["vis", "Vis"]);
KOELKAST.push(["gehakt", "Gehakt"]);
KOELKAST.push(["bloem", "Bloem / meel"]);
KOELKAST.push(["suiker", "Suiker"]);
KOELKAST.push(["honing", "Honing"]);
KOELKAST.push(["dadels", "Dadels"]);
KOELKAST.push(["rozijnen", "Rozijnen"]);
KOELKAST.push(["olijven", "Olijven"]);
KOELKAST.push(["kappertjes", "Kappertjes"]);
KOELKAST.push(["basilicum", "Basilicum"]);
KOELKAST.push(["dille", "Dille"]);
KOELKAST.push(["tijm", "Tijm"]);
KOELKAST.push(["rozemarijn", "Rozemarijn"]);
KOELKAST.push(["soja", "Sojasaus / ketjap"]);
KOELKAST.push(["pindakaas", "Pindakaas"]);
KOELKAST.push(["tahin", "Tahin"]);
KOELKAST.push(["harissa", "Harissa / sambal"]);
KOELKAST.push(["bulgur", "Bulgur / quinoa"]);
KOELKAST.push(["noedels", "Noedels"]);
KOELKAST.push(["brood", "Brood"]);
KOELKAST.push(["deeg", "Bladerdeeg / filodeeg"]);
KOELKAST.push(["griesmeel", "Griesmeel"]);
KOELKAST.push(["wijn", "Wijn"]);
KOELKAST.push(["saffraan", "Saffraan"]);
KOELKAST.push(["komijn", "Komijn"]);
KOELKAST.push(["kurkuma", "Kurkuma"]);
KOELKAST.push(["mozzarella", "Mozzarella"]);
KOELKAST.push(["parmezaan", "Parmezaanse kaas"]);
KOELKAST.push(["geitenkaas", "Geitenkaas"]);
KOELKAST.push(["ricotta", "Ricotta / roomkaas"]);
KOELKAST.push(["ingemaakte-citroen", "Ingemaakte citroen"]);
KOELKAST.push(["kokosmelk", "Kokosmelk"]);
window.KKPAT={"kip": "kip(?!pen ?bouillon|bouillon)|kippen(?!bouillon)|drumstick", "kipfilet": "kipfilet|kipdijfilet", "lam": "lam\\b|lams", "rund": "rund(?!erbouillon|bouillon)|riblap|biefstuk|ossenstaart|kalf", "spek": "spek|bacon|guanciale|pancetta|ontbijtspek", "tonijn": "tonijn", "garnalen": "garnal|gamba", "ei": "ei\\b|ei\\(|eieren|eidooier|eiwit", "aardappel": "aardappel|krieltje", "rijst": "rijst|basmati", "pasta": "pasta|spaghetti|linguine|fettuccine|penne|orzo|macaroni|tagliatelle|lasagne", "couscous": "couscous", "rotivel": "rotivel|roti vel|rotivellen", "tortilla": "tortilla|wrap|taco", "linzen": "linzen", "kikkererwten": "kikkererwt", "bonen": "bonen|kidney|zwarte bonen|witte bonen", "ui": "ui\\b|ui\\(|uien|uitje|sjalot", "knoflook": "knoflook", "tomaat": "(cherry|tros|pruim|kers|vleestomaat)?toma(at|atjes?|ten)(?!puree)", "tomatenpuree": "tomatenpuree|passata", "paprika": "paprika(?!poeder)", "courgette": "courgette", "wortel": "wortel|bospeen|winterpeen", "sperziebonen": "sperziebon|kousenband|boontjes", "spinazie": "spinazie", "boerenkool": "boerenkool", "andijvie": "andijvie", "sla": "sla\\b|ijsbergsla|rucola|veldsla|waterkers|romaine", "zuurkool": "zuurkool", "komkommer": "komkommer", "selderij": "selderij|bleekselderij|knolselderij", "avocado": "avocado", "appel": "appel(?!azijn|sap|stroop)", "peer": "peer|peren", "banaan": "banaan|bananen", "bessen": "bessen|bramen|frambo|blauwe bes|rode bes", "aardbei": "aardbei", "ananas": "ananas", "sinaasappel": "sinaasappel", "citroen": "citroen|limoen", "kokos": "kokos|santen", "noten": "noten|walno|amandel|pinda|cashew|hazelno|pecan|pistach", "zaden": "lijnzaad|chia|hennep|sesam|pompoenpit|zonnebloempit|zaden", "yoghurt": "yoghurt|kwark", "kaas": "kaas|cheddar|gouda|geraspte kaas", "feta": "feta|witte kaas", "peper": "rode peper|spaanse peper|chili|madame jeanette|jalape|groene peper|pepers", "koriander": "koriander(?!zaad|poeder)|peterselie", "gember": "gember", "munt": "munt", "kaneel": "kaneel", "champignons": "champignon|paddenstoel|portobello|shiitake|oesterzwam", "broccoli": "broccoli", "aubergine": "aubergine", "pompoen": "pompoen(?!pit)|flespompoen", "prei": "prei", "asperges": "asperge", "mais": "ma[iï]s", "erwten": "erwt|doperwt", "kool": "(?<!zuur|boeren|bloem|knol|spruit|kool)kool|paksoi", "room": "room(?!boter|kaas)|crème fra|creme fra|zure room|slagroom|kookroom", "boter": "boter|roomboter", "melk": "melk", "vis": "vis\\b|zalm|makreel|kabeljauw|zeebaars|sardine|forel|mossel|inktvis|witvis", "gehakt": "gehakt|kefta|kipgehakt|lamsgehakt|rundergehakt", "bloem": "bloem(?!kool)|meel|zelfrijzend", "suiker": "suiker|basterdsuiker|kristalsuiker", "honing": "honing", "dadels": "dadel|medjool", "rozijnen": "rozijn", "olijven": "olijven|olijf(?!olie)", "kappertjes": "kappertje", "basilicum": "basilicum", "dille": "dille", "tijm": "tijm", "rozemarijn": "rozemarijn", "soja": "soja|ketjap", "pindakaas": "pindakaas", "tahin": "tahin", "harissa": "harissa|sambal", "bulgur": "bulgur|quinoa|freekeh", "noedels": "noedel|mie\\b|mihoen", "brood": "brood|pita|baguette|ciabatta|naan|brioche", "deeg": "bladerdeeg|filodeeg|brickvel|brick\\b|yufka|malsouka", "griesmeel": "griesmeel", "wijn": "wijn(?!azijn)|witte wijn|rode wijn", "saffraan": "saffraan", "komijn": "komijn", "kurkuma": "kurkuma|koenjit", "mozzarella": "mozzarella|burrata", "parmezaan": "parmezaan|parmigiano|pecorino|grana", "geitenkaas": "geitenkaas", "ricotta": "ricotta|roomkaas|mascarpone|cottage", "ingemaakte-citroen": "ingemaakte citroen|gekonfijte citroen", "kokosmelk": "kokosmelk|santen"};

// Gourmetten (kerst 2026), nagekeken door het controlepanel
window.RECEPTEN.push(...[
{
"id": "g-zalm-sinaasappel-dille",
"t": "Zalmblokjes met sinaasappel en dille",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden, 3-4 min bakken",
"prijs": 2,
"intro": "Zalm is met kerst feestelijk en op de steen in een paar minuten klaar. Het sinaasappelrasp geeft een frisse kerstgeur.",
"tags": [],
"ing": [
"400|g|zalmfilet zonder vel",
"1||sinaasappel (rasp en sap)",
"2|el|verse dille, fijngehakt",
"1|el|olijfolie",
"||peper en een snufje zout"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Snijd de 400 g zalmfilet in blokjes van 2 x 2 cm.",
""
],
[
"Meng het rasp van 1 sinaasappel, 2 el dille en 1 el olijfolie in een kom. Schep de zalmblokjes erdoor en zet ze afgedekt in de koelkast tot het gourmetten.",
""
],
[
"Leg per persoon 2-3 blokjes op de hete steen. Bak ze 3-4 minuten en draai ze elke minuut een kwartslag.",
""
],
[
"Ze zijn klaar als ze vanbinnen net niet meer glazig zijn. Druppel er wat van het sap van de sinaasappel over en maal er peper over.",
""
]
],
"tip": "Zet de zalm in twee schaaltjes op tafel: één schaaltje nu, het andere na een half uur uit de koelkast.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen"
},
{
"id": "g-coquilles-citroenboter",
"t": "Coquilles met citroen-kappertjesboter",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden, 3 min bakken",
"prijs": 2,
"intro": "Het luxe hapje van de avond. Coquilles zijn heel snel klaar en voelen echt als kerst.",
"tags": [],
"ing": [
"12||coquilles (vers of ontdooid)",
"40|g|zachte roomboter",
"1||citroen (rasp en 1 el sap)",
"1|el|kappertjes, fijngehakt",
"1|el|bieslook, fijngeknipt"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Ontdooi bevroren coquilles een nacht in de koelkast. Dep de 12 coquilles kurkdroog met keukenpapier.",
""
],
[
"Prak 40 g zachte roomboter met het rasp van 1 citroen, 1 el citroensap, 1 el kappertjes en 1 el bieslook. Zet het boterpotje op tafel.",
""
],
[
"Leg per persoon 2-3 coquilles op een heet, schoon stuk van de steen. Bak ze 1,5 minuut per kant tot er een goudbruin korstje op zit.",
""
],
[
"Leg ze op je bord en schep er een klein klontje van de citroen-kappertjesboter op.",
""
]
],
"tip": "Niet langer bakken: te lang gebakken coquilles worden rubberachtig. Ze moeten vanbinnen net wit zijn.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen"
},
{
"id": "g-gamba-knoflook",
"t": "Knoflookgamba's uit het pannetje",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden, 6-8 min in het pannetje",
"prijs": 2,
"intro": "Pittige gamba's die in olie en knoflook liggen te pruttelen onder de steen. Zo heb je iets lekkers terwijl je wacht.",
"tags": [],
"ing": [
"300|g|rauwe gepelde gamba's",
"4|el|olijfolie",
"3|tenen|knoflook, in plakjes",
"1||snufje chilivlokken",
"2|el|peterselie, fijngehakt",
"||stokbrood om te dippen"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Dep de 300 g gamba's droog. Meng de 4 el olijfolie met de 3 tenen knoflook en een snufje chilivlokken in een kommetje.",
""
],
[
"Doe per pannetje 1 el van de knoflookolie en 4-5 gamba's.",
""
],
[
"Schuif het pannetje onder de steen. Laat het 6-8 minuten pruttelen en schud het pannetje halverwege even.",
""
],
[
"De gamba's zijn klaar als ze helemaal roze en vanbinnen wit zijn. Strooi er wat van de 2 el peterselie over en dip er stokbrood in de olie.",
""
]
],
"tip": "Diepvriesgamba's eerst een nacht in de koelkast laten ontdooien en goed droogdeppen, anders wordt het soep.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje"
},
{
"id": "g-kabeljauw-prei-pannetje",
"t": "Kerstvispannetje met kabeljauw en prei",
"land": "gourmet",
"p": 4,
"tijd": "15 min voorbereiden, 8-10 min in het pannetje",
"prijs": 2,
"intro": "Een romig visgratin in het klein. Het is eerst glazig en na tien minuten goudbruin en klaar.",
"tags": [],
"ing": [
"300|g|kabeljauwfilet",
"1||kleine prei, in dunne ringetjes",
"100|ml|kookroom",
"50|g|geraspte kaas (bijv. Gruyère of jong belegen)",
"1|tl|mosterd",
"||peper, nootmuskaat"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Fruit de ringetjes van 1 kleine prei vooraf 4 minuten zacht in een koekenpan. Laat ze afkoelen.",
""
],
[
"Roer 100 ml kookroom met 1 tl mosterd, peper en een snufje nootmuskaat. Snijd de 300 g kabeljauw in blokjes van 1,5 cm.",
""
],
[
"Leg in elk pannetje een lepel prei, 4-5 blokjes kabeljauw en 2 el van de room.",
""
],
[
"Strooi er een flinke snuf van de 50 g geraspte kaas over en schuif het pannetje 8-10 minuten onder de steen, tot de vis wit is en de kaas bubbelt.",
""
]
],
"tip": "Je kunt hier ook een paar gamba's of wat zalmblokjes tussen doen. Zo is het een mini-visschotel.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje"
},
{
"id": "g-dorade-rozemarijn",
"t": "Doradefilet met rozemarijn en citroen",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden, 4-5 min bakken",
"prijs": 2,
"intro": "Een stevige witvis die mooi krokant wordt op de steen. Begin aan de velkant.",
"tags": [],
"ing": [
"4||doradefilets (of zeebaars), ±400 g",
"1|tl|verse rozemarijn, heel fijn gehakt",
"1||citroen, in partjes",
"1|el|olijfolie",
"||grof zeezout en peper"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Snijd de 4 doradefilets in stukken van ongeveer 4 x 4 cm en dep ze droog.",
""
],
[
"Bestrijk de stukken met 1 el olijfolie en bestrooi ze met 1 tl rozemarijn en wat peper.",
""
],
[
"Leg ze met het vel naar beneden op de hete steen. Bak ze 3 minuten tot het vel krokant is.",
""
],
[
"Draai ze om en bak ze nog 1-2 minuten. Knijp er een partje van de citroen over en strooi er een paar korrels zeezout over.",
""
]
],
"tip": "Het vel blijft beter heel als je niet te vroeg draait: los laten liggen tot de vis vanzelf loskomt.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen"
},
{
"id": "g-biefstuk-cranberryboter",
"t": "Biefstukpuntjes met cranberry-rozemarijnboter",
"land": "gourmet",
"p": 4,
"tijd": "15 min voorbereiden, 2-3 min bakken",
"prijs": 2,
"intro": "Mals rundvlees met een kerstboter: zoet, fris en een beetje kruidig.",
"tags": [],
"ing": [
"300|g|biefstuk of ossenhaas (halal kan)",
"50|g|zachte roomboter",
"1|el|gedroogde cranberry's, fijngehakt",
"½|tl|verse rozemarijn, heel fijn",
"||grof zeezout en peper"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Snijd de 300 g biefstuk in plakjes van ½ cm dik (half bevroren snijdt het makkelijker).",
""
],
[
"Prak 50 g zachte roomboter met 1 el gehakte cranberry's, ½ tl rozemarijn en een draai peper. Zet de boter in een potje op tafel.",
""
],
[
"Leg per persoon 2-3 plakjes op de hete steen. Bak ze 1 minuut, draai ze om en bak ze nog ½-1 minuut.",
""
],
[
"Strooi er pas na het omdraaien wat zeezout op. Leg er op je bord een klein klontje van de cranberry-rozemarijnboter op.",
""
]
],
"tip": "Kies echte biefstuk of ossenhaas. Hamburgertjes en gehakt moeten altijd helemaal doorbakken.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen"
},
{
"id": "g-eend-sinaasappel",
"t": "Eendenborst met sinaasappel en honing",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden, 3-4 min bakken",
"prijs": 2,
"intro": "Eend met sinaasappel is een kerstklassieker. In dunne reepjes is het op de steen in een paar minuten klaar.",
"tags": [],
"ing": [
"1||grote eendenborstfilet (±350 g)",
"1||sinaasappel (rasp)",
"1|el|vloeibare honing",
"1||takje tijm, blaadjes",
"||peper en zout"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Snijd het vetlaagje van de 350 g eendenborst voor een groot deel weg (een dun randje is genoeg). Snijd het vlees in reepjes van ½ cm.",
""
],
[
"Leg de reepjes op de hete steen. Bak ze 1,5-2 minuten per kant, tot ze vanbinnen nog licht roze zijn.",
""
],
[
"Roer 1 el honing met het rasp van 1 sinaasappel en de blaadjes van 1 takje tijm.",
""
],
[
"Druppel het honingmengsel pas op je bord over de eend (op de steen verbrandt het) en maal er peper over.",
""
]
],
"tip": "Te veel vet op de steen geeft rook. Snijd daarom vooraf het meeste vet eraf.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen"
},
{
"id": "g-kip-tijm-citroen",
"t": "Kippendij met tijm, citroen en knoflook",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden (+30 min marineren), 6-8 min bakken",
"prijs": 2,
"intro": "Sappige kippendij die minder snel uitdroogt dan kipfilet. Met een frisse kerstkruidenmarinade.",
"tags": [],
"ing": [
"400|g|kippendijfilet (halal kan)",
"1||citroen (rasp)",
"1|teen|knoflook, geperst",
"1|tl|tijm",
"1|el|olijfolie",
"||peper en zout"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Snijd de 400 g kippendij in dunne reepjes van hooguit 1 cm dik.",
""
],
[
"Meng het rasp van 1 citroen, 1 teen knoflook, 1 tl tijm en 1 el olijfolie. Schep de kip erdoor en laat hem 30 minuten afgedekt in de koelkast staan.",
""
],
[
"Dep de reepjes droog met keukenpapier en leg ze met het 'rauwe' vorkje op de hete steen.",
""
],
[
"Bak ze 6-8 minuten en draai ze regelmatig. Snijd één reepje open: het moet helemaal wit zijn, zonder roze.",
""
]
],
"tip": "Kip komt in een apart schaaltje met een eigen vorkje. Leg gebakken kip nooit terug op het bord van de rauwe kip.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen"
},
{
"id": "g-brie-cranberry-walnoot",
"t": "Brie met cranberry en walnoot",
"land": "gourmet",
"p": 4,
"tijd": "5 min voorbereiden, 5-7 min in het pannetje",
"prijs": 2,
"intro": "Een smeltend kaaspannetje dat naar kerst smaakt. Heerlijk om met stokbrood in te dippen.",
"tags": [],
"ing": [
"200|g|brie of camembert",
"2|el|cranberrycompote (of veenbessensaus)",
"30|g|walnoten, grof gehakt",
"1|tl|vloeibare honing",
"||stokbrood"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Snijd de 200 g brie in plakjes of blokjes van 1 cm.",
""
],
[
"Leg in elk pannetje 3-4 stukjes brie met 1 tl cranberrycompote erop.",
""
],
[
"Strooi er wat van de 30 g walnoten over en druppel er een beetje van de 1 tl honing op.",
""
],
[
"Schuif het pannetje 5-7 minuten onder de steen, tot de kaas zacht en gesmolten is. Dip er stokbrood in.",
""
]
],
"tip": "Ook lekker met een plakje peer onder de kaas.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje"
},
{
"id": "g-champignon-roomkaas",
"t": "Gevulde champignons met kruidenkaas",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden, 8-10 min in het pannetje",
"prijs": 2,
"intro": "Kastanjechampignons met een kern van kruidenkaas en een korstje. Vegetarisch, en ook gourmetters die vlees eten vinden ze lekker.",
"tags": [],
"ing": [
"12||kastanjechampignons",
"100|g|roomkaas met knoflook en kruiden",
"40|g|geraspte kaas",
"1|el|bladpeterselie, fijngehakt",
"||peper"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Draai de steeltjes uit de 12 champignons en hak de steeltjes fijn.",
""
],
[
"Roer de gehakte steeltjes door de 100 g kruidenroomkaas met wat peper.",
""
],
[
"Vul elke champignon met een theelepel van het mengsel en strooi er wat van de 40 g geraspte kaas over.",
""
],
[
"Zet 3 champignons in een pannetje en schuif ze 8-10 minuten onder de steen, tot de kaas goudbruin is. Strooi er wat van de 1 el peterselie over.",
""
]
],
"tip": "Maak ze vooraf klaar en zet ze gevuld in de koelkast. Aan tafel hoef je ze dan alleen nog onder de steen te schuiven.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje"
},
{
"id": "g-appel-speculaas-crumble",
"t": "Appel-speculaascrumble uit het pannetje",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden, 6-8 min in het pannetje",
"prijs": 2,
"intro": "Warme appel met kaneel en een krokant speculaaslaagje. Het is een kerstmisversie van appelcrumble.",
"tags": [],
"ing": [
"2||appels (bijv. Elstar), in kleine blokjes",
"1|el|bruine suiker",
"½|tl|kaneel",
"20|g|roomboter",
"6||speculaasjes, verkruimeld",
"||vanille-ijs of slagroom"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Schep de blokjes van 2 appels om met 1 el bruine suiker en ½ tl kaneel.",
""
],
[
"Doe in elk pannetje een klein klontje van de 20 g roomboter en 2-3 el van de appelblokjes.",
""
],
[
"Schuif het pannetje 5-6 minuten onder de steen tot de appel zacht is.",
""
],
[
"Strooi er wat van de 6 verkruimelde speculaasjes over en laat het nog 1-2 minuten warm worden. Serveer met een bolletje vanille-ijs.",
""
]
],
"tip": "Maak de steen eerst even schoon met keukenpapier (pas op, heet!), dan smaakt het toetje niet naar vis.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje"
},
{
"id": "g-peer-chocolade",
"t": "Peer met warme chocolade en sinaasappel",
"land": "gourmet",
"p": 4,
"tijd": "5 min voorbereiden, 5-6 min in het pannetje",
"prijs": 2,
"intro": "Een simpel toetje: zachte peer met smeltende pure chocolade. Iedereen maakt zijn eigen pannetje.",
"tags": [],
"ing": [
"2||rijpe peren, in plakjes",
"60|g|pure chocolade, in stukjes",
"1||sinaasappel (rasp)",
"1|el|geschaafde amandelen",
"4|el|slagroom of Griekse yoghurt"
],
"gear": [
"gourmetstel met steen en pannetjes"
],
"steps": [
[
"Leg in elk pannetje 4-5 plakjes van de 2 peren.",
""
],
[
"Leg er 2-3 stukjes van de 60 g pure chocolade op en strooi er een beetje van het rasp van 1 sinaasappel over.",
""
],
[
"Schuif het pannetje 5-6 minuten onder de steen, tot de chocolade smelt en de peer warm is.",
""
],
[
"Strooi er wat van de 1 el geschaafde amandelen over en schep er 1 el slagroom of yoghurt op.",
""
]
],
"tip": "Kinderen vinden het extra leuk met een paar mini-marshmallows erbij.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje"
},
{
"id": "g-saus-limoen-dille",
"t": "Limoen-dillesaus",
"land": "gourmet",
"p": 4,
"tijd": "5 min",
"prijs": 2,
"intro": "Een frisse saus die bij alle vis en coquilles past.",
"tags": [],
"ing": [
"150|ml|Griekse yoghurt",
"2|el|mayonaise",
"1||limoen (rasp en 1 el sap)",
"2|el|verse dille, fijngehakt",
"||peper en zout"
],
"gear": [
"kom",
"garde"
],
"steps": [
[
"Roer 150 ml Griekse yoghurt met 2 el mayonaise glad.",
""
],
[
"Roer er het rasp van 1 limoen, 1 el limoensap en 2 el dille door.",
""
],
[
"Breng op smaak met peper en zout en zet de saus tot gebruik in de koelkast.",
""
]
],
"tip": "Een dag van tevoren maken mag, dan trekt de smaak beter in.",
"check": [],
"nieuw": "2026-12-21",
"waar": "koud"
},
{
"id": "g-saus-cranberry-mosterd",
"t": "Cranberry-mosterdsaus",
"land": "gourmet",
"p": 4,
"tijd": "5 min",
"prijs": 2,
"intro": "Zoet en pittig tegelijk: lekker bij eend, kip en biefstuk.",
"tags": [],
"ing": [
"4|el|cranberrycompote (veenbessensaus)",
"1|el|grove mosterd",
"2|el|mayonaise",
"1|tl|honing"
],
"gear": [
"kom",
"garde"
],
"steps": [
[
"Roer 4 el cranberrycompote los in een kom.",
""
],
[
"Roer er 1 el grove mosterd, 2 el mayonaise en 1 tl honing door.",
""
],
[
"Proef en voeg eventueel nog een beetje mosterd toe als je hem pittiger wilt.",
""
]
],
"tip": "Mooi rood op tafel, dus meteen kerstsfeer.",
"check": [],
"nieuw": "2026-12-21",
"waar": "koud"
},
{
"id": "g-saus-groene-kruiden",
"t": "Groene kruidensaus",
"land": "gourmet",
"p": 4,
"tijd": "5 min",
"prijs": 2,
"intro": "Een frisse groene saus van verse kruiden en olie, lekker bij vlees, vis en groente.",
"tags": [],
"ing": [
"1||bosje bladpeterselie",
"½||bosje koriander of basilicum",
"1|teen|knoflook",
"1|el|rode wijnazijn of citroensap",
"6|el|olijfolie",
"||snufje chilivlokken, zout"
],
"gear": [
"kom",
"garde"
],
"steps": [
[
"Hak het bosje peterselie en ½ bosje koriander heel fijn (of pulseer ze kort in een hakmolentje).",
""
],
[
"Pers 1 teen knoflook erbij en roer er 1 el azijn of citroensap en 6 el olijfolie door.",
""
],
[
"Breng op smaak met een snufje chilivlokken en zout. Laat de saus 15 minuten staan.",
""
]
],
"tip": "Zonder alcohol en halal. Zet de saus apart van het rauwe vlees en gebruik een eigen lepel.",
"check": [],
"nieuw": "2026-12-21",
"waar": "koud"
}
]);
window.RECEPTEN.push(...[
{
"id": "g-halloumi-granaatappel",
"t": "Halloumi met granaatappel en munt",
"land": "gourmet",
"p": 4,
"tijd": "5 min voorbereiden, 3-4 min bakken",
"prijs": 1,
"intro": "Halloumi is de kaas die niet smelt maar een goudbruin korstje krijgt. Met rode granaatappelpitjes ziet het er meteen uit als kerst.",
"tags": [],
"ing": [
"250|g|halloumi",
"½||granaatappel (de pitjes)",
"1|el|verse munt, fijngesneden",
"1|el|vloeibare honing",
"1||limoen (rasp en 1 el sap)",
"||peper"
],
"gear": [
"gourmetstel"
],
"steps": [
[
"Snijd de 250 g halloumi in plakken of blokjes van 1 cm dik en dep ze droog.",
""
],
[
"Roer 1 el honing met het rasp van 1 limoen en 1 el limoensap in een kommetje. Zet het met de pitjes van ½ granaatappel en 1 el munt op tafel.",
""
],
[
"Leg per persoon 3-4 stukjes halloumi op de hete steen. Bak ze 1,5-2 minuten per kant tot er een goudbruin korstje op zit.",
""
],
[
"Leg ze op je bord, druppel er wat van de honing-limoen over en strooi er granaatappelpitjes, munt en peper over.",
""
]
],
"tip": "Halloumi is al zout: niet extra zouten. Wel snel opeten, afgekoeld wordt hij taai.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen",
"sets": [
"steen",
"plaat"
],
"vega": true,
"vegan": false,
"pittig": 0
},
{
"id": "g-paddenstoelen-tijm-knoflook",
"t": "Paddenstoelenpannetje met tijm en knoflook",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden, 6-8 min in het pannetje",
"prijs": 1,
"intro": "Een bos-mix van paddenstoelen die in knoflookolie ligt te pruttelen. Lekker op stokbrood, en ook de vleeseters scheppen ervan.",
"tags": [],
"ing": [
"300|g|gemengde paddenstoelen (bijv. kastanjechampignons, oesterzwammen, shiitake)",
"4|el|olijfolie",
"2||tenen knoflook, in plakjes",
"1|tl|tijm",
"1|el|bladpeterselie, fijngehakt",
"||peper en zout",
"||stokbrood"
],
"gear": [
"gourmetstel"
],
"steps": [
[
"Snijd of scheur de 300 g paddenstoelen in stukjes van 1-2 cm.",
""
],
[
"Meng de 4 el olijfolie met de 2 tenen knoflook en 1 tl tijm. Schep de paddenstoelen erdoor met wat peper.",
""
],
[
"Doe per pannetje 3-4 el van de paddenstoelen en schuif het 6-8 minuten onder de steen. Schud halverwege even.",
""
],
[
"Strooi er een snufje zout en wat van de 1 el peterselie over en schep het op een stukje stokbrood.",
""
]
],
"tip": "Op steen of bakplaat kan ook: leg de stukjes los neer en bak ze 2-3 minuten per kant. Zout pas aan het eind, anders gaan ze lekken.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje",
"sets": [
"pannetje",
"steen",
"plaat"
],
"vega": true,
"vegan": true,
"pittig": 0
},
{
"id": "g-pompoen-salie-chili",
"t": "Pompoenplakjes met salie, ahornsiroop en chili",
"land": "gourmet",
"p": 4,
"tijd": "15 min voorbereiden, 4-6 min bakken",
"prijs": 1,
"intro": "Zoete pompoen met een randje karamel en een klein pittig tikje. Een warme wintergroente die prachtig oranje kleurt op de steen.",
"tags": [],
"ing": [
"½||flespompoen (±400 g), geschild",
"1|el|olijfolie",
"6||blaadjes verse salie, fijngesneden",
"1|el|ahornsiroop",
"1||snufje chilivlokken",
"||grof zeezout"
],
"gear": [
"gourmetstel"
],
"steps": [
[
"Snijd de 400 g pompoen in plakjes van ½ cm dik.",
""
],
[
"Kook de plakjes 3 minuten in water met een snufje zout, giet af en laat ze droog uitdampen. Zo zijn ze aan tafel snel gaar.",
""
],
[
"Schep de plakjes om met 1 el olijfolie en de 6 gesneden salieblaadjes.",
""
],
[
"Leg per persoon 3-4 plakjes op de hete steen. Bak ze 2-3 minuten per kant tot ze zacht zijn en bruine randjes hebben.",
""
],
[
"Druppel er op je bord wat van de 1 el ahornsiroop over en strooi er een snufje chilivlokken en zeezout over.",
""
]
],
"tip": "De pompoen kun je 's ochtends al voorkoken. Ahornsiroop pas op je bord: op de steen verbrandt hij.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen",
"sets": [
"steen",
"plaat"
],
"vega": true,
"vegan": true,
"pittig": 1
},
{
"id": "g-tempe-sinaasappel-ketjap",
"t": "Tempé met sinaasappel-ketjapglaze",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden (+30 min marineren), 4-5 min bakken",
"prijs": 1,
"intro": "Stevige tempé met een zoet-zoute kerstglaze. Een eiwitrijk hapje dat ook vleeseters verrast.",
"tags": [],
"ing": [
"300|g|tempé",
"3|el|ketjap manis",
"1||sinaasappel (rasp en 3 el sap)",
"1||teen knoflook, geperst",
"1|tl|geraspte gember",
"1|el|sesamzaadjes"
],
"gear": [
"gourmetstel"
],
"steps": [
[
"Snijd de 300 g tempé in plakjes van ½ cm dik.",
""
],
[
"Roer 3 el ketjap, het rasp van 1 sinaasappel, 3 el sinaasappelsap, 1 teen knoflook en 1 tl gember door elkaar. Schep de tempé erdoor en laat hem 30 minuten trekken.",
""
],
[
"Haal de tempé uit de marinade en dep hem een beetje droog. Giet de rest van de marinade in een kommetje voor op tafel.",
""
],
[
"Leg per persoon 3-4 plakjes op de hete steen. Bak ze 2 minuten per kant tot ze krokant zijn.",
""
],
[
"Druppel er op je bord een beetje van de marinade over en strooi er wat van de 1 el sesamzaadjes over.",
""
]
],
"tip": "Liever tofu? Neem 300 g stevige tofu, pers hem 15 minuten uit tussen keukenpapier en marineer hem op dezelfde manier.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen",
"sets": [
"steen",
"plaat"
],
"vega": true,
"vegan": true,
"pittig": 0
},
{
"id": "g-groentespiesjes-rozemarijn",
"t": "Mini kerstspiesjes met groente en rozemarijn",
"land": "gourmet",
"p": 4,
"tijd": "20 min voorbereiden, 5-6 min bakken",
"prijs": 1,
"intro": "Rood, groen en geel aan een prikker: deze spiesjes zijn de kerstboompjes van de gourmetsteen. Kinderen rijgen ze graag zelf.",
"tags": [],
"ing": [
"1||rode paprika",
"1||gele paprika",
"1||kleine courgette",
"1||rode ui",
"12||cherrytomaatjes",
"2|el|olijfolie",
"1|tl|verse rozemarijn, heel fijn",
"||peper en zout",
"12||korte houten prikkers"
],
"gear": [
"gourmetstel"
],
"steps": [
[
"Snijd de 2 paprika's en de 1 courgette in blokjes van 1,5 cm en de 1 rode ui in partjes.",
""
],
[
"Rijg aan elk van de 12 prikkers om en om paprika, courgette, ui en 1 cherrytomaatje.",
""
],
[
"Bestrijk de spiesjes met 2 el olijfolie gemengd met 1 tl rozemarijn en wat peper.",
""
],
[
"Leg per persoon 2-3 spiesjes op de hete steen. Bak ze 5-6 minuten en draai ze elke 2 minuten een kwartslag.",
""
],
[
"Strooi er op je bord een snufje zout over. Lekker met de groene kruidensaus.",
""
]
],
"tip": "Week houten prikkers 15 minuten in water, dan schroeien ze niet. Neem korte prikkers, zodat ze plat op de steen liggen.",
"check": [],
"nieuw": "2026-12-21",
"waar": "steen",
"sets": [
"steen",
"plaat"
],
"vega": true,
"vegan": true,
"pittig": 0
},
{
"id": "g-spruitjes-kastanje-kaas",
"t": "Spruitjes-kastanjepannetje met Gruyère",
"land": "gourmet",
"p": 4,
"tijd": "15 min voorbereiden, 7-9 min in het pannetje",
"prijs": 1,
"intro": "Spruitjes en kastanjes horen bij kerst. Onder een laagje gesmolten kaas worden ook spruitjeshaters om.",
"tags": [],
"ing": [
"250|g|spruitjes",
"100|g|gekookte kastanjes (vacuüm verpakt)",
"75|g|geraspte Gruyère of belegen kaas",
"3|el|kookroom",
"1|tl|grove mosterd",
"||peper en nootmuskaat"
],
"gear": [
"gourmetstel"
],
"steps": [
[
"Maak de 250 g spruitjes schoon, kook ze 5 minuten en snijd ze in vieren.",
""
],
[
"Brokkel de 100 g kastanjes in kleine stukjes. Roer 3 el kookroom met 1 tl grove mosterd, peper en een snufje nootmuskaat.",
""
],
[
"Doe in elk pannetje 2-3 el spruitjes en een paar stukjes kastanje, met 1 el van de mosterdroom erover.",
""
],
[
"Strooi er een flinke snuf van de 75 g geraspte kaas over en schuif het pannetje 7-9 minuten onder de steen, tot de kaas goudbruin bubbelt.",
""
]
],
"tip": "Gebruik vegetarische kaas (zonder dierlijk stremsel) als er strenge vegetariërs aan tafel zitten.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje",
"sets": [
"pannetje"
],
"vega": true,
"vegan": false,
"pittig": 0
},
{
"id": "g-biet-geitenkaas-walnoot",
"t": "Rode biet met geitenkaas, honing en walnoot",
"land": "gourmet",
"p": 4,
"tijd": "5 min voorbereiden, 6-8 min in het pannetje",
"prijs": 1,
"intro": "Diep kerstrood met romige geitenkaas eroverheen. Een pannetje dat er net zo mooi uitziet als het smaakt.",
"tags": [],
"ing": [
"2||gekookte rode bieten (±250 g)",
"100|g|zachte geitenkaas",
"30|g|walnoten, grof gehakt",
"1|el|vloeibare honing",
"½|tl|tijm",
"||peper"
],
"gear": [
"gourmetstel"
],
"steps": [
[
"Snijd de 2 gekookte bieten in blokjes van 1 cm.",
""
],
[
"Leg in elk pannetje 2-3 el bietblokjes en verkruimel er een stukje van de 100 g geitenkaas over.",
""
],
[
"Strooi er wat van de 30 g walnoten en ½ tl tijm over en druppel er een beetje van de 1 el honing op.",
""
],
[
"Schuif het pannetje 6-8 minuten onder de steen, tot de geitenkaas zacht en licht gekleurd is. Maal er peper over.",
""
]
],
"tip": "Vegan maken? Neem plantaardige roomkaas en ahornsiroop in plaats van geitenkaas en honing.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje",
"sets": [
"pannetje"
],
"vega": true,
"vegan": false,
"pittig": 0
},
{
"id": "g-kikkererwten-spinazie-pittig",
"t": "Pittig kikkererwten-spinaziepannetje",
"land": "gourmet",
"p": 4,
"tijd": "10 min voorbereiden, 7-8 min in het pannetje",
"prijs": 1,
"intro": "Een warm, kruidig pannetje met kikkererwten, tomaat en spinazie. Stevig, vullend en helemaal plantaardig.",
"tags": [],
"ing": [
"1||blik kikkererwten (400 g), uitgelekt",
"100|g|jonge spinazie, grof gesneden",
"4|el|tomatenpassata",
"1||teen knoflook, geperst",
"1|tl|gerookt paprikapoeder",
"½|tl|komijn",
"1||snufje chilivlokken",
"1|el|olijfolie",
"||zout"
],
"gear": [
"gourmetstel"
],
"steps": [
[
"Spoel de 400 g kikkererwten af en laat ze goed uitlekken.",
""
],
[
"Roer 4 el passata met 1 teen knoflook, 1 tl gerookt paprikapoeder, ½ tl komijn, een snufje chilivlokken, 1 el olijfolie en wat zout.",
""
],
[
"Schep de kikkererwten en de 100 g spinazie door de tomatensaus.",
""
],
[
"Doe per pannetje 3 el van het mengsel en schuif het 7-8 minuten onder de steen, tot het warm is en pruttelt. Lekker met stokbrood.",
""
]
],
"tip": "Niet van pittig? Laat de chilivlokken weg en zet ze in een schaaltje op tafel, dan kiest ieder zelf.",
"check": [],
"nieuw": "2026-12-21",
"waar": "pannetje",
"sets": [
"pannetje"
],
"vega": true,
"vegan": true,
"pittig": 1
}
]);
window.RECEPTEN.push({"id": "g-kaasfondue-pannetje", "t": "Kaasfondue uit het pannetje", "land": "gourmet", "p": 4, "tijd": "20 min voorbereiden, 6 min smelten", "prijs": 2, "intro": "Je gourmetstel is ook een mini-fondue: in elk pannetje smelt je je eigen kaasfondue. Geen fonduepan nodig. Met broccoli, krieltjes, peer, vijg en stokbrood om in te dippen.", "tags": [], "ing": ["200|g|gruyère, geraspt", "200|g|emmentaler, geraspt", "1|el|maïzena", "1||teen knoflook, doormidden", "125|ml|droge witte wijn (halal: appelsap met 1 tl citroensap)", "||snufje nootmuskaat en zwarte peper", "1||stokbrood", "1||broccoli", "400|g|krieltjes met schil", "250|g|kastanjechampignons", "4||verse vijgen (of 8 gedroogde)", "2||peren", "||augurkjes en zilveruitjes"], "gear": ["gourmetstel met pannetjes", "pan", "fonduevorkjes of satéprikkers"], "steps": [["Kook de 400 g krieltjes met schil in 12 minuten gaar. Kook de roosjes van de broccoli de laatste 3 minuten mee, zodat ze nog knapperig zijn. Snijd het stokbrood in blokjes van 2 cm, de 2 peren in partjes en de 4 vijgen in vieren.", ""], ["Meng de 200 g gruyère en de 200 g emmentaler in een kom met de 1 el maïzena en een snufje nootmuskaat en zwarte peper. De maïzena zorgt dat de fondue glad blijft.", ""], ["Wrijf elk pannetje in met de doorgesneden teen knoflook. Doe er 3 el kaasmengsel in en schenk er 1 el witte wijn over. Voor halal of zonder alcohol gebruik je 1 el appelsap met een paar druppels citroensap.", ""], ["Schuif het pannetje onder de hete plaat en laat de kaas 5 tot 7 minuten smelten tot hij borrelt. Roer één keer om met je spatel.", ""], ["Prik de broccoli, krieltjes, stokbrood, peer en vijg aan je vorkje en dip ze in de warme kaas. Leg de 250 g champignons eerst even op de steen of plaat: gegrild zijn ze extra lekker in de kaas.", ""], ["Zet meteen een nieuw pannetje klaar terwijl je eet, dan staat er steeds warme kaas op tafel. Eet de augurkjes en zilveruitjes ertussendoor: het zuur maakt de kaas lichter.", ""]], "tip": "Hoeveel kaas? Bij de gourmet is 100 g per persoon genoeg; eet je alleen kaasfondue, reken dan 200 g per persoon. Geen tijd om te raspen? Een kant-en-klaar pak uit de supermarkt werkt ook, zoals Emmi Fondü original (met witte wijn en kirsch) of AH Zwitserse kaasfondue: 3 el per pannetje. Er zijn ook pakken zonder alcohol. Welke wijn? Een droge, frisse witte, zoals Zwitserse Fendant (chasselas), Pinot grigio of Sauvignon blanc. Die drink je er ook bij.", "check": [], "nieuw": "2026-12-21", "waar": "pannetje", "sets": ["pannetje"], "noot": "Alleen in de pannetjes. Heeft je gourmetstel geen pannetjes? Smelt de kaas dan in een klein steelpannetje op het fornuis en zet dat op tafel.", "halalok": true, "pittig": 0});
window.RECEPTEN.push({"id": "pannenkoeken", "t": "Pannenkoeken: het perfecte beslag (+ appel, kaas en spek)", "land": "bak", "van": "Wendy", "p": 4, "eenheid": "", "tijd": "15 min + 30 min rusten, 30 min bakken", "prijs": 1, "intro": "Het basisbeslag voor ± 8 pannenkoeken in een pan van 24 cm, plus Wendy's favoriet: appel, kaas en spek. En nee, de eerste pannenkoek hoeft niet weg.", "tags": ["bloem", "ei", "melk", "boter", "appel", "kaas", "spek"], "ing": ["300|g|bloem", "1|tl|zout", "2||eieren", "500|ml|melk", "30|g|gesmolten boter of een scheutje olie", "||boter en een beetje olie om te bakken", "||Appel, kaas en spek, per pannenkoek:", "2||plakjes spek", "½||appel, in dunne plakjes", "||handje geraspte kaas", "||stroop"], "gear": ["kom", "garde", "koekenpan van 24 cm met deksel", "soeplepel", "keukenpapier"], "steps": [["Zeef de 300 g bloem met 1 tl zout in een kom. Klop de 2 eieren en de helft van de 500 ml melk erdoor tot een glad beslag. Klop dan de rest van de melk erdoor en roer als laatste de 30 g gesmolten boter of olie erdoor. Niet te lang mixen, anders worden ze taai.", ""], ["Laat het beslag een half uur tot een uur rusten.", ""], ["Verwarm de pan op middelhoog vuur met een klontje boter en een beetje olie. De pan is klaar als het schuim van de boter wegtrekt. Smeer de boter met keukenpapier uit tot aan de rand.", ""], ["Schep een soeplepel beslag in de pan en draai de pan rond. Bak ± 2 minuten tot de bovenkant droog is, keer om en bak nog 1 minuut.", ""], ["Appel, kaas en spek: bak eerst de 2 plakjes spek even uit, leg de dunne plakjes van ½ appel erbij en keer alles om. Giet er een soeplepel beslag over. Na het keren gaat het handje kaas erop, met de deksel op de pan tot de kaas gesmolten is. Stroop erover.", ""]], "tip": "De eerste pannenkoek mislukt bijna altijd omdat de pan nog te koud is of te weinig boter heeft. Geduld! Doe geen suiker in het beslag: dat brandt aan. Lekker op een naturel pannenkoek: stroop en poedersuiker, citroen en suiker, banaan en kaneel, geitenkaas met honing en walnoot, of Nutella en aardbei.", "check": [], "nieuw": "2026-12-21"},{"id": "crepes", "t": "Crêpes (zoet en hartig)", "land": "bak", "van": "Wendy", "p": 4, "tijd": "10 min + 1 uur rusten, 25 min bakken", "prijs": 1, "intro": "Dunne Franse pannenkoekjes uit Bretagne: ± 10 stuks in een pan van 20 cm. Zoet met suiker of Nutella, of hartig met ham, kaas en ei.", "tags": ["bloem", "ei", "melk", "boter", "ham", "kaas"], "ing": ["125|g|bloem", "2||eieren", "350|ml|melk", "30|g|gesmolten boter", "||snufje zout", "1|el|suiker en wat vanille (voor zoete crêpes, optioneel)", "||boter om te bakken", "||Hartig: plakjes ham, geraspte kaas en 1 ei per crêpe", "||Zoet: boter en suiker, citroen en suiker, of Nutella en banaan"], "gear": ["kom", "garde", "koekenpan met lage rand (20 cm)", "pollepel"], "steps": [["Klop de 2 eieren los met de 350 ml melk. Zeef de 125 g bloem erboven en klop tot er geen klontjes meer zijn.", ""], ["Roer de 30 g gesmolten boter en een snufje zout er als laatste door. Voor zoete crêpes ook 1 el suiker en wat vanille.", ""], ["Laat het beslag minstens 1 uur rusten, nog beter een hele nacht in de koelkast. Hoe langer, hoe malser.", ""], ["Verwarm de pan op middelhoog vuur en vet hem in met een beetje boter. Giet ± 60 ml beslag in de pan en draai snel rond tot de bodem dun bedekt is.", ""], ["Bak 1 tot 2 minuten tot de randjes bruin worden, keer om en bak nog 30 seconden.", ""], ["Hartige crêpe: keer de crêpe, leg er ham en kaas op, breek 1 ei in het midden en vouw de randen naar binnen. Deksel op de pan tot het eiwit gestold is.", ""]], "tip": "Ook bij koks mislukt de eerste crêpe vaak: zo vind je de juiste hoeveelheid beslag en hitte. Crêpes blijven 2 dagen goed in de koelkast en tot 3 maanden in de vriezer.", "check": [], "nieuw": "2026-12-21"});
window.RECEPTEN.push({"id": "ovenschotel-juud-wout", "t": "Juud's en Wout's heerlijke ovenschotel", "land": "pasta", "van": "Juud en Wout", "p": 2, "tijd": "40 min", "prijs": 1, "intro": "Een romige penne-ovenschotel met achterham, tomaat, bosui en mosterdkaas, met een krokant korstje. Let op: het is veel snijwerk! Toen Juud en Wout hem de laatste keer maakten, haalde Juud de schaal uit de oven... en liet hem per ongeluk op de grond vallen. Wat deden ze? Samen terug naar de winkel, alles opnieuw gekocht en de hele ovenschotel nog een keer gemaakt. Zo lekker is hij.", "tags": ["pasta", "ham", "tomaat", "bosui", "kaas", "roomkaas"], "ing": ["150|g|penne rigate", "3||bosuitjes", "3||tomaten", "75|g|achterham (een dikke plak)", "100|g|mosterdkaas", "50|g|kruidenroomkaas (of meer naar smaak)", "2|el|curry gewürzsaus", "1|el|paneermeel", "25|g|boter", "||Italiaanse kruiden, vers of gedroogd", "||zout en peper"], "gear": ["ovenschaal", "pan", "grote kom", "snijplank en mes"], "steps": [["Verwarm de oven voor op 200 °C en vet de ovenschaal in met een beetje van de 25 g boter.", ""], ["Snijd de 3 tomaten in hele kleine stukjes, de 3 bosuitjes in dunne ringetjes, de 75 g achterham in kleine stukjes en de 100 g mosterdkaas in kleine blokjes.", ""], ["Kook de 150 g penne volgens de verpakking en giet af.", ""], ["Doe de tomaat, bosui, ham en mosterdkaas in een grote kom. Voeg de warme penne toe en meng alles goed door elkaar.", ""], ["Roer de 50 g kruidenroomkaas en de 2 el curry gewürzsaus erdoor. Wees gerust royaal als je hem extra romig wilt. Breng op smaak met Italiaanse kruiden, zout en peper.", ""], ["Schep het pastamengsel in de ingevette ovenschaal en verdeel het gelijkmatig.", ""], ["Bestrooi de bovenkant met de 1 el paneermeel en verdeel de rest van de boter in kleine klontjes over de hele bovenkant.", ""], ["Bak de ovenschotel 20 tot 25 minuten, tot de mosterdkaas gesmolten is en de bovenkant goudbruin en krokant is. Haal hem voorzichtig uit de oven!", ""]], "tip": "Je kunt het snijwerk een uur van tevoren doen en alles afgedekt in de koelkast zetten. Dubbel de hoeveelheden voor 4 personen.", "check": [], "nieuw": "2026-12-21"});
window.RECEPTEN.push({"id": "pastasalade-juud", "t": "Juud's pastasalade met rundersalami en sinaasappel", "land": "pasta", "van": "Juud", "p": 4, "tijd": "30 min + 1 uur laten intrekken", "prijs": 1, "intro": "Een frisse pastasalade met rundersalami, prei en sinaasappel. Juud bewaart dit recept al jaren als vergeeld AH-knipseltje. Op vakantie naar Zuid-Frankrijk maakten ze hem altijd onderweg: halverwege, bij Lyon, hielden ze pauze en zetten ze de pastasalade op tafel. 'Eindeloos lekker,' zegt Juud, 'en laat hem even intrekken, dan is hij nog lekkerder.'", "tags": ["pasta", "salami", "prei", "sinaasappel", "mosterd"], "ing": ["200|g|pipe rigate (of andere korte pasta)", "1||prei", "250|g|rundersalami (1 stuk)", "2||sinaasappels", "1|tl|mosterd", "75|ml|olijfolie", "||zout en versgemalen peper", "1|el|basilicum (vers of diepvries)"], "gear": ["pan", "grote kom", "garde of vork", "scherp mesje"], "steps": [["Kook de 200 g pasta volgens de verpakking.", ""], ["Maak de prei schoon, snijd hem in dunne ringetjes en was ze goed.", ""], ["Snijd ⅓ van de 250 g rundersalami schuin in dunne plakjes voor de garnering. Snijd de rest in kleine blokjes.", ""], ["Pers 1 sinaasappel uit. Schil de andere sinaasappel dik, tot op het vruchtvlees. Snijd met een scherp mesje de partjes tussen de vliesjes los en snijd ze in stukjes.", ""], ["Giet de pasta af. Klop in een grote kom het sinaasappelsap, 1 tl mosterd, 75 ml olijfolie, zout en peper tot een sausje.", ""], ["Schep de 1 el basilicum, de pasta, de salamiblokjes, de stukjes sinaasappel en de prei door het sausje. Laat de salade ongeveer 1 uur staan, zodat de smaken goed intrekken.", ""], ["Schep de salade nog één keer om, verdeel hem over 4 borden en leg de salamiplakjes erop.", ""]], "tip": "Rundersalami is zonder varkensvlees. Wil je hem halal, kies dan rundersalami met een halal-keurmerk. Ook lekker als lunch de volgende dag.", "check": [], "nieuw": "2026-12-21"});
window.RECEPTEN.push({"id": "kip-hachee-juud-wendy", "t": "Juud's & Wendy's super snelle, super makkelijke, super smakelijke kip hachee", "land": "nl", "van": "Juud en Wendy", "p": 4, "tijd": "30 min", "prijs": 1, "intro": "Pure nostalgie: Juud en Wendy kennen elkaar al sinds hun 18e en maakten dit in hun studententijd steeds weer. Zoete gekaramelliseerde uien met bruine basterdsuiker, malse reepjes kip en een romig sausje. Lekker met (zilvervlies)rijst of mihoen.", "tags": ["kipfilet", "kip", "ui", "rijst", "crème fraîche"], "ing": ["500|g|kipfilet, in reepjes", "2|el|olijfolie", "6||grote uien (± 300 g of meer), fijn gesneden", "2|el|bruine basterdsuiker", "1||kippenbouillontablet", "300|ml|water", "1||potje (demi-)crème fraîche, uit de koelkast gehaald", "||zout en versgemalen peper", "||bieslook, fijngeknipt (optioneel)", "||zilvervliesrijst, witte rijst of mihoen"], "gear": ["wok of braadpan", "pan voor de rijst"], "steps": [["Haal de crème fraîche alvast uit de koelkast. Kook de rijst of mihoen volgens de verpakking.", ""], ["Verhit 2 el olijfolie in de wok. Roerbak de 6 fijngesneden uien met 2 el bruine basterdsuiker tot ze goudbruin en zacht zijn.", ""], ["Doe de 500 g kipreepjes erbij en roerbak 1 minuut mee.", ""], ["Roer een beetje warm water door de crème fraîche, dan schift hij niet. Voeg de 300 ml water, het verkruimelde bouillontablet en de crème fraîche toe en breng al roerend aan de kook.", ""], ["Laat de hachee een paar minuten zachtjes pruttelen tot de kip en de uien gaar zijn. Breng op smaak met zout en peper.", ""], ["Schep op de rijst en strooi er wat bieslook over.", ""]], "tip": "Saus te dun? Los 1 tl aardappelzetmeel op in een beetje koud water en roer het door de pruttelende saus. Lekker met een groente naar keuze erbij, zoals sperziebonen of broccoli.", "check": [], "nieuw": "2026-12-21"});
window.RECEPTEN.push({"id": "gnocchi-ovenschotel-juud", "t": "Juud's gnocchi uit de oven met andijvie en ricotta", "land": "pasta", "van": "Juud", "p": 2, "tijd": "30 min", "prijs": 1, "intro": "Een snelle vegetarische ovenschotel: gnocchi in een saus van geroosterde paprika en tomaat, met witte bonen, andijvie en dotjes ricotta. Juud vond hem in een van haar kookboeken.", "tags": ["gnocchi", "paprika", "tomaat", "witte bonen", "andijvie", "ricotta", "knoflook"], "ing": ["2||teentjes knoflook", "4||geroosterde paprika's (uit een pot)", "400|g|tomatenblokjes (uit blik)", "150|g|witte bonen (uit pot of blik)", "200|g|gesneden andijvie", "400|g|gnocchi", "100|g|ricotta", "||paar takjes basilicum", "||olijfolie", "||peper"], "gear": ["ovenschaal", "pan", "vergiet"], "steps": [["Verwarm de oven voor op 200 °C.", ""], ["Pel de 2 teentjes knoflook en snijd ze klein. Snijd de 4 geroosterde paprika's in stukjes.", ""], ["Verhit een scheutje olijfolie in een pan en bak de knoflook 1 minuut.", ""], ["Doe de paprika en de 400 g tomatenblokjes erbij, met ongeveer 350 ml water. Laat 6 minuten pruttelen en druk de tomaten een beetje fijn met een vork. Breng op smaak met peper.", ""], ["Spoel de 150 g witte bonen af onder de koude kraan en laat ze uitlekken.", ""], ["Leg de 200 g andijvie onderin de ovenschaal. Verdeel de 400 g gnocchi, de paprika-tomatensaus en de witte bonen erover. Schep de 100 g ricotta er in dotjes op en strooi de blaadjes basilicum erover.", ""], ["Zet de schaal 15 tot 20 minuten in de oven, tot de gnocchi gaar zijn en de ricotta bruine randjes krijgt.", ""]], "tip": "In het kookboek staat 10 minuten op 180 °C. Wij doen hem iets langer en heter: dan worden de gnocchi zacht vanbinnen en krijgen ze een goudbruin randje. Pas op met hete gnocchi: ze houden lang warmte vast.", "check": [], "nieuw": "2026-12-21", "vega": true, "vegan": false});
window.RECEPTEN.push({"id": "spam-musubi-juud", "t": "Juud's spam musubi: rijstblokjes met gekarameliseerde Smac en nori", "land": "wereld", "van": "Juud", "p": 4, "eenheid": "", "tijd": "20 min + 30 min rijst weken en koken", "prijs": 1, "intro": "Een Hawaïaanse snack: een blokje sushirijst met furikake, een plak Smac (of Spam) in een zoet-zout sojalaagje en een reepje nori eromheen. Het lijkt veel werk, maar het is vooral leuk knutselen. De slimme truc: het lege blik is je vormpje! Maakt 8 stuks.", "bron": "Delish (recept van Taylor Ann Spencer), door Juud vertaald", "link": "https://www.delish.com", "tags": ["rijst", "sojasaus", "nori"], "ing": ["185|g|sushirijst", "300|ml|water", "¼|tl|zout", "340|g|Unox Smac of Spam (1 blik)", "3|el|lichtbruine basterdsuiker", "3|el|sojasaus (minder zout)", "1|el|zonnebloemolie", "8|tl|furikake (Japans rijstkruid, toko of Aziatische supermarkt)", "3||norivellen (zeewier)", "||vershoudfolie"], "gear": ["fijne zeef", "kleine pan met deksel", "koekenpan", "theedoek", "het lege blik als vormpje"], "steps": [["Laat de 185 g sushirijst 15 minuten weken in een kom met water. Giet af in een fijne zeef en spoel onder de kraan, terwijl je met je hand door de rijst roert, tot het water helder is. Laat goed uitlekken.", ""], ["Doe de rijst met ¼ tl zout en 300 ml water in een kleine pan en breng aan de kook. Zet het vuur laag, deksel erop en laat 15 minuten zachtjes koken tot het water is opgenomen. Haal van het vuur, leg een schone theedoek over de pan, deksel er weer op en laat 10 minuten rusten.", ""], ["Haal de Smac in zijn geheel uit het blik. Spoel het lege blik schoon: dat is straks je vormpje. Snijd de Smac in 8 plakken en dep ze droog met keukenpapier.", ""], ["Meng in een kommetje de 3 el basterdsuiker met de 3 el sojasaus.", ""], ["Verhit 1 el zonnebloemolie in de koekenpan op middelhoog vuur. Bak de plakken ongeveer 2 minuten per kant tot ze bruin zijn. Leg ze op een bord en giet het vet uit de pan.", ""], ["Giet het sausje in de pan en laat 1 à 2 minuten inkoken tot het iets dikker is. Leg de plakken terug en schep de saus erover tot ze helemaal glanzen. Haal de pan van het vuur.", ""], ["Bekleed het lege blik met vershoudfolie. Druk er ± 55 g rijst stevig in, til het blokje er met de folie uit en haal de folie eraf. Herhaal tot je 8 rijstblokjes hebt.", ""], ["Strooi ¾ tot 1 tl furikake op elk rijstblokje en leg er een plak Smac op. Knip de 3 norivellen in repen van ± 6 cm breed. Wikkel een reep om de Smac en de rijst heen en plak de uiteinden vast met een beetje water of saus.", ""]], "tip": "Furikake is een Japans strooisel van sesam en zeewier; geen furikake? Gebruik geroosterd sesamzaad met een snufje zout. Lekker als lunch of snack, ook koud.", "check": [], "nieuw": "2026-12-21"});
window.RECEPTEN.push({"id": "pastasalade-gerookte-kip-juud", "t": "Juud's Italiaanse pastasalade met gerookte kip en tomatenmayonaise", "land": "pasta", "van": "Juud", "p": 4, "tijd": "15 min (+ pasta koken)", "prijs": 2, "intro": "Een frisse lunchsalade met penne, paprika, gerookte kip en een roze tomatenmayonaise. Uit een oud kookboekje dat Juud nog altijd gebruikt. Als hoofdgerecht? Verdubbel de hoeveelheden.", "bron": "Uit een oud Heinz-kookboekje van Juud", "tags": ["pasta", "kip", "paprika", "mayonaise", "sla", "peterselie", "basilicum"], "ing": ["350|g|penne (ongekookt, ± 800 g gekookt)", "2||paprika's (rood en groen)", "8|el|mayonaise", "4|el|tomatenpuree", "4|el|fijngehakte peterselie of basilicum", "||zout en peper", "200|g|gerookte kipfilet", "200|g|gemengde sla"], "gear": ["pan", "kom", "snijplank en mes"], "steps": [["Kook de 350 g penne volgens de verpakking, spoel af onder koud water en laat goed uitlekken.", ""], ["Was de 2 paprika's, halveer ze, haal de zaadlijsten eruit en snijd ze in dunne reepjes.", ""], ["Meng de 8 el mayonaise met de 4 el tomatenpuree en de helft van de 4 el peterselie of basilicum. Breng op smaak met zout en peper.", ""], ["Snijd de 200 g gerookte kipfilet in dunne plakjes.", ""], ["Meng de pasta met de tomatenmayonaise, de paprika, de kip en de helft van de 200 g sla.", ""], ["Verdeel de rest van de sla over 4 borden, schep de pastasalade erop en strooi de rest van de kruiden erover.", ""]], "tip": "Maak de salade niet te lang van tevoren: de saus trekt in de pasta en dan is hij minder smeuïg. Variaties: vervang 1 el mayonaise door 1 el rode pesto, of neem in plaats van kip gepelde Hollandse garnalen met wat geschaafde oude kaas.", "check": [], "nieuw": "2026-12-21"});
window.GOURMETCOMPAT={"g-zalm-sinaasappel-dille": {"sets": ["steen", "plaat", "pannetje"], "noot": "Op een bakplaat: vet de plaat dun in en draai de blokjes voorzichtig. In een pannetje: 4-5 blokjes met een scheutje olie, 6-8 minuten.", "vega": false, "vegan": false, "pittig": 0}, "g-coquilles-citroenboter": {"sets": ["steen", "plaat"], "noot": "Niet in het pannetje: daar garen ze in hun eigen vocht en krijgen ze geen korstje. Op een bakplaat: laat de plaat eerst goed heet worden.", "vega": false, "vegan": false, "pittig": 0}, "g-gamba-knoflook": {"sets": ["pannetje", "steen", "plaat"], "noot": "Op steen of bakplaat: bak de gamba's los 1-2 minuten per kant en schep de knoflookolie er op je bord over.", "vega": false, "vegan": false, "pittig": 1}, "g-kabeljauw-prei-pannetje": {"sets": ["pannetje"], "noot": "Alleen in de pannetjes. Geen pannetjes? Bak de kabeljauwblokjes op steen of plaat en schep er op je bord de warme prei-room over.", "vega": false, "vegan": false, "pittig": 0}, "g-dorade-rozemarijn": {"sets": ["steen", "plaat"], "noot": "Niet in het pannetje: het vel wordt daar niet krokant. Op een bakplaat: een heel klein beetje olie, dan plakt het vel niet.", "vega": false, "vegan": false, "pittig": 0}, "g-biefstuk-cranberryboter": {"sets": ["steen", "plaat"], "noot": "Op een bakplaat: laat de plaat goed heet worden, anders kleurt het vlees niet. Niet in het pannetje: dan wordt het grijs en taai.", "vega": false, "vegan": false, "pittig": 0}, "g-eend-sinaasappel": {"sets": ["steen", "plaat"], "noot": "Op een bakplaat loopt het vet niet weg: dep het tussendoor af met keukenpapier. Niet in het pannetje.", "vega": false, "vegan": false, "pittig": 0}, "g-kip-tijm-citroen": {"sets": ["steen", "plaat"], "noot": "Niet in het pannetje: daar wordt kip niet gelijkmatig gaar. Op een bakplaat: reepjes extra dun snijden en goed doorbakken.", "vega": false, "vegan": false, "pittig": 0}, "g-brie-cranberry-walnoot": {"sets": ["pannetje"], "noot": "Alleen in de pannetjes. Geen pannetjes? Zet de brie met cranberry en walnoot 8-10 minuten in een ovenschaaltje op 180 °C.", "vega": true, "vegan": false, "pittig": 0}, "g-champignon-roomkaas": {"sets": ["pannetje"], "noot": "Alleen in de pannetjes. Alleen steen of plaat? Bak de champignons in plakjes en schep er op je bord een klodder kruidenkaas op.", "vega": true, "vegan": false, "pittig": 0}, "g-appel-speculaas-crumble": {"sets": ["pannetje", "plaat"], "noot": "Op een bakplaat: bak de appelblokjes 4-5 minuten in een klontje boter en strooi de speculaas er op je bord over. Niet op de steen: de suiker verbrandt.", "vega": true, "vegan": false, "pittig": 0}, "g-peer-chocolade": {"sets": ["pannetje", "plaat"], "noot": "Op een bakplaat: bak de perenplakjes 1-2 minuten per kant en leg pas op je bord de chocolade erop. Niet op de steen: chocolade verbrandt.", "vega": true, "vegan": false, "pittig": 0}, "g-saus-limoen-dille": {"sets": [], "noot": "Koude saus: past bij elk gourmetstel.", "vega": true, "vegan": false, "pittig": 0}, "g-saus-cranberry-mosterd": {"sets": [], "noot": "Koude saus: past bij elk gourmetstel.", "vega": true, "vegan": false, "pittig": 0}, "g-saus-groene-kruiden": {"sets": [], "noot": "Koude saus: past bij elk gourmetstel.", "vega": true, "vegan": true, "pittig": 0}};
window.GOURMET={"regels": ["Zet de steen 30 minuten voordat de gasten aan tafel gaan op de hoogste stand. Pas als een druppel water sist en meteen verdampt, is hij klaar.", "Snijd alles klein en dun: blokjes of plakjes van hooguit 1 cm. Dan is het binnen 2-4 minuten gaar.", "Spreek rondes af: ieder legt 2-3 stukjes tegelijk op de steen, niet meer. Een volle steen koelt af en dan wordt alles grauw en taai.", "Laat de pannetjes ondertussen werken. Schuif bij elke ronde een pannetje (kaas, vis of groente) onder de steen: dat is 6-10 minuten gaar, precies de tijd dat je zit te wachten.", "Geef iedereen twee vorkjes in twee kleuren (rauw en gaar) en gebruik aparte borden voor rauw. Kip en gehakt moeten helemaal gaar zijn, zonder roze vanbinnen.", "Zet vlees en vis in kleine schaaltjes op tafel en zet de rest in de koelkast. Na 2 uur buiten de koelkast gaat het weg.", "Reken 200-250 gram vis/vlees per persoon (met pannetjes en brood is dat ruim genoeg). Begin met vis (snel gaar), daarna vlees, en eindig met een zoet pannetje."], "pp": "Per volwassene: 200-250 g vis en vlees samen (bijv. 125 g vis/zeevruchten + 100 g vlees; met veel vis: 175 g vis + 50-75 g vlees). 150-200 g groente (paprika, champignons, courgette, kleine tomaatjes, rode ui). 75-100 g brood (stokbrood of focaccia). 50-75 g kaas voor de pannetjes. 3-4 el saus in totaal (2-3 sausjes). Een frisse salade en eventueel krieltjes (100 g). Fruit voor het toetje: ½ appel of peer. Kinderen: de helft.", "top": ["g-coquilles-citroenboter", "g-zalm-sinaasappel-dille", "g-kabeljauw-prei-pannetje", "g-brie-cranberry-walnoot", "g-appel-speculaas-crumble"]};
GOURMET.groente=["Zet een groenteschaal per persoon klaar, net zo vol als het vlees- en visschaaltje. Wat binnen handbereik ligt, wordt gegeten.", "Snijd groente klein en dun: paprika en courgette in reepjes of blokjes van 1 cm, champignons in plakjes, rode ui in partjes en cherrytomaatjes heel.", "Op de steen grillen het best: paprika, courgette, rode ui, champignons, aubergine (dun) en asperges. Op een bakplaat met een drupje olie lukken ook spitskool, peultjes en paksoi.", "Harde groente zoals pompoen, wortel, zoete aardappel en spruitjes 3-5 minuten voorkoken. Dan zijn ze aan tafel in een paar minuten klaar.", "Gebruik de pannetjes voor groente: spinazie met feta, prei met kaas, tomaat met mozzarella of paddenstoelen in knoflookolie. Die garen terwijl je wacht.", "Leg bij elke ronde eerst 2 stukjes groente op de steen en daarna het vlees. Zo krijgt groente steeds een vaste plek.", "Maak een saladebar met 3 bakjes: een frisse rauwkost, een salade met linzen of couscous en een schaal geroosterde groenten uit de oven.", "Groente gaat ook in de sausjes: tzatziki met komkommer, een salsa van tomaat en paprika of de groene kruidensaus."];GOURMET.sets=["Steen (grillsteen): heet natuursteen dat mooie bruine korstjes geeft. Ideaal voor vlees, vis, halloumi en grillgroenten; zet hem 30 minuten van tevoren aan.", "Bakplaat: de gladde of geribbelde antiaanbakplaat van de meeste gourmetstellen. Alles van de steen kan hier ook, met een klein beetje olie en een goed hete plaat.", "Pannetjes: kleine raclettepannetjes onder de plaat, voor kaas, gratins en toetjes. Heb je maar één soort: zonder pannetjes bak je alles los en schep je kaas of saus op je bord; met alleen pannetjes kies je de pannetjesrecepten en doe je groente en vis met een scheutje olie in het pannetje."];
RECEPTEN.forEach(r=>{const c=GOURMETCOMPAT[r.id];if(c){r.sets=c.sets;r.noot=c.noot;r.vega=c.vega;r.vegan=c.vegan;r.pittig=c.pittig}});
window.RECEPTEN.push({
  id:"vis-potkachel", t:"Wendy's visje uit de potkachel", land:"wereld", van:"Wendy", p:2, tijd:"25 min", prijs:2, nieuw:"2026-12-21",
  intro:"Uit mijn eigen moestuintje in Eindhoven: een stukje witte vis met hele tomaten, knoflook in de schil en verse tijm en rozemarijn, gegaard in een koekenpan in de potkachel. Het hout geeft een heerlijk rooksmaakje. Geen potkachel? Het lukt ook prima in de oven of op het fornuis.",
  tags:["vis","kabeljauw","witvis","tomaat","knoflook","tijm","rozemarijn","buiten","bbq"],
  ing:["2||stukken stevige witte vis, zoals kabeljauw of koolvis (± 150 g per stuk)","4||trostomaten","6||teentjes knoflook, in de schil","4||takjes verse tijm","2||takjes verse rozemarijn","3|el|olijfolie","½||citroen","½|tl|gedroogde dille of Provençaalse kruiden","||zout en versgemalen zwarte peper","4||sneetjes stevig brood of 2 broodjes, om te roosteren"],
  gear:["potkachel, vuurschaal of barbecue met deksel (of gewoon je oven)","kleine koekenpan zonder plastic onderdelen","grillrooster of spatel"],
  steps:[
    ["Stook de potkachel op tot je mooie gloeiende kolen hebt en geen hoge vlammen meer. Dat duurt ongeveer 30 minuten. Zonder potkachel: verwarm de oven voor op 200 °C.",""],
    ["Dep de 2 stukken vis droog met keukenpapier. Bestrooi ze met zout, peper en ½ tl gedroogde dille of Provençaalse kruiden.",""],
    ["Doe 2 el olijfolie in de koekenpan. Leg de 4 hele trostomaten en de 6 ongepelde teentjes knoflook erin. Zet de pan in de potkachel en laat 8–10 minuten garen, tot de tomaten zacht worden en het vel begint te scheuren.",""],
    ["Schuif de tomaten opzij en leg de 2 stukken vis in de pan. Leg de 4 takjes tijm en 2 takjes rozemarijn op en rond de vis. Sprenkel er nog 1 el olijfolie over.",""],
    ["Laat de vis 8–10 minuten garen, tot hij wit is en makkelijk uit elkaar valt. Draai hem niet om: de hitte komt van onder én van boven. In de oven: 12–15 minuten op 200 °C.",""],
    ["Rooster ondertussen de 4 sneetjes brood op het rooster van de potkachel, 1–2 minuten per kant.",""],
    ["Knijp ½ citroen uit over de vis. Druk de zachte knoflook uit de schil en smeer hem op het geroosterde brood. Doop het brood in het olijfolie-tomatensapje in de pan. Eet het meteen, het liefst gewoon in de tuin.",""]
  ],
  tip:"Pas op: de pan en het handvat worden gloeiend heet, gebruik altijd een ovenwant. Neem een pan zonder plastic of rubberen handvat, of eentje die tegen de oven kan. Kruiden uit eigen tuin maken het extra lekker; een takje lavendel erbij geeft een zomerse geur, maar eet het niet op. Lekker met een glas verse muntthee met honing."
});

window.RECEPTEN.push({"id": "broodje-ei-rosbief-tomaatjes", "vega": false, "t": "Heerlijk broodje met spiegeleitjes, Parmezaanse kaas, rosbief en gebakken tomaatjes", "land": "bak", "van": "Wendy", "p": 2, "tijd": "15 min", "prijs": 2, "intro": "Ad hoc bedacht en meteen een favoriet: een krokant gebakken bruin broodje met zachte eitjes, Parmezaanse kaas en rosbief, met een zalig mengsel van gebakken tomaatjes eroverheen.", "tags": ["ei", "rund", "tomaat", "brood", "parmezaan"], "ing": ["2||bruine broodjes", "4||eieren", "300|g|cherrytomaatjes (geel of rood), gehalveerd", "8||plakjes rosbief", "4|el|Parmezaanse kaas, geraspt", "5|el|olijfolie", "||een paar druppels Maggi", "||versgemalen peper en een klein beetje zout"], "gear": ["koekenpan", "vork", "snijplank en mes"], "steps": [["Snijd de 2 bruine broodjes door. Verhit 2 el olijfolie in de koekenpan en bak de snijkanten kort warm en krokant. Leg de broodjes op de borden.", ""], ["Doe nog 2 el olijfolie in de pan, niet te heet. Breek de 4 eieren erin. Trek het eiwit met een vork steeds een beetje door, zodat het snel gaar wordt en de dooiers zacht blijven. Draai er versgemalen peper en een klein beetje zout over.", ""], ["Zet het vuur uit als de eitjes nog niet helemaal klaar zijn. Leg de 300 g gehalveerde tomaatjes waar plek is in de pan, met de snijkant naar beneden.", ""], ["Zet het vuur weer aan en bak de eitjes nog even kort mee. Schep ze op de broodjes en strooi er meteen de 4 el Parmezaanse kaas over.", ""], ["Zet het vuur hoog en doe er zo nodig nog 1 el olijfolie bij. Sprenkel een paar druppels Maggi en wat versgemalen peper over de tomaatjes. Schud de pan regelmatig om.", ""], ["Leg de 8 plakjes rosbief op de eitjes en schep het zalige tomatenmengsel uit de pan eroverheen. Meteen opeten!", ""]], "tip": "Gele cherrytomaatjes zijn extra zoet. Geen Maggi in huis? Een scheutje sojasaus kan ook.", "check": [], "nieuw": "2026-12-29"});
window.RECEPTEN.push({"id": "knoflookbroccoli-cambozola", "t": "Knoflookbroccoli met cambozola en crème fraîche", "land": "wereld", "van": "Wendy", "p": 2, "tijd": "15 min", "prijs": 1, "intro": "Buiten gekookt op de rocketstove, in de gietijzeren pan. Super simpel en super lekker: broccoli met veel knoflook, en van het vuur af een flink stuk cambozola en een lepel crème fraîche erdoor. Wendy begint met de stelen, want die vindt ze het lekkerst.", "tags": ["broccoli", "knoflook", "kaas", "room"], "ing": ["1||broccoli (± 500 g)", "2|el|arachideolie", "3||teentjes knoflook, geplet", "1|el|oestersaus (of teriyaki of ketjap)", "1|el|sojasaus (of een paar druppels Maggi)", "1|tl|maïzena met 2 el water (of bloem, optioneel)", "75|g|cambozola (of 50 g Roquefort, of gorgonzola)", "1|el|crème fraîche", "||een scheutje water", "||versgemalen zwarte peper"], "gear": ["gietijzeren pan, wok of koekenpan met deksel", "snijplank en mes"], "steps": [["Snijd de steel van de broccoli zo ver mogelijk van de roosjes af en snijd hem in plakjes. Snijd de roosjes los.", ""], ["Verhit 2 el arachideolie in de pan. Bak eerst de plakjes steel een paar minuten.", ""], ["Doe de roosjes erbij. Blus af met een scheutje water en laat de broccoli even stomen, met de deksel erop als je die hebt.", ""], ["Doe de 3 geplette teentjes knoflook erbij en bak even mee. Blus zo nodig nog een keer af met wat water, tot de broccoli beetgaar is.", ""], ["Schep de 1 el oestersaus en de 1 el sojasaus erdoor. Wil je een glanzend sausje? Roer de 1 tl maïzena los in 2 el water, giet het erbij en laat het even doorkoken. Doe er geen extra zout bij: de sauzen zijn al zout genoeg.", ""], ["Haal de pan van het vuur. Draai er versgemalen zwarte peper over, verdeel de 75 g cambozola in stukjes erover en schep de 1 el crème fraîche erdoor.", ""]], "tip": "Geen oestersaus? Neem 1 el ketjap en een paar druppels Maggi. Geen maïzena? Laat het sausje gewoon even inkoken. Cambozola is milder dan gorgonzola, maar elke kaas kan. Lekker als bijgerecht of met rijst. Vega? Gebruik ketjap en Maggi in plaats van oestersaus. Wendy maakte hem ook met wat ze in huis had: teriyaki in plaats van oestersaus, Roquefort in plaats van cambozola en bloem in plaats van maïzena. Roquefort is zouter en sterker: neem dan 50 g en maar ½ el sojasaus. Bloem moet 2 minuten doorkoken, anders smaakt het melig.", "check": [], "nieuw": "2026-12-29", "vega": true});
window.RECEPTEN.push({"id": "wentelteefjes-brioche-spek", "vega": false, "t": "Luxe wentelteefjes van brioche met spek, kaas, honing en pijnboompitten", "land": "bak", "van": "Wendy", "p": 2, "tijd": "30 min", "prijs": 2, "intro": "Buiten gebakken op de rocketstove, in de gietijzeren koekenpan: hartige wentelteefjes van brioche met knapperig spek, gesmolten Emmentaler, een beetje honing, geroosterde pijnboompitten en gebakken tomaat. Op de camping doe je het met wat je hebt: geen melk? Dan klop je melkpoeder los met heet water.", "tags": ["ei", "brood", "spek", "kaas", "honing", "noten", "tomaat"], "ing": ["4||dikke sneetjes brioche of wit brood (liefst een dag oud)", "2||eieren", "150|ml|melk (of melkpoeder losgeklopt met heet water)", "||een klein snufje zout", "6||dikke plakken spek", "100|g|Emmentaler, in plakjes", "4|tl|honing", "3|el|pijnboompitten", "2||tomaten, in dikke plakken", "2|el|arachideolie of zonnebloemolie", "||versgemalen zwarte peper"], "gear": ["gietijzeren koekenpan (skillet)", "rocketstove, vuurtje of gewoon je fornuis", "diep bord en vork om te kloppen", "ovenwant of vuurvaste handschoen", "2 plankjes hout om de hete pan op te zetten"], "steps": [["Klop de 2 eieren in een diep bord los met de 150 ml melk en een klein snufje zout. Geen melk? Klop melkpoeder los met heet water, dat werkt ook.", ""], ["Wentel de 4 sneetjes brioche aan beide kanten door het eimengsel en laat ze er even in liggen, zodat ze het opnemen. Brioche wordt snel slap, dus niet te lang.", ""], ["Verhit 1 el olie in de gietijzeren pan. Bak de sneetjes aan één kant lekker bruin. Gaat het te hard? Leg een warmteplaatje tussen het vuur en de pan, of haal wat houtjes weg.", ""], ["Draai de sneetjes om en leg de 100 g Emmentaler erop. Bak tot ook de onderkant bruin is en de sneetjes stevig genoeg zijn om uit de pan te halen. Leg ze op een bord.", ""], ["Bak de 6 plakken spek in dezelfde pan aan twee kanten knapperig. Spek geeft veel vet af: doe er alleen een klein beetje olie bij als het aanbrandt. Leg het spek op de sneetjes.", ""], ["Haal de pan van het vuur en zet hem op de plankjes. Rooster de 3 el pijnboompitten in de hete pan. Blijf erbij, want ze verbranden heel snel! Verdeel ze over het spek en druppel op elk sneetje 1 tl honing.", ""], ["Zet de pan terug op het vuur, doe er zo nodig nog 1 el olie bij en bak de plakken van de 2 tomaten kort aan beide kanten. Leg ze erbovenop, draai er wat zwarte peper over en eet meteen.", ""]], "tip": "Gietijzer: bak een nieuwe pan eerst in met een dun laagje olie op het vuur. Maak hem schoon met heet water en een borstel, zonder zeep, droog hem op het vuur en wrijf hem in met een druppeltje olie. Pak de pan altijd met een ovenwant of vuurvaste handschoen. Thuis kan dit ook gewoon in een koekenpan op het fornuis. Liever zoet? Klop kaneel en suiker door het eimengsel en eet ze met fruit.", "check": [], "nieuw": "2026-12-29"});
window.RECEPTEN.push({"id": "chinese-kastanjechampignons", "t": "Chinese kastanjechampignons met knoflook", "land": "wereld", "van": "Wendy", "p": 2, "tijd": "15 min", "prijs": 1, "intro": "Kastanjechampignons op z'n Chinees: heet en snel gebakken, met veel knoflook, sojasaus en een zoet glanzend sausje van teriyaki. Groente die niet slap en gekookt is, maar knapperig en vol smaak. Lekker met rijst of naast de knoflookbroccoli.", "tags": ["champignons", "knoflook", "soja"], "ing": ["250|g|kastanjechampignons, in vieren", "1|el|olie (arachide of zonnebloem)", "3||teentjes knoflook, fijngehakt", "1|el|sojasaus", "1|el|teriyakisaus (of oestersaus)", "3|el|water", "1|tl|bloem of maïzena met 1 el koud water (optioneel)", "||versgemalen zwarte peper", "||lente-ui of sesamzaadjes (optioneel)"], "steps": [["Veeg de 250 g kastanjechampignons schoon met keukenpapier. Niet wassen, dan worden ze slap. Snijd ze in vieren.", ""], ["Verhit 1 el olie in de pan op hoog vuur. Doe de champignons erin en laat ze 3 minuten liggen zonder te roeren, zodat ze mooi bruin worden. Schep om en bak nog 2 minuten.", ""], ["Doe de 3 teentjes fijngehakte knoflook erbij en bak een halve minuut mee. Niet langer, anders wordt de knoflook bitter.", ""], ["Schenk de 1 el sojasaus, 1 el teriyakisaus en 3 el water erbij en laat 1 minuut pruttelen tot de champignons glanzen.", ""], ["Wil je een dikker sausje? Roer de 1 tl bloem los in 1 el koud water, giet het erbij en laat het 2 minuten doorkoken. Bloem moet iets langer koken dan maïzena. Doe er geen zout bij: de sauzen zijn al zout genoeg.", ""], ["Draai er zwarte peper over en strooi er eventueel lente-ui of sesamzaadjes over. Meteen opeten.", ""]], "tip": "Teriyaki is wat zoeter dan oestersaus. Proef en doe er zo nodig een paar druppels sojasaus bij. Ook lekker met een handje paksoi of reepjes paprika erbij.", "vega": true});
window.RECEPTEN.push({"id": "shoarmawraps-knoflooksaus", "t": "Shoarmawraps met Wendy's knoflooksaus", "land": "wereld", "van": "Wendy", "p": 4, "tijd": "30 min", "prijs": 2, "intro": "Wendy's lievelingswraps: gebakken shoarma met zacht gebakken ui en paprika, en haar zelfgemaakte knoflooksaus van zure mayonaise, Griekse yoghurt, heel veel verse knoflook en limoensap. Volgens Wendy de allerlekkerste.", "tags": ["shoarma", "kip", "wraps", "knoflook"], "ing": ["500|g|kipshoarma (of shoarmavlees naar keuze)", "2||uien, in reepjes", "2||paprika's, in reepjes", "2|el|olie", "8||tortillawraps", "100|g|zure mayonaise", "200|g|Griekse yoghurt", "4||teentjes knoflook, geperst (of meer)", "1||limoen, het sap", "||zwarte peper en een beetje zout", "||sambal (optioneel)", "||sla, tomaat en komkommer (optioneel)"], "steps": [["Maak eerst de knoflooksaus: roer 100 g zure mayonaise, 200 g Griekse yoghurt, 4 geperste teentjes knoflook en het sap van 1 limoen door elkaar. Breng op smaak met zwarte peper en een beetje zout. Laat even staan, dan trekt de knoflook mooi in.", ""], ["Verhit 1 el olie in de pan en bak de reepjes van 2 uien en 2 paprika's zacht en een beetje bruin. Schep ze uit de pan en zet apart.", ""], ["Verhit nog 1 el olie en bak de 500 g shoarma op hoog vuur bruin en gaar.", ""], ["Warm de 8 wraps kort op in een droge pan.", ""], ["Smeer elke wrap in met knoflooksaus en eventueel een klein beetje sambal. Leg er shoarma op en daarna de gebakken ui en paprika.", ""], ["Wil je het fris? Leg er sla, tomaat en stukjes komkommer bij. Oprollen en smullen!", ""]], "tip": "Wendy's geheim: 1/3 zure mayonaise en 2/3 Griekse yoghurt, flink veel verse knoflook, en limoensap is heel belangrijk. Maak je meer of minder saus, houd dan dezelfde verhouding aan. De saus is ook heerlijk bij friet of gegrilde kip.", "vega": false});
