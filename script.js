
const questions = [
  // MICROSOFT AZURE (1–7)
  {
    category: "Azure",
    question: "Vad hette Microsoft Azure tidigare?",
    answers: ["Windows Azure", "Linux Azure", "Microsoft Cloud", "Project Blue"],
    correct: 0
  },
  {
    category: "Azure",
    question: "Vilket kodnamn hade Azure vid introduktionen?",
    answers: ["Project Blue", "Project Red Dog", "Project Cloud", "Project Server"],
    correct: 1
  },
  {
    category: "Azure",
    question: "När introducerades Azure på PDC?",
    answers: ["2006", "2010", "2008", "2014"],
    correct: 2
  },
  {
    category: "Azure",
    question: "När släpptes Windows Azure officiellt?",
    answers: ["Februari 2010", "Mars 2014", "Augusti 2016", "Oktober 2008"],
    correct: 0
  },
  {
    category: "Azure",
    question: "När bytte Windows Azure namn till Microsoft Azure?",
    answers: ["2010", "2008", "2016", "25 mars 2014"],
    correct: 3
  },
  {
    category: "Azure",
    question: "Vad är Microsoft Azure?",
    answers: [
      "Ett operativsystem",
      "En molnplattform",
      "Ett programmeringsspråk",
      "Ett filsystem"
    ],
    correct: 1
  },
  {
    category: "Azure",
    question: "Vilken infrastruktur använder Azure?",
    answers: [
      "En lokal dator",
      "Ett privat nätverk",
      "Global infrastruktur",
      "En enda fysisk server"
    ],
    correct: 2
  },

  // VPS (8–14)
  {
    category: "VPS",
    question: "Vad står VPS för?",
    answers: [
      "Virtual Private Server",
      "Virtual Program System",
      "Verified Private Software",
      "Virtual Processing Service"
    ],
    correct: 0
  },
  {
    category: "VPS",
    question: "Vad står VDS för?",
    answers: [
      "Virtual Data Storage",
      "Virtual Dedicated Server",
      "Verified Digital System",
      "Virtual Desktop Software"
    ],
    correct: 1
  },
  {
    category: "VPS",
    question: "Vad kallas företag som säljer VPS?",
    answers: [
      "Web crawlers",
      "Developers",
      "Hosting providers",
      "User agents"
    ],
    correct: 2
  },
  {
    category: "VPS",
    question: "Vad kör en VPS?",
    answers: [
      "Ett komplett operativsystem",
      "Endast en webbläsare",
      "Inget operativsystem",
      "Endast SQL"
    ],
    correct: 0
  },
  {
    category: "VPS",
    question: "Vilken behörighet har kunden oftast över sin VPS?",
    answers: [
      "Gästbehörighet",
      "Ingen behörighet",
      "Endast läsbehörighet",
      "Administratörsbehörighet"
    ],
    correct: 3
  },
  {
    category: "VPS",
    question: "Varför kan en VPS installeras snabbare än en fysisk server?",
    answers: [
      "Den saknar hårdvara",
      "Den är mjukvarudefinierad",
      "Den saknar operativsystem",
      "Den behöver ingen konfiguration"
    ],
    correct: 1
  },
  {
    category: "VPS",
    question: "Varför kan en VPS ha lägre prestanda än en dedikerad server?",
    answers: [
      "Den använder aldrig RAM",
      "Den saknar CPU",
      "Den delar hårdvaruresurser med andra VPS:er",
      "Den kan inte köra program"
    ],
    correct: 2
  },

  // POWERSHELL (15–24)
  {
    category: "PowerShell",
    question: "Vad används PowerShell främst till?",
    answers: [
      "Bildredigering",
      "Automation och konfigurationshantering",
      "Webbdesign",
      "Videoredigering"
    ],
    correct: 1
  },
  {
    category: "PowerShell",
    question: "Vilket tecken används för att skapa en variabel?",
    answers: ["#", "$", "@", "&"],
    correct: 1
  },
  {
    category: "PowerShell",
    question: "Vad blir värdet av $test_int_var = 3?",
    answers: ["Hello World!", "3", "3.14", "Null"],
    correct: 1
  },
  {
    category: "PowerShell",
    question: "Vilken datatyp representerar 3.14 i exemplet?",
    answers: ["String", "Integer", "Boolean", "Float"],
    correct: 3
  },
  {
    category: "PowerShell",
    question: "Vad används Write-Host till?",
    answers: [
      "Skriva ut text i terminalen",
      "Skapa en databas",
      "Starta en VPS",
      "Ta bort en fil"
    ],
    correct: 0
  },
  {
    category: "PowerShell",
    question: "Vilken loop används för upprepning?",
    answers: ["if", "else", "for", "elseif"],
    correct: 2
  },
  {
    category: "PowerShell",
    question: "Vad betyder -gt i PowerShell?",
    answers: [
      "Mindre än",
      "Större än",
      "Lika med",
      "Inte lika med"
    ],
    correct: 1
  },
  {
    category: "PowerShell",
    question: "Vad betyder -lt?",
    answers: [
      "Större än",
      "Lika med",
      "Mindre än",
      "Inte lika med"
    ],
    correct: 2
  },
  {
    category: "PowerShell",
    question: "Vad betyder -le?",
    answers: [
      "Mindre än eller lika med",
      "Större än",
      "Inte lika med",
      "Lika med"
    ],
    correct: 0
  },
  {
    category: "PowerShell",
    question: "Vad skriver följande kod ut? $i = 4; $square = $i * $i; Write-Host $square",
    answers: ["8", "12", "16", "20"],
    correct: 2
  },

  // WEB SERVERS (25–30)
  {
    category: "Web Servers",
    question: "Vad är en web server?",
    answers: [
      "Ett datorprogram som hanterar webbförfrågningar",
      "Ett programmeringsspråk",
      "Ett operativsystem",
      "En SQL-databas"
    ],
    correct: 0
  },
  {
    category: "Web Servers",
    question: "Vilka protokoll används av web servers?",
    answers: [
      "FTP och SMB",
      "HTTP och HTTPS",
      "SQL och Git",
      "NTLM och Kerberos"
    ],
    correct: 1
  },
  {
    category: "Web Servers",
    question: "Vad är HTTPS?",
    answers: [
      "En databas",
      "Ett programmeringsspråk",
      "En säkrare variant av HTTP",
      "Ett operativsystem"
    ],
    correct: 2
  },
  {
    category: "Web Servers",
    question: "Vad skickar en webbläsare till en web server?",
    answers: [
      "En HTTP-förfrågan",
      "En SQL-databas",
      "En Git-commit",
      "En PowerShell-loop"
    ],
    correct: 0
  },
  {
    category: "Web Servers",
    question: "Vad är en user agent?",
    answers: [
      "En fysisk server",
      "En typ av databas",
      "Ett operativsystem",
      "Ett program som exempelvis en webbläsare"
    ],
    correct: 3
  },
  {
    category: "Web Servers",
    question: "Vad kan en web server göra med information från en user agent?",
    answers: [
      "Endast ignorera informationen",
      "Ta emot och förvara informationen",
      "Endast skriva ut den",
      "Konvertera den till Git"
    ],
    correct: 1
  },

  // FILE SERVERS / SMB (31–37)
  {
    category: "File Servers",
    question: "Vad står SMB för?",
    answers: [
      "Server Message Block",
      "System Management Base",
      "Server Machine Backup",
      "Software Memory Block"
    ],
    correct: 0
  },
  {
    category: "File Servers",
    question: "Vad används SMB till?",
    answers: [
      "Versionshantering",
      "Webbdesign",
      "Delning av filer och skrivare",
      "Programmering"
    ],
    correct: 2
  },
  {
    category: "File Servers",
    question: "Vilka två Windows-tjänster ingår i SMB-implementationen?",
    answers: [
      "Client och Browser",
      "Server och Workstation",
      "Storage och Network",
      "Database och Internet"
    ],
    correct: 1
  },
  {
    category: "File Servers",
    question: "Vad är ID för Windows-tjänsten Server?",
    answers: [
      "LanmanClient",
      "LanmanWorkstation",
      "ServerManager",
      "LanmanServer"
    ],
    correct: 3
  },
  {
    category: "File Servers",
    question: "Vad är ID för Windows-tjänsten Workstation?",
    answers: [
      "LanmanWorkstation",
      "LanmanServer",
      "WorkstationManager",
      "SMBClient"
    ],
    correct: 0
  },
  {
    category: "File Servers",
    question: "Vilka protokoll kan SMB använda för autentisering?",
    answers: [
      "HTTP och HTTPS",
      "FTP och SSH",
      "NTLM och Kerberos",
      "SQL och Git"
    ],
    correct: 2
  },
  {
    category: "File Servers",
    question: "Vad betyder IPC?",
    answers: [
      "Internet Program Control",
      "Inter-Process Communication",
      "Internal Private Cloud",
      "Integrated Protocol Connection"
    ],
    correct: 1
  },

  // GIT (38–43)
  {
    category: "Git",
    question: "Vad är Git?",
    answers: [
      "En databas",
      "Ett operativsystem",
      "En web server",
      "Distribuerad versionskontroll"
    ],
    correct: 3
  },
  {
    category: "Git",
    question: "Vem skapade Git?",
    answers: [
      "Bill Gates",
      "Linus Torvalds",
      "Steve Jobs",
      "Mark Zuckerberg"
    ],
    correct: 1
  },
  {
    category: "Git",
    question: "Varför används Git?",
    answers: [
      "För att versionshantera källkod",
      "För att skapa virtuella servrar",
      "För att dela skrivare",
      "För att köra SQL-frågor"
    ],
    correct: 0
  },
  {
    category: "Git",
    question: "Vad betyder distribuerad versionskontroll?",
    answers: [
      "Att all kod måste finnas på en enda dator",
      "Att kod inte kan delas",
      "Att flera kopior av versionshistoriken kan finnas hos olika användare",
      "Att endast en person kan arbeta"
    ],
    correct: 2
  },
  {
    category: "Git",
    question: "Vilket operativsystems källkod användes Git ursprungligen för att versionshantera?",
    answers: [
      "Windows",
      "macOS",
      "Android",
      "Linux"
    ],
    correct: 3
  },
  {
    category: "Git",
    question: "Vilka är några av Gits designmål?",
    answers: [
      "Snabbhet, integritet och distribuerade arbetsflöden",
      "Bildredigering och videospel",
      "Databaslagring och webbdesign",
      "Filkomprimering och utskrift"
    ],
    correct: 0
  },

  // SQL / DATABASES (44–50)
  {
    category: "SQL",
    question: "Vilket kommando skapar en ny databas?",
    answers: [
      "NEW DATABASE staging_db;",
      "CREATE DATABASE staging_db;",
      "MAKE DATABASE staging_db;",
      "ADD DATABASE staging_db;"
    ],
    correct: 1
  },
  {
    category: "SQL",
    question: "Vad gör USE staging_db;?",
    answers: [
      "Tar bort databasen",
      "Skapar en tabell",
      "Väljer databasen staging_db",
      "Visar alla databaser"
    ],
    correct: 2
  },
  {
    category: "SQL",
    question: "Vilket kommando visar alla databaser?",
    answers: [
      "SHOW DATABASES;",
      "LIST DATABASES;",
      "GET DATABASES;",
      "DISPLAY DATABASES;"
    ],
    correct: 0
  },
  {
    category: "SQL",
    question: "Vilket kommando används för att skapa en tabell?",
    answers: [
      "INSERT TABLE",
      "MAKE TABLE",
      "NEW TABLE",
      "CREATE TABLE"
    ],
    correct: 3
  },
  {
    category: "SQL",
    question: "Vad betyder VARCHAR(100)?",
    answers: [
      "Ett heltal med 100 siffror",
      "En texttyp med maximalt 100 tecken",
      "En decimaltyp",
      "En databas med 100 tabeller"
    ],
    correct: 1
  },
  {
    category: "SQL",
    question: "Vilket kommando lägger till data i en befintlig tabell?",
    answers: [
      "INSERT INTO",
      "CREATE DATABASE",
      "SHOW DATABASES",
      "USE"
    ],
    correct: 0
  },
  {
    category: "SQL",
    question: "Vad används INT till i en SQL-tabell?",
    answers: [
      "Lagra bilder",
      "Lagra text",
      "Lagra heltal",
      "Lagra datum"
    ],
    correct: 2
  }
];

