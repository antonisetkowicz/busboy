// Słownik: [kategoria, [[fraza, po ludzku, dodatkowe wzorce do detektora], ...]]
// Znak ~ we wzorcu oznacza dowolną końcówkę (polska odmiana).
const SLOWNIK = [
  ['AI i technologia', [
    ['AI-native', 'Dodaliśmy czat.', 'natywnie ai'],
    ['Agentic AI', 'Czat, który sam sobie odpisuje.', 'agentic|agentow~'],
    ['Autonomous agents', 'Skrypt uruchamiany co godzinę.', 'autonomous agent~|autonomiczn~ agen~'],
    ['Multi-agent orchestration', 'Trzy prompty we właściwej kolejności.', 'multi-agent|orkiestracj~'],
    ['Neural infrastructure', 'Cudzy serwer, ale mówimy o nim z szacunkiem.', 'neuronow~ infrastruktur~'],
    ['LLM-powered', 'Płacimy za cudze API.', 'napędzan~ (?:przez )?(?:ai|llm)|ai-powered'],
    ['AI-first architecture', 'Najpierw było AI, potem szukaliśmy problemu.', 'ai-first'],
    ['Generative intelligence', 'Pisze dużo. Czasem na temat.', 'generatywn~'],
    ['Cognitive automation', 'Makro z Excela po rebrandingu.', 'kognitywn~'],
    ['Self-learning ecosystem', 'Nikt nie wie, czemu to działa.', 'self-learning|samoucząc~'],
    ['Digital twin', 'Arkusz z danymi o maszynie.', 'cyfrow~ bliźnia~'],
    ['Zero-shot intelligence', 'Nie testowaliśmy.', 'zero-shot'],
    ['RAG pipeline', 'Wyszukiwarka po PDF-ach.', ''],
    ['Model-agnostic', 'Używamy tego, który akurat jest tańszy.', ''],
    ['AI transformation', 'Szkolenie i nowe logo.', 'transformacj~ (?:ai|cyfrow~)|cyfrow~ transformacj~|rewolucj~ ai'],
    ['Intelligent workflows', 'Jeśli A, to B.', 'workflows?|inteligentn~ proces~'],
    ['Human-in-the-loop', 'Stażysta sprawdza ręcznie.', ''],
    ['Autonomous decision-making', 'Nie wiadomo, kto za to odpowiada.', 'autonomiczn~ decyzj~|autonomous'],
    ['Hyperautomation', 'Automatyzacja, ale na slajdzie.', 'hiperautomatyzacj~'],
    ['Proprietary AI engine', 'Długi prompt, którego nie pokażemy.', 'proprietary|autorsk~ (?:silnik~|algorytm~|technologi~)']
  ]],
  ['Słownik założyciela', [
    ['Disruptive innovation', 'To samo, tylko w aplikacji.', 'disrupti~|dysrupcj~|przełomow~|rewolucyjn~'],
    ['Exponential growth', 'Z dwóch użytkowników na czterech.', 'wykładnicz~'],
    ['Hypergrowth', 'Zatrudniamy szybciej, niż myślimy.', 'hiperwzrost~'],
    ['Product-market fit', 'Ktoś obcy zapłacił.', ''],
    ['Founder-market fit', 'Założyciel też miał kiedyś ten problem.', ''],
    ['Blitzscaling', 'Palimy pieniądze według planu.', ''],
    ['Lean startup', 'Nie ma budżetu.', ''],
    ['First-mover advantage', 'Nie sprawdziliśmy konkurencji.', 'first mover'],
    ['Category creation', 'Nikt tego nie szuka.', 'tworzymy (?:now~ )?kategori~'],
    ['Market penetration', 'Mamy klienta w drugim mieście.', 'penetracj~ rynk~'],
    ['Go-to-market strategy', 'Napiszemy post na LinkedInie.', 'go-to-market'],
    ['Growth hacking', 'Spam z pomysłem.', 'growth hack~'],
    ['Scalable infrastructure', 'Najtańszy plan w chmurze.', 'scalable|skalowaln~'],
    ['Venture-scale opportunity', 'Na razie za małe na kredyt.', 'venture-scale'],
    ['Asymmetric upside', 'Ryzyko wasze, zysk wspólny.', ''],
    ['Defensibility', 'Liczymy, że nikt nie skopiuje.', ''],
    ['Competitive moat', 'Kolega zna kogoś w branży.', 'moat'],
    ['Network effects', 'Zaprosiliśmy znajomych.', 'efekt~ sieciow~'],
    ['Flywheel effect', 'Strzałki na slajdzie tworzą koło.', 'flywheel'],
    ['10x improvement', 'Zmierzyliśmy raz, w piątek.', '10x']
  ]],
  ['Korpomowa', [
    ['Synergies', 'Będą zwolnienia.', 'synerg~'],
    ['Ecosystem', 'Mamy dwa produkty.', 'ecosystem~|ekosystem~'],
    ['Paradigm shift', 'Zmieniliśmy zdanie.', 'paradigm~|paradygmat~'],
    ['Value proposition', 'Zdanie, które piszemy od marca.', 'propozycj~ wartości'],
    ['Strategic alignment', 'Szef już zdecydował.', 'strategiczn~'],
    ['Operational excellence', 'Faktury wychodzą na czas.', 'doskonałoś~ operacyjn~'],
    ['Holistic approach', 'Nie wiemy, od czego zacząć.', 'holisti~|holistyczn~'],
    ['End-to-end solution', 'Początek i koniec są. Nad środkiem pracujemy.', 'end-to-end|kompleksow~'],
    ['Next-generation platform', 'Poprzednia nie działała.', 'next-gen~|now~ generacji'],
    ['Seamless integration', 'Eksport do CSV.', 'seamless~|bezszwow~'],
    ['Frictionless experience', 'Usunęliśmy przycisk „Anuluj”.', 'frictionless'],
    ['Unlocking value', 'Podwyżka cen.', 'unlock~|uwalnia~|odblokow~'],
    ['Leveraging capabilities', 'Używanie rzeczy.', 'leverag~|lewarow~|lewaruj~'],
    ['Driving innovation', 'Warsztaty z karteczkami.', 'innovat~|innowac~'],
    ['Transformational impact', 'Wszyscy musieli zmienić hasła.', 'transformational|transformując~'],
    ['Future-proof', 'Wytrzyma do końca umowy.', ''],
    ['Best-in-class', 'Klasa jest jednoosobowa.', 'najlepsz~ w swojej klasie'],
    ['Mission-critical', 'Jak padnie, dzwoni prezes.', ''],
    ['Cutting-edge', 'Wersja beta.', 'najnowocześniejsz~|najnowsz~ technologi~'],
    ['Enterprise-grade', 'Drożej i z fakturą na 60 dni.', 'klasy enterprise']
  ]],
  ['Fundraising', [
    ['TAM expansion', 'Dopisaliśmy Azję.', ''],
    ['Total addressable market', 'Wszyscy ludzie, także śpiący.', 'tam'],
    ['Series A readiness', 'Kończą się pieniądze z seeda.', 'series a|seri~ a'],
    ['Unicorn potential', 'Koń, ale z ambicjami.', 'unicorn~|jednoroż~'],
    ['Venture-backed', 'Cudze pieniądze, nasz ekspres do kawy.', ''],
    ['Capital efficiency', 'Nikt nie dostał podwyżki.', 'efektywnoś~ kapitałow~'],
    ['Burn multiple', 'Ile złotych palimy, żeby zarobić złotówkę.', ''],
    ['Runway optimization', 'Oddaliśmy biuro.', 'runway'],
    ['Recurring revenue', 'Klient zapomniał anulować.', ''],
    ['ARR acceleration', 'Najlepszy miesiąc razy dwanaście.', 'arr'],
    ['Valuation upside', 'Wycena z głowy.', ''],
    ['Investor narrative', 'Bajka, ale w PDF-ie.', 'narracj~ inwestorsk~'],
    ['Strategic capital', 'Pieniądze plus rady, o które nikt nie prosił.', 'smart money'],
    ['Institutional adoption', 'Pilotaż w jednym urzędzie.', ''],
    ['100x opportunity', 'Los na loterię z prezentacją.', '100x'],
    ['Billion-dollar market', 'Liczba z pierwszego wyniku w wyszukiwarce.', 'billion-dollar|miliardow~ ryn~|miliardów dolarów'],
    ['Exit potential', 'Założyciel jest zmęczony.', ''],
    ['Revenue flywheel', 'Koło się kręci. Przychodu brak.', ''],
    ['Category leader', 'Sami wymyśliliśmy kategorię.', 'lider~ (?:kategorii|branży|rynku)'],
    ['Market-making opportunity', 'Rynku nie ma.', '']
  ]],
  ['Pełny LARP', [
    ['We’re building the future', 'Produktu jeszcze nie ma.', 'building the future|budujemy przyszłość'],
    ['We’re still in stealth mode', 'Nikt o nas nie pytał.', 'stealth(?: mode)?'],
    ['We’re reimagining the industry', 'Pracowaliśmy w niej trzy miesiące.', 'reimagin~|na nowo definiuj~|definiujemy na nowo'],
    ['We’re democratizing access', 'Jest darmowy okres próbny.', 'democratiz~|demokratyz~'],
    ['We’re solving a trillion-dollar problem', 'Nie ustaliliśmy jeszcze czyj.', 'trillion-dollar|bilion~ dolarów'],
    ['We’re creating an entirely new category', 'Klienci nie rozumieją, co sprzedajemy.', 'entirely new category|zupełnie now~ kategori~'],
    ['We’re building the operating system for everything', 'Lista zadań.', 'operating system for~|system operacyjny dla'],
    ['We’re not a SaaS company, we’re a platform', 'SaaS.', 'not a saas~|nie jesteśmy saas~'],
    ['We’re leveraging AI to unlock unprecedented efficiencies', 'Streszczamy maile.', 'unprecedented|bezprecedensow~'],
    ['We’re fundamentally changing how humans interact with technology', 'Przenieśliśmy przycisk w prawo.', 'fundamentally chang~|fundamentalnie zmienia~'],
    ['We’re building infrastructure for the next generation', 'Działa strona logowania.', 'infrastructure for the next generation'],
    ['We’re at the intersection of AI and everything', 'Nie wybraliśmy jeszcze branży.', 'at the intersection of|na styku'],
    ['We’re not chasing trends, we’re creating them', 'Rok temu robiliśmy NFT.', 'chasing trends|tworzymy trendy'],
    ['We’re building something much bigger than a product', 'Proszę nie pytać o produkt.', 'bigger than a product|więcej niż produkt~'],
    ['We’re creating an intelligent ecosystem', 'Dwie aplikacje i powiadomienia.', 'intelligent ecosystem|inteligentn~ ekosystem~'],
    ['We’re disrupting legacy paradigms', 'Zastąpiliśmy Excela gorszym Excelem.', 'legacy'],
    ['We’re unlocking latent market potential', 'Nikt jeszcze nie kupił.', 'latent market|uśpion~ potencjał~'],
    ['We’re rethinking the entire value chain', 'Dorzuciliśmy pośrednika. Siebie.', 'value chain|łańcuch~ wartości'],
    ['We’re making the impossible inevitable', 'Termin się przesunął.', 'impossible inevitable|niemożliwe'],
    ['We’re just getting started', 'To samo mówiliśmy w 2019.', 'just getting started|dopiero zaczynamy']
  ]]
];
// Dwa terminy ze zdania ostatecznego, których nie ma na liście stu.
const DODATEK = [
  ['Vertically integrated', 'Robimy wszystko sami, bo nas nie stać.', 'zintegrowan~ pionowo'],
  ['Underserved market', 'Zapytaliśmy. Nie chcą.', 'underserved']
];

