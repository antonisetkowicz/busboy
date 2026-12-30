// Plan 14 dni. Z tego pliku powstaje social/plan-publikacji.csv, social/teksty.md i strona zestawu.
const PLAN = [
  { d: '2027-01-04', g: '08:30', k: 'LinkedIn, Instagram', f: ['post-01-start.png'], t: `Ogłaszamy Niebawem.

To system operacyjny dla wszystkiego. Nie możemy powiedzieć, co robi, bo jesteśmy w trybie stealth. Nie możemy powiedzieć, kiedy wyjdzie, bo zdradza to nazwa.

Możemy powiedzieć, że działa detektor buzzwordów. Wklejasz pitch, dostajesz procent i tłumaczenie na ludzki. Nasz własny ma 69%.

Ile ma Twój? Link w komentarzu.` },
  { d: '2027-01-05', g: '18:00', k: 'TikTok, Reels, Shorts', f: ['rolka.mp4'], t: `Po miesiącach w trybie stealth pokazujemy produkt. Oglądaj do końca, bo końca nie ma.

#startup #korpo #buzzwordy` },
  { d: '2027-01-06', g: '12:00', k: 'Stories', f: ['story-1-zgadnij.png'], t: `Naklejka „Ankieta”, pytanie: Co jest pod spodem?
Odpowiedzi: Produkt / Mniejsza płachta` },
  { d: '2027-01-07', g: '08:30', k: 'LinkedIn (dokument)', f: ['karuzela-linkedin.pdf'], t: `Udostępniamy nasz pitch deck. Cały, bez skrótów.

Problem: jest wart bilion dolarów, nie ustaliliśmy jeszcze czyj.
Rynek: wszyscy ludzie, także śpiący.
Runda: szukamy 0 zł i jesteśmy pewni, że ją zamkniemy.

Który slajd widzieliście już w prawdziwym decku? Napiszcie numer.` },
  { d: '2027-01-08', g: '12:15', k: 'X', f: ['x-1-trendy.png'], t: `Nie gonimy trendów. Tworzymy je.

Rok temu robiliśmy NFT.` },
  { d: '2027-01-09', g: '11:00', k: 'Stories', f: ['story-2-quiz.png'], t: `Naklejka „Quiz”, pytanie: Startup czy horoskop?
Odpowiedzi: Startup / Horoskop / Jedno i drugie (poprawna: Jedno i drugie)` },
  { d: '2027-01-10', g: '18:00', k: 'Instagram (karuzela)', f: ['karuzela-1.png', 'karuzela-2.png', 'karuzela-3.png', 'karuzela-4.png', 'karuzela-5.png', 'karuzela-6.png', 'karuzela-7.png', 'karuzela-8.png'], t: `Nasz pitch deck w 8 slajdach. Wyślij komuś, kto właśnie poprawia swój po raz czternasty.

#pitchdeck #startup #korpo` },
  { d: '2027-01-11', g: '08:30', k: 'LinkedIn, Instagram', f: ['post-02-stealth.png'], t: `Wiele osób pyta, dlaczego działamy w trybie stealth.

To nieprawda. Nikt nie pyta.

Dlatego ogłaszamy, że nadal jesteśmy w trybie stealth. Będziemy o tym informować co tydzień.` },
  { d: '2027-01-12', g: '18:00', k: 'Instagram, LinkedIn', f: ['post-06-slownik.png'], t: `Pięć haseł z naszego słownika. W środku jest sto, wszystkie przetłumaczone.

Jakiego brakuje? Najlepsze propozycje z komentarzy dopiszemy.

#korpomowa #buzzwordy #praca` },
  { d: '2027-01-13', g: '08:30', k: 'LinkedIn', f: ['post-07-detektor.png'], t: `Sprawdziliśmy własny pitch własnym narzędziem. 69% słów to buzzwordy. Konkretnych liczb: 0.

Potem wkleiliśmy takie zdanie: „Robimy program do wystawiania faktur. Kosztuje 29 zł miesięcznie”. Wynik: 0%.

Drugie brzmi gorzej i mówi więcej. Detektor jest darmowy, działa w przeglądarce i nigdzie nie wysyła tekstu. Link w komentarzu.` },
  { d: '2027-01-14', g: '12:15', k: 'LinkedIn, X', f: ['post-04-wzrost.png'], t: `Rok zamykamy wykładniczym wzrostem.

Osie są poufne.` },
  { d: '2027-01-15', g: '12:15', k: 'X, Stories', f: ['x-2-excel.png', 'story-3-przetlumacz.png'], t: `Burzymy przestarzałe paradygmaty. Zastąpiliśmy Excela gorszym Excelem.

(Stories: naklejka „Pytanie”: Jakie słowo przetłumaczyć następne?)` },
  { d: '2027-01-16', g: '11:00', k: 'Instagram, LinkedIn', f: ['post-03-jednorozec.png', 'post-05-platforma.png'], t: `Formalnie jesteśmy jednorożcem. Brakuje tylko wyceny.

Na drugim zdjęciu wyjaśniamy, czym różni się platforma od SaaS-u.

#jednorozec #startup` },
  { d: '2027-01-17', g: '18:00', k: 'Instagram, Stories', f: ['post-08-wersja-2.png', 'story-4-detektor.png'], t: `Słuchamy użytkowników. Prosiliście, żeby odsłonić produkt, więc jest wersja 2.0.

Też pod przykryciem. Dopiero zaczynamy.

(Stories: naklejka „Link” do detektora.)` }
];
const PROFILE = [
  ['Nazwa', 'Niebawem'],
  ['Bio, Instagram i TikTok', 'System operacyjny dla wszystkiego.\nNa razie pod przykryciem.\nSatyra. Detektor buzzwordów działa naprawdę.'],
  ['Bio, X', 'Budujemy przyszłość. Będzie niebawem. Satyra z działającym detektorem buzzwordów.'],
  ['Opis firmy, LinkedIn', 'Niebawem to satyryczny startup. Budujemy system operacyjny dla wszystkiego i nie możemy powiedzieć, co robi. Możemy za to przetłumaczyć Twój pitch na ludzki: darmowy detektor zna sto buzzwordów i działa w przeglądarce, bez zakładania konta.'],
  ['Pierwszy komentarz pod postem', 'Detektor i słownik stu buzzwordów są tutaj:'],
  ['Odpowiedź: „kiedy premiera?”', 'Niebawem.'],
  ['Odpowiedź: „to prawdziwa firma?”', 'Nie, to satyra. Prawdziwe są detektor i słownik, oba darmowe.'],
  ['Odpowiedź na krytykę', 'Dziękujemy, zapisaliśmy to jako feedback. Feedback jest pod przykryciem.']
];
if (typeof module !== 'undefined') module.exports = { PLAN, PROFILE };