// QUIZ SYSTEM

let current = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const resultElement = document.getElementById("result");
const nextButton = document.getElementById("next");

function showQuestion() {
  answered = false;

  const q = questions[current];

  questionElement.textContent = q.question;
  resultElement.textContent = "";

  nextButton.disabled = true;
  nextButton.textContent = "Nästa fråga";

  const progress = document.getElementById("progress");
  if (progress) {
    progress.textContent =
      `Fråga ${current + 1} av ${questions.length}`;
  }

  const category = document.getElementById("category");
  if (category) {
    category.textContent = q.category;
  }

  answersElement.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;
    button.className = "answer-button";

    button.onclick = () => checkAnswer(index);

    answersElement.appendChild(button);
  });
}

function checkAnswer(selected) {
  if (answered) return;

  answered = true;

  const q = questions[current];
  const buttons = answersElement.querySelectorAll("button");

  if (selected === q.correct) {
    score++;

    resultElement.textContent = "Rätt svar! 🎉";
    resultElement.style.color = "green";

    buttons[selected].style.background = "#16a34a";
  } else {
    resultElement.textContent =
      "Fel svar! Rätt svar är: " + q.answers[q.correct];

    resultElement.style.color = "red";

    buttons[selected].style.background = "#dc2626";
    buttons[q.correct].style.background = "#16a34a";
  }

  buttons.forEach(button => {
    button.disabled = true;
  });

  nextButton.disabled = false;
}