const FRAZY = SLOWNIK.flatMap(([kat, l]) => l.map(([f, p, w]) => ({ f, p, w, kat }))).map((x, i) => ({ ...x, nr: i + 1 }));
const WSZYSTKIE = [...FRAZY, ...DODATEK.map(([f, p, w]) => ({ f, p, w, kat: 'Dodatek', nr: 0 }))];

const WZORCE = WSZYSTKIE.flatMap(x => {
  const baza = x.f.replace(/^We’re /, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/’/g, "['’]");
  return [baza, ...(x.w ? x.w.split(/\|(?![^(]*\))/) : [])].map(w => ({
    x, re: new RegExp('(?<![\\p{L}\\d])(?:' + w.replace(/~/g, '[\\p{L}]*').replace(/[- ]/g, '[-\\s]+') + ')(?![\\p{L}\\d])', 'giu')
  }));
});

const slowa = t => (t.match(/[\p{L}\d]+/gu) || []).length;

// Zwraca trafienia bez nakładania się (wygrywa najdłuższe) i wynik w procentach słów.
function analizuj(tekst) {
  const kand = [];
  for (const { x, re } of WZORCE) for (const m of tekst.matchAll(re)) kand.push({ a: m.index, b: m.index + m[0].length, t: m[0], x });
  kand.sort((p, q) => (q.b - q.a) - (p.b - p.a) || p.a - q.a);
  const ok = [];
  for (const k of kand) if (!ok.some(o => k.a < o.b && o.a < k.b)) ok.push(k);
  ok.sort((p, q) => p.a - q.a);
  let reszta = '', i = 0;
  for (const k of ok) { reszta += tekst.slice(i, k.a) + ' '; i = k.b; }
  reszta += tekst.slice(i);
  const n = slowa(tekst), b = ok.reduce((s, k) => s + slowa(k.t), 0);
  const konkrety = (reszta.match(/\d[\d\s.,]*(?:%|[\p{L}]+)?/gu) || []).length;
  const proc = n ? Math.round(b / n * 100) : 0;
  const ocena = !n ? 'Pusto. Najuczciwszy pitch w branży.' : !ok.length ? 'Podejrzanie konkretne' : proc < 12 ? 'Zwykła firma' : proc < 30 ? 'Startup' : proc < 50 ? 'Startup po rundzie' : 'Pełny LARP';
  return { trafienia: ok, slow: n, buzz: b, konkrety, proc, ocena };
}

