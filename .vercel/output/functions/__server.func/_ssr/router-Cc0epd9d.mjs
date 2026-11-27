import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/curriculum-B__ZtmE9.js
var LEVELS = [{
	id: "basis",
	label: "Basisschool",
	note: "Groep 5 tot en met 8. Korte uitleg, daarna vragen."
}, {
	id: "middelbaar",
	label: "Middelbare school",
	note: "Onderbouw. Iets pittiger, met uitleg na elke vraag."
}];
function lesson(id, level, title, intro, questions, example) {
	return {
		id,
		level,
		title,
		intro,
		questions,
		example
	};
}
function q(id, prompt, answers, explanation, choices, hint) {
	return {
		id,
		prompt,
		answers,
		explanation,
		choices,
		hint
	};
}
var SUBJECTS = [
	{
		id: "rekenen",
		name: "Rekenen",
		summaries: { basis: "Optellen, tafels, breuken en rekenen met geld." },
		lessons: [lesson("optellen", "basis", "Optellen, aftrekken en tafels", "Reken slim: maak van een lastig getal eerst een rond getal. Bij de tafels hoort delen er meteen bij, want delen is de omgekeerde tafel.", [
			q("r1", "47 + 28 =", ["75"], "47 + 30 = 77. 28 is 2 minder dan 30, dus 77 − 2 = 75.", [
				"65",
				"75",
				"85",
				"73"
			]),
			q("r2", "100 − 37 =", ["63"], "100 − 40 = 60, en je hebt 3 te veel afgetrokken. 60 + 3 = 63.", [
				"73",
				"63",
				"67",
				"53"
			]),
			q("r3", "6 × 8 =", ["48"], "De tafel van 8: 6 × 8 = 48. Andersom is 48 ÷ 6 = 8.", [
				"42",
				"46",
				"48",
				"56"
			]),
			q("r4", "Een reep kost € 2,50 en een appel € 0,80. Hoeveel betaal je samen?", [
				"3.30",
				"€3.30",
				"3,30"
			], "2,50 + 0,80 = 3,30. Je betaalt € 3,30.", void 0, "Tel de euro's en de centen apart.")
		], {
			q: "39 + 15",
			a: "39 + 10 = 49, plus 5 = 54"
		}), lesson("breuken", "basis", "Breuken en kommagetallen", "Een breuk is een deel van een geheel. 1/2 is hetzelfde als 0,5. Bij gelijknamige breuken tel je alleen de tellers op.", [
			q("b1", "1/2 + 1/4 =", ["3/4"], "1/2 is hetzelfde als 2/4. 2/4 + 1/4 = 3/4.", [
				"2/6",
				"1/4",
				"3/4",
				"2/4"
			]),
			q("b2", "Welk kommagetal is gelijk aan 1/2?", ["0.5", "0,5"], "Een half is 0,5. Vijf tienden is precies de helft van tien tienden.", [
				"0,2",
				"0,5",
				"1,2",
				"0,05"
			]),
			q("b3", "Hoeveel is 3/4 van 20?", ["15"], "1/4 van 20 is 5. 3/4 is dus 3 × 5 = 15.", [
				"12",
				"15",
				"16",
				"5"
			]),
			q("b4", "Welk getal is groter: 0,7 of 0,65?", ["0.7", "0,7"], "0,7 is 0,70. 70 honderdsten is meer dan 65 honderdsten.", [
				"0,7",
				"0,65",
				"Ze zijn even groot"
			])
		], {
			q: "1/4 van 12",
			a: "12 ÷ 4 = 3"
		})]
	},
	{
		id: "taal",
		name: "Taal",
		summaries: { basis: "Woordsoorten, zinnen en de persoonsvorm." },
		lessons: [lesson("woordsoorten", "basis", "Woordsoorten", "Een werkwoord is een doe-woord. Een bijvoeglijk naamwoord zegt iets over een zelfstandig naamwoord. Lidwoorden zijn de, het en een.", [
			q("t1", "Welk woord is het werkwoord? „De hond rent hard door het park.”", ["rent"], "Rent is wat de hond doet. Hard zegt hoe, dat is een bijwoord.", [
				"hond",
				"rent",
				"hard",
				"park"
			]),
			q("t2", "Wat voor woord is „mooie” in „een mooie bloem”?", ["bijvoeglijk naamwoord"], "Mooie zegt iets over de bloem. Het staat ervoor en past zich aan: mooie bloem, mooi huis.", [
				"werkwoord",
				"lidwoord",
				"bijvoeglijk naamwoord",
				"voorzetsel"
			]),
			q("t3", "Welk lidwoord hoort bij „boek”?", ["het"], "Je zegt het boek, niet de boek. Onthoud: het boek, de tafel.", [
				"de",
				"het",
				"een",
				"geen lidwoord"
			]),
			q("t4", "Welk woord is een zelfstandig naamwoord? „Zij fietst naar school.”", ["school"], "School is een ding. Fietst is het werkwoord, zij is een voornaamwoord.", [
				"zij",
				"fietst",
				"naar",
				"school"
			])
		], {
			q: "De kat slaapt.",
			a: "Slaapt is het werkwoord."
		}), lesson("zinnen", "basis", "Zinnen bouwen", "Het onderwerp is wie of wat de handeling doet. De persoonsvorm is het werkwoord dat met het onderwerp mee verandert: ik fiets, wij fietsen.", [
			q("z1", "Wat is het onderwerp? „Sara leest een boek.”", ["sara"], "Sara doet de handeling. Een boek is wat ze leest, niet wie de zin doet.", [
				"Sara",
				"leest",
				"een",
				"boek"
			]),
			q("z2", "Wat voor zin is „Ga je mee?”", ["vraagzin"], "De zin vraagt iets en eindigt op een vraagteken. De persoonsvorm staat vooraan.", [
				"mededelende zin",
				"vraagzin",
				"bevelzin"
			]),
			q("z3", "Wat is de persoonsvorm? „Wij fietsen naar school.”", ["fietsen"], "Fietsen verandert met het onderwerp: ik fiets, wij fietsen. Naar is een voorzetsel.", [
				"wij",
				"fietsen",
				"naar",
				"school"
			]),
			q("z4", "Maak de zin af met de juiste vorm: „Jij … naar huis.”", ["loopt"], "Bij jij in een gewone zin komt een -t: jij loopt. In een vraag valt die t weg: loop jij?", [
				"loop",
				"loopt",
				"lopen",
				"liep"
			])
		], {
			q: "Loop jij naar huis?",
			a: "In de vraag valt de -t weg: loop jij."
		})]
	},
	{
		id: "spelling",
		name: "Spelling",
		summaries: {
			basis: "Ei of ij, korte en lange klanken, en de -t bij hij.",
			middelbaar: "Werkwoordspelling, tussen-n en lastige vormen."
		},
		lessons: [
			lesson("klanken", "basis", "Ei, ij en lange klanken", "Ei en ij klinken hetzelfde. Je leert ze per woord. Een lange klank in een open lettergreep schrijf je met één letter: bo-men, dus bomen.", [
				q("s1", "Hoe spel je het woord voor bevroren water?", ["ijs"], "IJs schrijf je met ij. Een handig paar: ijs en tijd, allebei met ij.", [
					"eis",
					"ijs",
					"ijsje",
					"eisje"
				]),
				q("s2", "Kies de goede spelling.", ["meisje"], "Meisje hoort bij de ei-woorden, net als klein, geit en trein.", ["meisje", "mijsje"]),
				q("s3", "Waarom schrijf je bomen met één o?", ["open lettergreep"], "Je verdeelt bo-men. De eerste lettergreep eindigt op een klinker en is open. De oo hoor je, maar je schrijft één o.", [
					"open lettergreep",
					"omdat het een meervoud is",
					"omdat boom met oo begint"
				]),
				q("s4", "Welk woord is goed gespeld?", ["blijven"], "Blijven heeft ij, net als kijken en schrijven. Bleiven bestaat niet.", [
					"bleiven",
					"blijven",
					"blijfen"
				])
			], {
				q: "boom → bomen",
				a: "Open lettergreep: één o."
			}),
			lesson("werkwoorden-basis", "basis", "Hij wordt, hij vindt", "In de tegenwoordige tijd komt bij hij, zij en het een -t achter de stam. Eindigt de stam al op een d, dan zie je dt.", [
				q("w1", "Wat is goed? „Hij … leraar.”", ["wordt"], "De stam van worden is word. Bij hij komt er een t bij: hij wordt.", [
					"word",
					"wordt",
					"worden"
				]),
				q("w2", "Wat is goed? „Zij … haar sleutels.”", ["vindt"], "De stam van vinden is vind. Bij zij komt er een t bij: vindt.", [
					"vind",
					"vindt",
					"vint"
				]),
				q("w3", "Wat is het meervoud van hond?", ["honden"], "Hond eindigt op d. In het meervoud hoor je die d weer: honden.", [
					"honde",
					"honden",
					"honten"
				]),
				q("w4", "Welke zin klopt?", ["Ik word tien."], "Bij ik komt geen extra -t. Ik word, maar hij wordt.", [
					"Ik word tien.",
					"Ik wordt tien.",
					"Ik worden tien."
				])
			], {
				q: "stam van worden",
				a: "word + t = hij wordt"
			}),
			lesson("dt", "middelbaar", "De dt-regel echt toepassen", "Pak de hele zin. Zoek het onderwerp en de tijd. Tegenwoordige tijd en onderwerp hij/zij/het: stam + t. Eindigt de stam op d, dan schrijf je dt. Eindigt de stam al op t, dan komt er geen tweede t bij.", [
				q("d1", "Kies de goede vorm. „Het … vandaag.” (gebeuren)", ["gebeurt"], "Stam: gebeur. Onderwerp het, tegenwoordige tijd: gebeur + t = gebeurt.", [
					"gebeurd",
					"gebeurt",
					"gebeuren"
				]),
				q("d2", "„Hij … het voorstel.” (besluiten)", ["besluit"], "De stam is besluit en eindigt al op t. Je plakt er geen tweede t aan: hij besluit.", [
					"besluit",
					"besluitt",
					"besluite"
				]),
				q("d3", "Verleden tijd: „Ik … de zin.” (veranderen)", ["veranderde"], "Zwakke werkwoorden krijgen -te of -de. Na een zachte medeklinker (hier r) komt -de: veranderde.", [
					"veranderde",
					"veranderte",
					"veranderd"
				]),
				q("d4", "Welke zin is goed gespeld?", ["Ze heeft het antwoord gevonden."], "Het voltooid deelwoord van vinden is gevonden, met een d. Niet gevont.", [
					"Ze heeft het antwoord gevonden.",
					"Ze heeft het antwoord gevonten.",
					"Ze heeft het antwoord gevondt."
				])
			], {
				q: "stam + t",
				a: "gebeur + t = het gebeurt"
			}),
			lesson("samen", "middelbaar", "Samenstellingen en apostrof", "In een samenstelling schrijf je woorden aan elkaar. Een tussen-n hoor je vaak niet, maar als het linkerdeel een meervoud op -en kan zijn, schrijf je die n wel: pan + nen + koek.", [
				q("a1", "Hoe schrijf je het woord voor een koek uit de pan?", ["pannenkoek"], "Pan heeft een meervoud pannen. Daarom komt er een tussen-n: pannenkoek.", [
					"pannekoek",
					"pannenkoek",
					"panenkoek"
				]),
				q("a2", "Wat is de juiste vorm?", ["'s ochtends"], "'s is de verkorte vorm van des. Daarom een apostrof: 's ochtends, 's avonds.", [
					"s'ochtends",
					"'s ochtends",
					"sochtends"
				]),
				q("a3", "Kies de goede samenstelling.", ["bureaukleed"], "Samenstellingen schrijf je aan elkaar, zonder streepje, tenzij er een klinkerbotsing is.", [
					"burokleed",
					"bureau-kleed",
					"bureaukleed"
				]),
				q("a4", "Welk woord heeft een apostrof nodig?", ["baby's"], "Baby eindigt op een y. Het meervoud krijgt 's: baby's. Anders lees je babyes.", [
					"babys",
					"baby's",
					"babbies"
				])
			], {
				q: "pan + koek",
				a: "pannenkoek, met tussen-n"
			})
		]
	},
	{
		id: "engels",
		name: "Engels",
		summaries: {
			basis: "Eerste woorden, zinnen en het meervoud.",
			middelbaar: "Tijden, much/many en onregelmatige werkwoorden."
		},
		lessons: [
			lesson("woorden", "basis", "Woorden en korte zinnen", "Engels begint met woorden die je vaak hoort, en met de zin I am. Het meervoud van de meeste woorden maak je met -s.", [
				q("e1", "Wat betekent dog?", ["hond"], "A dog is een hond. A cat is een kat.", [
					"kat",
					"hond",
					"vogel",
					"vis"
				]),
				q("e2", "Hoe zeg je „ik ben”?", ["i am"], "I am, vaak kort I'm. You are, he is, she is.", [
					"I be",
					"I am",
					"I is",
					"I are"
				]),
				q("e3", "Wat is het meervoud van cat?", ["cats"], "Eén cat, meer cats. De -s plak je achter het woord.", [
					"cat",
					"cats",
					"cattes",
					"cat's"
				]),
				q("e4", "Welke zin klopt?", ["She is happy."], "Bij she hoort is, niet am of are. She is happy.", [
					"She am happy.",
					"She is happy.",
					"She are happy."
				])
			], {
				q: "I am twelve.",
				a: "Ik ben twaalf."
			}),
			lesson("klas", "basis", "In de klas", "Een paar woorden die je elke dag kunt gebruiken. Let op: a wordt an voor een klinkerklank, zoals an apple.", [
				q("ek1", "Wat betekent red?", ["rood"], "Red is rood. Blue is blauw, green is groen.", [
					"blauw",
					"rood",
					"geel",
					"groen"
				]),
				q("ek2", "Hoe zeg je „boek”?", ["book"], "A book is een boek. Books is de meervoudsvorm.", [
					"pen",
					"book",
					"desk",
					"bag"
				]),
				q("ek3", "Welke zin vraagt hoe het met je gaat?", ["How are you?"], "How are you? is de gewone vraag. Het antwoord kan zijn: I'm fine.", [
					"How old are you?",
					"How are you?",
					"Where is the book?"
				]),
				q("ek4", "Kies de goede vorm: „… apple.”", ["an"], "Apple begint met een klinkerklank. Daarom an apple, maar a book.", [
					"a",
					"an",
					"the"
				])
			], {
				q: "a book / an apple",
				a: "an vóór een klinkerklank"
			}),
			lesson("tijden", "middelbaar", "Present simple en continuous", "Present simple gebruik je voor gewoontes en feiten. Present continuous gebruik je voor iets dat nú aan de gang is: am/are/is + werkwoord-ing.", [
				q("et1", "Welke zin past bij een gewoonte?", ["She walks to school every day."], "Every day wijst op een gewoonte. Dan gebruik je de present simple, niet de -ing-vorm.", [
					"She walks to school every day.",
					"She is walking to school every day.",
					"She walk to school every day."
				]),
				q("et2", "Kies much of many: „How … apples?”", ["many"], "Apples kun je tellen. Telbare woorden krijgen many. Water en time krijgen much.", [
					"much",
					"many",
					"more"
				]),
				q("et3", "Wat is de verleden tijd van go?", ["went"], "Go is onregelmatig: go, went, gone. She went home yesterday.", [
					"goed",
					"went",
					"gone",
					"goes"
				]),
				q("et4", "Welke woordvolgorde is een juiste vraag?", ["Does he like football?"], "Bij does komt het hele werkwoord terug zonder -s: Does he like, niet Does he likes.", [
					"Likes he football?",
					"Does he like football?",
					"Does he likes football?"
				])
			], {
				q: "now",
				a: "She is reading now. (continuous)"
			}),
			lesson("vormen", "middelbaar", "Werkwoorden en lidwoorden", "Sommige werkwoorden zijn onregelmatig: je leert de drie vormen uit je hoofd. Kies a of an op het geluid dat volgt, niet op de letter alleen.", [
				q("ev1", "Wat is de verleden tijd van see?", ["saw"], "See, saw, seen. I saw that film yesterday.", [
					"seed",
					"saw",
					"seen",
					"sawed"
				]),
				q("ev2", "Wat is het meervoud van child?", ["children"], "Child is onregelmatig. Het meervoud is children, niet childs.", [
					"childs",
					"childes",
					"children"
				]),
				q("ev3", "Kies de goede vorm: „She has … hour.”", ["an"], "Hour begint met een klinkerklank, de h is stom. Daarom an hour, maar a house.", [
					"a",
					"an",
					"the"
				]),
				q("ev4", "Welke zin gebruikt some goed?", ["There is some water left."], "Some gebruik je in bevestigende zinnen. In een ontkenning of vraag past any vaak beter: isn't any water.", [
					"There isn't some water.",
					"There is some water left.",
					"There is any water left."
				])
			], {
				q: "see → ?",
				a: "saw"
			})
		]
	},
	{
		id: "biologie",
		name: "Biologie",
		summaries: {
			basis: "Dieren, planten en hoe je lichaam werkt.",
			middelbaar: "Cellen, fotosynthese, DNA en voedselketens."
		},
		lessons: [
			lesson("dieren", "basis", "Dieren en planten", "Dieren deel je in op hoe hun lichaam in elkaar zit. Planten maken hun eigen voedsel met licht. Dat heet fotosynthese.", [
				q("bio1", "Wat hoort bij een zoogdier?", ["Het geeft melk en heeft meestal haar."], "Zoogdieren hebben haar of vacht en de jongen drinken melk. Een vogel heeft veren, geen melk.", [
					"Het legt altijd eieren in het water.",
					"Het geeft melk en heeft meestal haar.",
					"Het heeft zes poten."
				]),
				q("bio2", "Een kikker is een…", ["amfibie"], "Een kikker begint als dikkopje in het water en leeft later ook op het land. Dat is een amfibie.", [
					"vogel",
					"amfibie",
					"reptiel",
					"vis"
				]),
				q("bio3", "Hoeveel poten heeft een insect?", ["6", "zes"], "Een insect heeft zes poten en drie lichaamsdelen. Een spin heeft acht poten en is geen insect.", [
					"4",
					"6",
					"8",
					"10"
				]),
				q("bio4", "Wat maakt een plant vooral met fotosynthese?", ["voedsel en zuurstof"], "Het blad vangt licht. Met water en lucht maakt de plant voedsel, en er komt zuurstof vrij.", [
					"alleen schaduw",
					"voedsel en zuurstof",
					"alleen grond"
				])
			], {
				q: "spin of insect?",
				a: "Een spin heeft 8 poten, een insect 6."
			}),
			lesson("lichaam", "basis", "Je lichaam", "Organen hebben elk een taak. Het hart pompt bloed, de longen zorgen voor zuurstof, de hersenen sturen je lichaam aan.", [
				q("li1", "Welk orgaan pompt het bloed rond?", ["het hart", "hart"], "Het hart is een spier die samentrekt en het bloed door je aderen stuwt.", [
					"de long",
					"het hart",
					"de maag",
					"de nier"
				]),
				q("li2", "Waar haal je vooral zuurstof vandaan?", ["je longen"], "Je ademt lucht in. In de longen gaat zuurstof vanuit de lucht je bloed in.", [
					"je maag",
					"je longen",
					"je botten"
				]),
				q("li3", "Wat doen je botten en spieren samen?", ["bewegen"], "Botten geven steun. Spieren trekken aan de botten, zodat je kunt bewegen.", [
					"alleen nadenken",
					"bewegen",
					"alleen verteren"
				]),
				q("li4", "Welke vijf zintuigen horen bij zien, horen, ruiken, proeven en voelen?", ["ogen, oren, neus, tong en huid"], "Ogen zien, oren horen, de neus ruikt, de tong proeft en de huid voelt.", [
					"ogen, oren, neus, tong en huid",
					"hart, long, maag, lever en nier",
					"alleen ogen en oren"
				])
			], {
				q: "inademen",
				a: "Lucht gaat naar je longen."
			}),
			lesson("cel", "middelbaar", "De cel", "Alle levende wezens zijn opgebouwd uit cellen. De celkern bevat DNA. Mitochondriën maken bruikbare energie vrij uit voedsel.", [
				q("c1", "Waar zit het DNA van een dierlijke cel vooral?", ["in de celkern"], "De kern bewaart het DNA. Dat is de handleiding voor de cel.", [
					"in de celwand",
					"in de celkern",
					"alleen in het bloed"
				]),
				q("c2", "Wat is de taak van mitochondriën?", ["energie vrijmaken"], "Mitochondriën zetten voedingsstoffen om in energie die de cel kan gebruiken.", [
					"fotosynthese",
					"energie vrijmaken",
					"het DNA kopiëren als enige taak"
				]),
				q("c3", "Welke base hoort bij adenine (A) in DNA?", ["T", "thymine"], "A vormt een paar met T. C vormt een paar met G.", [
					"A",
					"T",
					"C",
					"G"
				]),
				q("c4", "Een plantencel heeft iets wat een dierlijke cel niet heeft. Wat?", ["een celwand en bladgroenkorrels"], "Plantencellen hebben een stevige celwand. In bladgroenkorrels vindt fotosynthese plaats.", [
					"een celkern",
					"een celwand en bladgroenkorrels",
					"helemaal geen membraan"
				])
			], {
				q: "A — ?",
				a: "Adenine paart met thymine (T)."
			}),
			lesson("eco", "middelbaar", "Fotosynthese en voedselketens", "Planten zijn producenten: ze maken glucose van koolstofdioxide en water, met licht. Dieren zijn consumenten. Afbrekers ruimen resten op.", [
				q("f1", "Wat komt er vrij bij fotosynthese, naast glucose?", ["zuurstof"], "Koolstofdioxide + water + licht → glucose + zuurstof. Zuurstof is het gas dat vrijkomt.", [
					"stikstof",
					"zuurstof",
					"methaan"
				]),
				q("f2", "Een plant in een voedselketen is een…", ["producent"], "Producenten maken zelf organische stof. Consumenten eten anderen op.", [
					"producent",
					"consument",
					"afbreker"
				]),
				q("f3", "Wat doet een afbreker, zoals een schimmel?", ["dode resten afbreken"], "Afbrekers zetten dode planten en dieren om in stoffen die weer in de bodem komen.", [
					"alleen jagen",
					"dode resten afbreken",
					"fotosynthese doen"
				]),
				q("f4", "Waarom is een voedselpiramide onderaan het breedst?", ["er is meer plantaardige massa nodig"], "Bij elke stap gaat energie verloren. Er moeten dus veel meer producenten zijn dan top-roofdieren.", [
					"roofdieren zijn het kleinst",
					"er is meer plantaardige massa nodig",
					"planten eten dieren"
				])
			], {
				q: "licht + CO₂ + water",
				a: "glucose + zuurstof"
			})
		]
	},
	{
		id: "aardrijkskunde",
		name: "Aardrijkskunde",
		summaries: {
			basis: "Nederland, rivieren, kompas en de werelddelen.",
			middelbaar: "Klimaat, platen, breedtegraden en NAP."
		},
		lessons: [
			lesson("nl", "basis", "Nederland", "Amsterdam is de hoofdstad. De regering zit in Den Haag. Drie grote rivieren zijn de Rijn, de Maas en de Schelde.", [
				q("g1", "Wat is de hoofdstad van Nederland?", ["amsterdam"], "Amsterdam is de hoofdstad. Den Haag is de regeringsstad, niet de hoofdstad.", [
					"Rotterdam",
					"Amsterdam",
					"Den Haag",
					"Utrecht"
				]),
				q("g2", "In welke stad zetelt de Nederlandse regering?", ["den haag"], "De ministeries en het parlement zitten in Den Haag.", [
					"Amsterdam",
					"Den Haag",
					"Rotterdam"
				]),
				q("g3", "Hoeveel provincies heeft Nederland?", ["12", "twaalf"], "Nederland heeft twaalf provincies. Flevoland is de jongste, sinds 1986.", [
					"10",
					"11",
					"12",
					"13"
				]),
				q("g4", "Welke rivier hoort bij Nederland?", ["de rijn"], "De Rijn komt Duitsland binnen en vertakt zich. De Maas en de Schelde zijn de andere grote rivieren.", [
					"de Nijl",
					"de Rijn",
					"de Amazone"
				])
			], {
				q: "hoofdstad of regering?",
				a: "Amsterdam / Den Haag"
			}),
			lesson("wereld", "basis", "De wereld en het kompas", "Op een kompas wijst de naald naar het noorden. De zeven werelddelen zijn Europa, Azië, Afrika, Noord-Amerika, Zuid-Amerika, Oceanië en Antarctica.", [
				q("wld1", "Waar wijst de kompasnaald naartoe?", ["het noorden"], "De naald wijst naar het magnetische noorden. Daarvandaan vind je oost, zuid en west.", [
					"het zuiden",
					"het noorden",
					"het oosten"
				]),
				q("wld2", "Welk werelddeel ligt rond de Zuidpool?", ["antarctica"], "Antarctica is het werelddeel rond de Zuidpool, grotendeels bedekt met ijs.", [
					"Europa",
					"Oceanië",
					"Antarctica"
				]),
				q("wld3", "Nederland ligt in welk werelddeel?", ["europa"], "Nederland ligt in West-Europa.", [
					"Azië",
					"Europa",
					"Afrika"
				]),
				q("wld4", "Als je naar het noorden kijkt, waar is oost dan?", ["rechts"], "Noord voor je, oost rechts, zuid achter je, west links. Dat is de wijzers van de klok in grote stappen.", [
					"links",
					"rechts",
					"achter je"
				])
			], {
				q: "N O Z W",
				a: "noord, oost, zuid, west"
			}),
			lesson("klimaat", "middelbaar", "Weer, klimaat en platen", "Weer is wat je vandaag buiten merkt. Klimaat is het gemiddelde weer over veel jaren. De aardkorst bestaat uit platen die langzaam bewegen.", [
				q("k1", "Wat is het verschil tussen weer en klimaat?", ["klimaat is het gemiddelde over jaren"], "Een bui is weer. Dat het in Nederland gemiddeld milde winters heeft, is klimaat.", [
					"het is hetzelfde woord",
					"klimaat is het gemiddelde over jaren",
					"weer gaat alleen over de zee"
				]),
				q("k2", "Waar komen veel aardbevingen en vulkanen voor?", ["aan de randen van platen"], "Waar platen botsen, uit elkaar gaan of langs elkaar schuiven, staat de korst onder spanning.", [
					"alleen midden in een plaat",
					"aan de randen van platen",
					"alleen op de evenaar"
				]),
				q("k3", "Hoeveel graden breedte heeft de evenaar?", ["0", "0°"], "De evenaar is 0° breedte. De polen liggen op 90° noorder- en zuiderbreedte.", [
					"0°",
					"45°",
					"90°",
					"180°"
				]),
				q("k4", "Waarom warmt de aarde extra op door meer CO₂?", ["CO₂ houdt warmte vast"], "Broeikasgassen laten zonlicht binnen en houden een deel van de warmte tegen die de aarde uitzendt.", [
					"CO₂ maakt de zon heter",
					"CO₂ houdt warmte vast",
					"CO₂ koelt de oceaan"
				])
			], {
				q: "evenaar",
				a: "0° breedte"
			}),
			lesson("nap", "middelbaar", "Nederland en het water", "NAP is het Normaal Amsterdams Peil, ons nulpunt voor hoogtes. Een groot deel van Nederland ligt rond of onder NAP. Dijken, duinen en gemalen houden het land droog.", [
				q("n1", "Wat betekent NAP?", ["normaal amsterdams peil"], "NAP is de hoogtereferentie van Nederland. 0 meter NAP is dat peil, niet „de zeespiegel van vandaag”.", [
					"Nederlands Algemeen Peil",
					"Normaal Amsterdams Peil",
					"Noordzee Absoluut Punt"
				]),
				q("n2", "Waarom zijn dijken in laag Nederland nodig?", ["om het land tegen het water te beschermen"], "Rivieren en de zee staan soms hoger dan het land erachter. De dijk houdt dat water tegen.", [
					"alleen voor de scheepvaart",
					"om het land tegen het water te beschermen",
					"om bergen te maken"
				]),
				q("n3", "Een polder is vooral…", ["een gebied waar het waterpeil wordt geregeld"], "In een polder bepalen gemalen en sloten hoe hoog het water staat. Vaak ligt de polder laag.", [
					"een hoge bergweide",
					"een gebied waar het waterpeil wordt geregeld",
					"een stuk zee zonder kust"
				]),
				q("n4", "Welke windrichting hoort bij de overheersende zeewind aan de Nederlandse kust?", ["zuidwesten"], "De wind komt in Nederland het vaakst uit het zuidwesten, vanaf de Noordzee. Dat maakt het klimaat zacht en nat.", [
					"noordoosten",
					"zuidwesten",
					"zuidoosten"
				])
			], {
				q: "0 m NAP",
				a: "het Nederlandse hoogtenulpunt"
			})
		]
	},
	{
		id: "geschiedenis",
		name: "Geschiedenis",
		summaries: {
			basis: "Van hunebedden tot de Tweede Wereldoorlog.",
			middelbaar: "Revoluties, wereldoorlogen en de Koude Oorlog."
		},
		lessons: [
			lesson("vroeger", "basis", "Lang geleden in Nederland", "Hunebedden in Drenthe zijn graven uit de steentijd. Willem van Oranje was leider van de Opstand tegen Spanje. De VOC voer in de zeventiende eeuw naar Azië.", [
				q("h1", "Waar staan de hunebedden vooral?", ["drenthe"], "De hunebedden staan in Drenthe. Mensen in de nieuwe steentijd bouwden ze van grote stenen.", [
					"Zeeland",
					"Drenthe",
					"Limburg"
				]),
				q("h2", "Waar is Willem van Oranje om bekend?", ["de opstand tegen spanje"], "Hij leidde de Opstand tegen de Spaanse koning. Daarom heet hij de Vader des Vaderlands.", [
					"de uitvinding van de boekdrukkunst",
					"de Opstand tegen Spanje",
					"de bouw van de hunebedden"
				]),
				q("h3", "Wat was de VOC?", ["een handelscompagnie naar azië"], "De Verenigde Oost-Indische Compagnie handelde vanaf 1602 vooral in Azië. Het was een bedrijf met veel macht.", [
					"een Romeins leger",
					"een handelscompagnie naar Azië",
					"een schoolwet"
				]),
				q("h4", "In welk jaar viel Duitsland Nederland binnen, aan het begin van de bezetting?", ["1940"], "Op 10 mei 1940 viel Duitsland Nederland binnen. De bezetting duurde tot 1945.", [
					"1914",
					"1939",
					"1940",
					"1945"
				])
			], {
				q: "10 mei 1940",
				a: "Duitsland valt Nederland binnen."
			}),
			lesson("mensen", "basis", "Mensen om te onthouden", "Geschiedenis gaat over mensen. Een ridder hoort bij de middeleeuwen. Michiel de Ruyter was een zeeheld. Anne Frank schreef een dagboek in de oorlog.", [
				q("hm1", "Wanneer leefden ridders vooral?", ["in de middeleeuwen"], "Ridders, kastelen en ridderschap horen bij de middeleeuwen, lang vóór de industriële revolutie.", [
					"in de steentijd",
					"in de middeleeuwen",
					"na 1945"
				]),
				q("hm2", "Waar is Michiel de Ruyter om bekend?", ["zeeheld"], "De Ruyter was admiraal van de Nederlandse vloot in de zeventiende eeuw.", [
					"schilder",
					"zeeheld",
					"bouwer van hunebedden"
				]),
				q("hm3", "Wat schreef Anne Frank tijdens de oorlog?", ["een dagboek"], "Anne Frank hield een dagboek bij terwijl ze in Amsterdam onderdook. Het is een belangrijk oorlogsverhaal.", [
					"een dagboek",
					"een wetboek",
					"een atlas"
				]),
				q("hm4", "In welke eeuw schilderde Rembrandt?", ["de zeventiende eeuw"], "Rembrandt werkte in de zeventiende eeuw, de tijd van de Republiek en de VOC.", [
					"de middeleeuwen",
					"de zeventiende eeuw",
					"de twintigste eeuw"
				])
			], {
				q: "Anne Frank",
				a: "dagboek uit de oorlog"
			}),
			lesson("revolutie", "middelbaar", "Revoluties en oorlogen", "In 1789 begon de Franse Revolutie, met de leuze vrijheid, gelijkheid en broederschap. De industriële revolutie bracht stoommachines en fabrieken. De Eerste Wereldoorlog duurde van 1914 tot 1918.", [
				q("rv1", "In welk jaar begon de Franse Revolutie?", ["1789"], "In 1789 kwam het volk in Parijs in opstand. De leuze werd vrijheid, gelijkheid en broederschap.", [
					"1648",
					"1789",
					"1815",
					"1917"
				]),
				q("rv2", "Wat hoort bij de industriële revolutie?", ["stoommachines en fabrieken"], "Werk verschoof van huisnijverheid naar fabrieken. Stoom leverde de kracht.", [
					"alleen de jacht op mammoeten",
					"stoommachines en fabrieken",
					"de bouw van hunebedden"
				]),
				q("rv3", "Wanneer was de Eerste Wereldoorlog?", ["1914-1918"], "De oorlog begon in 1914 en eindigde in 1918. Nederland bleef neutraal.", [
					"1914-1918",
					"1939-1945",
					"1945-1989"
				]),
				q("rv4", "In welk jaar eindigde de Tweede Wereldoorlog in Europa?", ["1945"], "In mei 1945 gaf Duitsland zich over. Nederland werd in dat voorjaar bevrijd.", [
					"1940",
					"1944",
					"1945",
					"1950"
				])
			], {
				q: "1914–1918",
				a: "Eerste Wereldoorlog"
			}),
			lesson("koud", "middelbaar", "Na 1945", "Na de Tweede Wereldoorlog stonden de Verenigde Staten en de Sovjet-Unie tegenover elkaar. Dat heet de Koude Oorlog: een strijd zonder rechtstreekse oorlog tussen die twee.", [
				q("ko1", "Welke twee grootmachten stonden tegenover elkaar in de Koude Oorlog?", ["de vs en de sovjet-unie"], "Het was een conflict tussen het kapitalistische westen, geleid door de VS, en het communistische oosten, geleid door de Sovjet-Unie.", [
					"Frankrijk en Spanje",
					"de VS en de Sovjet-Unie",
					"Nederland en België"
				]),
				q("ko2", "Waarom heet die periode „koud”?", ["ze vochten niet rechtstreeks tegen elkaar"], "Er was dreiging, wapenwedloop en oorlog via bondgenoten, maar geen open oorlog VS tegen Sovjet-Unie.", [
					"het was een ijstijd",
					"ze vochten niet rechtstreeks tegen elkaar",
					"de oorlog duurde maar één winter"
				]),
				q("ko3", "Wat was de Berlijnse Muur een teken van?", ["de deling van europa"], "De muur (1961-1989) sneed Oost-Berlijn af van West-Berlijn en stond symbool voor de deling van Europa.", [
					"de eenheid van Europa",
					"de deling van Europa",
					"de industriële revolutie"
				]),
				q("ko4", "Welk jaar hoort bij de val van de Berlijnse Muur?", ["1989"], "In november 1989 ging de Muur open. Kort daarna viel de Sovjet-Unie uit elkaar (1991).", [
					"1945",
					"1961",
					"1989",
					"2001"
				])
			], {
				q: "9 november 1989",
				a: "De Berlijnse Muur gaat open."
			})
		]
	},
	{
		id: "wiskunde",
		name: "Wiskunde",
		summaries: { middelbaar: "Vergelijkingen, procenten, negatieve getallen en Pythagoras." },
		lessons: [lesson("vergelijkingen", "middelbaar", "Vergelijkingen en negatieve getallen", "Bij een vergelijking doe je links en rechts hetzelfde, tot de onbekende alleen staat. Negatieve getallen liggen links van nul op de getallenlijn.", [
			q("wi1", "Los op: 2x + 4 = 12", [
				"4",
				"x=4",
				"x = 4"
			], "Trek eerst 4 af: 2x = 8. Deel door 2: x = 4.", void 0, "Haal eerst de + 4 weg."),
			q("wi2", "−3 + 7 =", ["4"], "Je start op −3 en gaat 7 naar rechts. Je passeert 0 en komt uit op 4.", [
				"−10",
				"4",
				"10",
				"−4"
			]),
			q("wi3", "Hoeveel is 15% van 80?", ["12"], "10% van 80 is 8. 5% is de helft daarvan, dus 4. 8 + 4 = 12.", [
				"8",
				"12",
				"15",
				"20"
			]),
			q("wi4", "2/3 × 3/4 =", ["1/2"], "Tellers keer tellers: 2 × 3 = 6. Noemers: 3 × 4 = 12. 6/12 kun je vereenvoudigen tot 1/2.", [
				"5/7",
				"2/12",
				"6/7",
				"1/2"
			])
		], {
			q: "2x + 4 = 12",
			a: "x = 4"
		}), lesson("pythagoras", "middelbaar", "Pythagoras en oppervlakte", "In een rechthoekige driehoek geldt a² + b² = c². De c is de schuine zijde, de hypotenusa. De oppervlakte van een rechthoek is lengte × breedte.", [
			q("py1", "Een rechthoekige driehoek heeft rechthoekszijden 3 en 4. Hoe lang is de schuine zijde?", ["5"], "3² + 4² = 9 + 16 = 25. De wortel van 25 is 5.", [
				"6",
				"7",
				"5",
				"12"
			]),
			q("py2", "Wat is de oppervlakte van een rechthoek van 8 bij 5?", ["40"], "Oppervlakte = lengte × breedte = 8 × 5 = 40.", [
				"13",
				"26",
				"40",
				"80"
			]),
			q("py3", "Welke zijde is de hypotenusa?", ["de zijde tegenover de rechte hoek"], "De hypotenusa ligt tegenover de hoek van 90° en is de langste zijde.", [
				"de kortste rechthoekszijde",
				"de zijde tegenover de rechte hoek",
				"elke zijde"
			]),
			q("py4", "Een driehoek heeft basis 10 en hoogte 4. Wat is de oppervlakte?", ["20"], "Oppervlakte driehoek = basis × hoogte ÷ 2. 10 × 4 = 40, gedeeld door 2 is 20.", [
				"40",
				"14",
				"20",
				"28"
			])
		], {
			q: "3² + 4²",
			a: "25, dus de zijde is 5"
		})]
	},
	{
		id: "nederlands",
		name: "Nederlands",
		summaries: { middelbaar: "Zinsdelen, als of dan, en hun of hen." },
		lessons: [lesson("zinsdelen", "middelbaar", "Zinsdelen", "Het onderwerp doet de handeling. De persoonsvorm is het werkwoord dat vervoegt. Het lijdend voorwerp is datgene wat de handeling ondergaat. Vraag: wie of wat + persoonsvorm + onderwerp?", [
			q("nd1", "Wat is het lijdend voorwerp? „Sara leest een boek.”", ["een boek"], "Wie of wat leest Sara? Een boek. Sara is het onderwerp, leest de persoonsvorm.", [
				"Sara",
				"leest",
				"een boek"
			]),
			q("nd2", "Welk woord is de persoonsvorm? „Morgen gaan wij eerder naar huis.”", ["gaan"], "Gaan verandert met het onderwerp: ik ga, wij gaan. Morgen is een bijwoordelijke bepaling van tijd.", [
				"morgen",
				"gaan",
				"eerder",
				"huis"
			]),
			q("nd3", "Kies de schoolregel: „Zij is groter … haar broer.”", ["dan"], "Bij een vergrotende trap gebruik je dan, niet als. Groter dan, beter dan, meer dan.", [
				"als",
				"dan",
				"of"
			]),
			q("nd4", "Welke zin gebruikt hun als bezittelijk voornaamwoord?", ["Hun fiets staat buiten."], "Hun fiets = de fiets van hen. Na een voorzetsel gebruik je op school hen: met hen.", [
				"Hun fiets staat buiten.",
				"Ik ga met hun mee.",
				"Ik zie hun op het plein."
			])
		], {
			q: "wie of wat leest Sara?",
			a: "een boek = lijdend voorwerp"
		}), lesson("tekst", "middelbaar", "Tekstbegrip", "Lees eerst de vraag, dan de tekst. Het antwoord moet in de tekst staan, niet alleen in wat jij erbij denkt.", [
			q("tx1", "Tekst: „De bij haalt nectar uit bloemen en maakt daar honing van. Zonder bijen krijgen veel planten geen vruchten.” Waarom zijn bijen belangrijk voor planten?", ["veel planten krijgen anders geen vruchten"], "De laatste zin zegt het direct: zonder bijen krijgen veel planten geen vruchten.", [
				"bijen eten alle nectar op",
				"veel planten krijgen anders geen vruchten",
				"honing is zoet"
			]),
			q("tx2", "In die tekst: wat maakt de bij van nectar?", ["honing"], "De eerste zin: de bij maakt van nectar honing.", [
				"vruchten",
				"honing",
				"bloemen"
			]),
			q("tx3", "„Hoewel het regende, ging de wedstrijd door.” Wat betekent hoewel hier?", ["een tegenstelling"], "Hoewel kondigt een tegenstelling aan: je verwacht afgelasting, maar de wedstrijd ging door.", [
				"een oorzaak",
				"een tegenstelling",
				"een opsomming"
			]),
			q("tx4", "Welke kop past het best bij een alinea over hoe dijken worden gecontroleerd?", ["Inspectie van de dijken"], "Een kop dekt de inhoud. Een kop over tulpen of voetbal hoort niet bij een alinea over dijkcontrole.", [
				"Het lekkerste ijs",
				"Inspectie van de dijken",
				"De uitslag van de finale"
			])
		], {
			q: "Hoewel…",
			a: "signaalwoord voor een tegenstelling"
		})]
	},
	{
		id: "scheikunde",
		name: "Scheikunde",
		summaries: { middelbaar: "Atomen, moleculen, het periodiek systeem en reacties." },
		lessons: [lesson("atomen", "middelbaar", "Atomen en moleculen", "Een atoom heeft een kern met protonen en neutronen. Elektronen bewegen eromheen. Een molecuul is twee of meer atomen die aan elkaar vastzitten.", [
			q("sk1", "Welk deeltje in het atoom is positief geladen?", ["het proton", "proton"], "Protonen zijn positief, elektronen negatief. Neutronen hebben geen lading.", [
				"het elektron",
				"het proton",
				"het neutron"
			]),
			q("sk2", "Waar staat H₂O voor?", ["water"], "Een watermolecuul heeft twee waterstofatomen (H) en één zuurstofatoom (O).", [
				"zuurstofgas",
				"water",
				"koolstofdioxide"
			]),
			q("sk3", "Wat is het atoomnummer van zuurstof?", ["8"], "Het atoomnummer is het aantal protonen. Zuurstof heeft er 8.", [
				"2",
				"6",
				"8",
				"16"
			]),
			q("sk4", "Wat is het verschil tussen een mengsel en een verbinding?", ["in een verbinding zitten atomen chemisch aan elkaar"], "In zout water zitten stoffen door elkaar: een mengsel. In H₂O zitten atomen vast aan elkaar: een verbinding.", [
				"een mengsel is altijd een gas",
				"in een verbinding zitten atomen chemisch aan elkaar",
				"er is geen verschil"
			])
		], {
			q: "H₂O",
			a: "2 waterstof + 1 zuurstof = water"
		}), lesson("reacties", "middelbaar", "Reacties", "Bij een chemische reactie worden stoffen omgezet in andere stoffen. Een zuur en een base kunnen elkaar neutraliseren tot een zout en water.", [
			q("re1", "Wat ontstaat bij een neutralisatie van een zuur met een base?", ["zout en water"], "Zuur + base → zout + water. De zure en basische eigenschappen heffen elkaar grotendeels op.", [
				"alleen zuurstof",
				"zout en water",
				"een nieuw zuur"
			]),
			q("re2", "Welk gas zit in de formule CO₂?", ["koolstofdioxide"], "Eén koolstofatoom en twee zuurstofatomen: koolstofdioxide.", [
				"koolstofmonoxide",
				"koolstofdioxide",
				"waterstof"
			]),
			q("re3", "Waarom is roesten een chemische reactie?", ["ijzer wordt een nieuwe stof"], "IJzer reageert met zuurstof en water tot roest, een andere stof. Het is niet alleen kleiner gemaakt.", [
				"het ijzer wordt alleen nat",
				"ijzer wordt een nieuwe stof",
				"het gewicht verdwijnt"
			]),
			q("re4", "Welke deeltjes bepalen vooral het soort atoom?", ["de protonen"], "Het aantal protonen is het atoomnummer en bepaalt welk element het is. Elektronen kunnen erbij of eraf.", [
				"alleen de elektronen",
				"de protonen",
				"alleen de neutronen"
			])
		], {
			q: "zuur + base",
			a: "zout + water"
		})]
	},
	{
		id: "natuurkunde",
		name: "Natuurkunde",
		summaries: { middelbaar: "Snelheid, kracht, dichtheid en energie." },
		lessons: [lesson("beweging", "middelbaar", "Snelheid en kracht", "Snelheid is afstand gedeeld door tijd. Kracht, massa en versnelling horen bij elkaar: F = m × a. De eenheid van kracht is de newton.", [
			q("na1", "Iemand fietst 100 meter in 20 seconden. Wat is de gemiddelde snelheid?", [
				"5",
				"5 m/s",
				"5m/s"
			], "Snelheid = afstand ÷ tijd = 100 ÷ 20 = 5 meter per seconde.", void 0, "Deel de afstand door de tijd."),
			q("na2", "Een karretje van 2 kg versnelt met 3 m/s². Hoe groot is de nettokracht?", [
				"6",
				"6 n",
				"6N"
			], "F = m × a = 2 × 3 = 6 newton.", [
				"1,5 N",
				"5 N",
				"6 N",
				"8 N"
			]),
			q("na3", "Welke eenheid hoort bij kracht?", ["newton"], "Kracht meet je in newton (N). Meter is afstand, seconde is tijd, kilogram is massa.", [
				"meter",
				"newton",
				"seconde",
				"kilogram"
			]),
			q("na4", "Wat zegt de traagheidswet ongeveer?", ["zonder nettokracht blijft de beweging hetzelfde"], "Een voorwerp blijft stilstaan of gaat rechtdoor met dezelfde snelheid, tot een nettokracht dat verandert.", [
				"elk voorwerp stopt vanzelf meteen",
				"zonder nettokracht blijft de beweging hetzelfde",
				"kracht is hetzelfde als snelheid"
			])
		], {
			q: "F = m × a",
			a: "2 kg × 3 m/s² = 6 N"
		}), lesson("stoffen", "middelbaar", "Dichtheid en energie", "Dichtheid is massa gedeeld door volume. Water heeft een dichtheid van ongeveer 1 g/cm³. Iets met een kleinere dichtheid drijft. Energie meet je in joule.", [
			q("di1", "Een blokje van 20 g heeft een volume van 10 cm³. Wat is de dichtheid?", [
				"2",
				"2 g/cm3",
				"2 g/cm³"
			], "Dichtheid = massa ÷ volume = 20 ÷ 10 = 2 g/cm³.", [
				"0,5 g/cm³",
				"2 g/cm³",
				"10 g/cm³",
				"30 g/cm³"
			]),
			q("di2", "Een voorwerp drijft in water. Wat kun je zeggen over de dichtheid?", ["kleiner dan die van water"], "Drijven betekent dat de dichtheid lager is dan die van het water eromheen.", [
				"altijd precies 10 g/cm³",
				"kleiner dan die van water",
				"groter dan die van water"
			]),
			q("di3", "Welke eenheid hoort bij energie?", ["joule"], "Energie en arbeid meet je in joule (J). Newton is kracht.", [
				"newton",
				"joule",
				"meter"
			]),
			q("di4", "Een lamp van 10 watt staat 2 seconden aan. Hoeveel energie gebruikt ze, in joule?", ["20", "20 j"], "Energie = vermogen × tijd. 10 W × 2 s = 20 J. Een watt is een joule per seconde.", [
				"5 J",
				"12 J",
				"20 J",
				"200 J"
			])
		], {
			q: "massa ÷ volume",
			a: "dichtheid"
		})]
	}
];
function readNiveau(search) {
	if (search.niveau === "middelbaar" || search.niveau === "basis") return search.niveau;
}
var LEVEL_ORDER = {
	basis: [
		"rekenen",
		"taal",
		"spelling",
		"engels",
		"biologie",
		"aardrijkskunde",
		"geschiedenis"
	],
	middelbaar: [
		"wiskunde",
		"nederlands",
		"spelling",
		"engels",
		"biologie",
		"scheikunde",
		"natuurkunde",
		"aardrijkskunde",
		"geschiedenis"
	]
};
function subjectsFor(level) {
	const rank = new Map(LEVEL_ORDER[level].map((id, index) => [id, index]));
	return SUBJECTS.filter((subject) => subject.lessons.some((item) => item.level === level)).sort((left, right) => (rank.get(left.id) ?? 99) - (rank.get(right.id) ?? 99));
}
function getSubject(id) {
	return SUBJECTS.find((subject) => subject.id === id) ?? null;
}
function lessonsFor(subject, level) {
	return subject.lessons.filter((item) => item.level === level);
}
function getLesson(subject, level, lessonId) {
	return subject.lessons.find((item) => item.level === level && item.id === lessonId) ?? null;
}
function hashSeed(value) {
	let hash = 2166136261;
	for (let index = 0; index < value.length; index += 1) {
		hash ^= value.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
}
function seededOrder(items, seed) {
	const copy = [...items];
	let state = hashSeed(seed) || 1;
	const random = () => {
		state = Math.imul(state, 1664525) + 1013904223 >>> 0;
		return state / 4294967296;
	};
	for (let index = copy.length - 1; index > 0; index -= 1) {
		const swap = Math.floor(random() * (index + 1));
		const current = copy[index];
		copy[index] = copy[swap];
		copy[swap] = current;
	}
	return copy;
}
function proefQuestions(subject, level) {
	return seededOrder(lessonsFor(subject, level).flatMap((item) => item.questions), `${level}:${subject.id}:proef`);
}
function mixPool(level) {
	return subjectsFor(level).flatMap((subject) => lessonsFor(subject, level).flatMap((item) => item.questions.map((question) => ({
		...question,
		id: `${subject.id}-${question.id}`,
		tag: subject.name
	}))));
}
function drawMix(level, count = 8) {
	return seededOrder(mixPool(level), `${level}:${Date.now()}`).slice(0, count);
}
function normalizeAnswer(raw) {
	return raw.trim().toLowerCase().replace(/€/g, "").replace(/\s+/g, "").replace(/,/g, ".").replace(/²/g, "2").replace(/³/g, "3").replace(/[.](?=.*[.])/g, "").replace(/\.$/, "");
}
function isCorrect(question, raw) {
	const given = normalizeAnswer(raw);
	if (!given) return false;
	return question.answers.some((answer) => normalizeAnswer(answer) === given);
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-Cc0epd9d.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-Brf-hHRb.css";
var Route$4 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Krijt — oefenen voor school" },
			{
				name: "description",
				content: "Oefen rekenen, taal, spelling, biologie en meer. Kies basisschool of middelbare school."
			},
			{
				name: "theme-color",
				content: "#f3eee4"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "nl",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$3 = () => import("./routes-k2Bsuf4Q.mjs");
var Route$3 = createFileRoute("/")({
	validateSearch: (search) => {
		const niveau = readNiveau(search);
		return niveau ? { niveau } : {};
	},
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./mix-CfmSd_Yd.mjs");
var Route$2 = createFileRoute("/mix")({
	validateSearch: (search) => {
		const niveau = readNiveau(search);
		return niveau ? { niveau } : {};
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./vak._subjectId-CBGeJOnT.mjs");
var Route$1 = createFileRoute("/vak/$subjectId")({
	validateSearch: (search) => {
		const niveau = readNiveau(search);
		return niveau ? { niveau } : {};
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./les._subjectId._lessonId-DSN9kI0e.mjs");
var Route = createFileRoute("/les/$subjectId/$lessonId")({
	validateSearch: (search) => {
		const niveau = readNiveau(search);
		return niveau ? { niveau } : {};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$3.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$4
	}),
	MixRoute: Route$2.update({
		id: "/mix",
		path: "/mix",
		getParentRoute: () => Route$4
	}),
	VakSubjectIdRoute: Route$1.update({
		id: "/vak/$subjectId",
		path: "/vak/$subjectId",
		getParentRoute: () => Route$4
	}),
	LesSubjectIdLessonIdRoute: Route.update({
		id: "/les/$subjectId/$lessonId",
		path: "/les/$subjectId/$lessonId",
		getParentRoute: () => Route$4
	})
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { Route$3 as a, getLesson as c, lessonsFor as d, proefQuestions as f, Route$2 as i, getSubject as l, Route as n, LEVELS as o, subjectsFor as p, Route$1 as r, drawMix as s, router_exports as t, isCorrect as u };