function showFinalResult() {
  questionElement.textContent = "Provet är klart!";

  answersElement.innerHTML = "";

  const percentage = Math.round(
    (score / questions.length) * 100
  );

  const category = document.getElementById("category");
  if (category) category.textContent = "Slutresultat";

  const progress = document.getElementById("progress");
  if (progress) progress.textContent = "50 frågor besvarade";

  resultElement.style.color = "#2563eb";

  resultElement.textContent =
    `Du fick ${score} av ${questions.length} rätt! (${percentage}%)`;

  nextButton.textContent = "Gör om provet";
  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  if (current === questions.length) {
    current = 0;
    score = 0;
    showQuestion();
    return;
  }

  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showFinalResult();
  }
});

showQuestion();

  // NYA FRÅGOR (51–75)

  // MICROSOFT AZURE (51–53)
  {
    category: "Azure",
    question: "Vilka kan använda Microsoft Azure enligt studiematerialet?",
    answers: [
      "Endast privatpersoner",
      "Endast stora företag",
      "Individer, företag och myndigheter",
      "Endast myndigheter"
    ],
    correct: 2
  },
  {
    category: "Azure",
    question: "Vilket programmeringsstöd erbjuder Microsoft Azure?",
    answers: [
      "Endast Microsofts egna programmeringsspråk",
      "Flera språk, verktyg och ramverk från Microsoft och tredje part",
      "Endast Python och Java",
      "Inga externa programmeringsverktyg"
    ],
    correct: 1
  },
  {
    category: "Azure",
    question: "På vilken konferens introducerades Azure år 2008?",
    answers: [
      "Microsoft Build",
      "Google I/O",
      "Apple WWDC",
      "Professional Developers Conference (PDC)"
    ],
    correct: 3
  },

  // VPS (54–56)
  {
    category: "VPS",
    question: "Vad är en VPS rent tekniskt?",
    answers: [
      "En virtuell maskin",
      "Ett programmeringsspråk",
      "En fysisk nätverkskabel",
      "En SQL-databas"
    ],
    correct: 0
  },
  {
    category: "VPS",
    question: "Vad kan en kund vanligtvis göra med administratörsbehörighet på sin VPS?",
    answers: [
      "Endast besöka hemsidor",
      "Ändra andra kunders VPS",
      "Installera olika program",
      "Kontrollera hela hostingföretagets nätverk"
    ],
    correct: 2
  },
  {
    category: "VPS",
    question: "Vilken funktion kan en VPS fylla jämfört med en fysisk serverdator?",
    answers: [
      "Den kan endast lagra bilder",
      "Den kan fylla samma funktion i många fall",
      "Den kan inte köra operativsystem",
      "Den kan endast användas för databaser"
    ],
    correct: 1
  },

  // POWERSHELL (57–63)
  {
    category: "PowerShell",
    question: "När blev PowerShell open source och cross-platform?",
    answers: [
      "18 augusti 2016",
      "25 mars 2014",
      "1 januari 2010",
      "Oktober 2008"
    ],
    correct: 0
  },
  {
    category: "PowerShell",
    question: "Vad innebär interactive use i PowerShell?",
    answers: [
      "Att skapa en databas",
      "Att installera ett operativsystem",
      "Att köra kommandon direkt i terminalen",
      "Att automatiskt starta en web server"
    ],
    correct: 2
  },
  {
    category: "PowerShell",
    question: "Vad används en script interpreter till i PowerShell?",
    answers: [
      "Att visa webbsidor",
      "Att köra PowerShell-skript",
      "Att skapa virtuella maskiner",
      "Att hantera SQL-tabeller"
    ],
    correct: 1
  },
  {
    category: "PowerShell",
    question: "Vad skrivs ut av följande kod? $i = 5; $square = $i * $i; Write-Host $square",
    answers: [
      "10",
      "15",
      "20",
      "25"
    ],
    correct: 3
  },
  {
    category: "PowerShell",
    question: "Hur många gånger körs loopen om den börjar med $i = 1 och använder villkoret $i -le 5?",
    answers: [
      "5 gånger",
      "4 gånger",
      "6 gånger",
      "1 gång"
    ],
    correct: 0
  },
  {
    category: "PowerShell",
    question: "Vad gör $i++ i en for-loop?",
    answers: [
      "Multiplicerar värdet med två",
      "Nollställer variabeln",
      "Ökar värdet med ett",
      "Minskar värdet med ett"
    ],
    correct: 2
  },
  {
    category: "PowerShell",
    question: "Vad händer i en if-elseif-else-sats om inget av de tidigare villkoren stämmer?",
    answers: [
      "Programmet raderas",
      "Else-blocket körs",
      "Alla villkor körs igen",
      "En ny variabel skapas"
    ],
    correct: 1
  },

  // WEB SERVERS (64–67)
  {
    category: "Web Servers",
    question: "Vad skapades HTTP för att distribuera?",
    answers: [
      "Databaser",
      "Operativsystem",
      "PowerShell-skript",
      "Webbinnehåll"
    ],
    correct: 3
  },
  {
    category: "Web Servers",
    question: "Vilket av följande kan vara en user agent?",
    answers: [
      "En web crawler",
      "En SQL-tabell",
      "En fysisk serverdisk",
      "En nätverkskabel"
    ],
    correct: 0
  },
  {
    category: "Web Servers",
    question: "Vad händer efter att en web server fått en HTTP-förfrågan?",
    answers: [
      "Den stänger alltid av sig",
      "Den skapar automatiskt en Git-repository",
      "Den svarar med det efterfrågade innehållet",
      "Den raderar användarens webbläsare"
    ],
    correct: 2
  },
  {
    category: "Web Servers",
    question: "Vad avgör vilken typ av hårdvara som behövs för en web server?",
    answers: [
      "Vilket programmeringsspråk som används",
      "Hur stor belastning servern förväntas utsättas för",
      "Hur många databaser som finns i världen",
      "Vilken webbläsare användaren har"
    ],
    correct: 1
  },

  // FILE SERVERS / SMB (68–70)
  {
    category: "File Servers",
    question: "Vilka ytterligare resurser kan SMB användas för att dela utöver filer?",
    answers: [
      "Endast databaser",
      "Endast webbsidor",
      "Endast operativsystem",
      "Skrivare och serielaportar"
    ],
    correct: 3
  },
  {
    category: "File Servers",
    question: "Vad är en viktig funktion hos SMB:s IPC-mekanism?",
    answers: [
      "Att möjliggöra autentiserad kommunikation mellan processer",
      "Att skapa virtuella maskiner",
      "Att kompilera PowerShell-skript",
      "Att hantera Git-versioner"
    ],
    correct: 0
  },
  {
    category: "File Servers",
    question: "Vilken typ av kommunikation används SMB för mellan noder?",
    answers: [
      "Endast kommunikation via internet",
      "Kommunikation mellan noder på ett nätverk",
      "Endast kommunikation mellan databaser",
      "Endast trådlös kommunikation"
    ],
    correct: 1
  },

  // SQL / DATABASES (71–75)
  {
    category: "SQL",
    question: "Vilken datatyp används för att lagra ett heltal i SQL-exemplet?",
    answers: [
      "VARCHAR",
      "FLOAT",
      "INT",
      "TEXT"
    ],
    correct: 2
  },
  {
    category: "SQL",
    question: "Vad betyder VARCHAR(20) i kolumnen customerid?",
    answers: [
      "Att kolumnen kan lagra text med maximalt 20 tecken",
      "Att kolumnen måste innehålla exakt 20 heltal",
      "Att tabellen innehåller 20 rader",
      "Att databasen har 20 tabeller"
    ],
    correct: 0
  },
  {
    category: "SQL",
    question: "Vilken information definieras när man skapar tabellen customer_db?",
    answers: [
      "En lista över alla databaser",
      "En PowerShell-loop",
      "En web server",
      "Kolumnerna id, name, surname och customerid"
    ],
    correct: 3
  },
  {
    category: "SQL",
    question: "Vad anges efter VALUES i ett INSERT INTO-kommando?",
    answers: [
      "Namnet på en ny databas",
      "Värdena som ska läggas till i tabellen",
      "Namnet på operativsystemet",
      "En lista över SQL-kommandon"
    ],
    correct: 1
  },
  {
    category: "SQL",
    question: "Vilket av följande är ett korrekt exempel på att välja databasen staging_db?",
    answers: [
      "CREATE staging_db;",
      "SHOW staging_db;",
      "USE staging_db;",
      "INSERT staging_db;"
    ],
    correct: 2
  }