const LOS = {
  a: ['AI-native', 'LLM-powered', 'Model-agnostic', 'Future-proof', 'Mission-critical', 'Enterprise-grade', 'Venture-backed', 'Best-in-class'],
  b: ['Vertically integrated', 'Cutting-edge', 'Agentic AI', 'Human-in-the-loop', 'Digital twin'],
  c: ['Next-generation platform', 'End-to-end solution', 'Self-learning ecosystem', 'Neural infrastructure'],
  d: ['Multi-agent orchestration', 'Hyperautomation', 'Proprietary AI engine', 'Cognitive automation', 'Network effects', 'Growth hacking', 'Synergies'],
  e: ['Exponential growth', 'Seamless integration', 'Operational excellence', 'Hypergrowth', 'Category creation', 'ARR acceleration', 'Intelligent workflows'],
  g: ['Billion-dollar market', 'Underserved market', 'Total addressable market']
};
const mala = s => /^(AI|LLM|RAG|TAM|ARR)/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
function losujPitch(r = Math.random) {
  const w = k => LOS[k][Math.floor(r() * LOS[k].length)], [a, b, c, d, e, g] = 'abcdeg'.split('').map(w);
  const an = /^[aeiou]|^LLM/i.test(a) ? 'an' : 'a', ag = /^[aeiou]/i.test(g) ? 'an' : 'a';
  return { tekst: `We’re ${an} ${mala(a)}, ${mala(b)} ${mala(c)} leveraging ${mala(d)} to unlock ${mala(e)} across ${ag} ${mala(g)}.`, frazy: [a, b, c, d, e, g] };
}
if (typeof module !== 'undefined') module.exports = { SLOWNIK, FRAZY, WSZYSTKIE, analizuj, losujPitch };
