/* Fișier generat de tools/build-prototip-povesti.py — nu se editează manual.
   Povestea (titluri, primele 2 scene, ghid): somn. Textul vine din generare/<caz>/poveste.template.md prin tools/persona.py;
   ⟦NUME⟧, ⟦NUME_GEN⟧ și ⟦VARSTA⟧ se completează în pagină. */
window.__EDUTALE_POVESTI = window.__EDUTALE_POVESTI || {};
window.__EDUTALE_POVESTI["somn"] = {
 "id": "somn",
 "titlu": "Noapte bună, pui de somnoros!",
 "label": "Culcarea",
 "problema": "Culcarea",
 "banda": "2–3 ani",
 "ghid": {
  "id": "c03",
  "titlu": "Noapte bună, pui de somnoros!",
  "problema": "Culcarea",
  "banda": "2–3 ani",
  "dar": "o scară secretă care duce spre lună.",
  "sidekick": "Luna Veghetoare",
  "sidekick_desc": "luna mică de hârtie cu pelerină",
  "cadru": "povestea + cele patru trepte + lumina care scade",
  "ce_nu_primesti": "Ce nu primești, deși pare ajutor: promisiunea unei recompense pentru somn, „încă un pupic” la nesfârșit, amenințarea cu întunericul. Sunt exact lucrurile care fac din culcare o negociere.",
  "regula": "părintele decide **ora** și **ordinea** treptelor; copilul decide **jucăria de veghe** și **povestea**. Când ora devine negociabilă, somnul se mută cu o oră mai târziu.",
  "intro_a4": "Pagina asta nu se citește ca un capitol. Se ține lângă pat. Are cinci seri, trei propoziții pe care le spui și o singură regulă: dacă seara devine o luptă, te oprești și reiei mâine.",
  "scop": "Obiectivul nu e să adoarmă imediat. Obiectivul este ca el să adoarmă în patul lui, într-o rutină previzibilă, cu tot mai puține ieșiri din pat și cu prezența ta care scade treptat.",
  "de_ce": [
   "**Somnul are nevoie de predictibilitate.** Aceeași ordine, la aceeași oră, îi spune creierului că se apropie culcarea, fără ca cineva să i-o anunțe de trei ori.",
   "**Calmul adultului se împrumută.** Un copil agitat nu poate adormi; un adult calm, care nu se grăbește și nu se supără, îi împrumută calmul până adoarme.",
   "**Un obiect de veghe ține locul părintelui.** Jucăria aleasă de el rămâne trează când pleci: prezența se mută din brațe în obiect, iar plecarea nu mai e o pierdere."
  ],
  "seri": [
   {
    "spui": "Azi urcăm scara.",
    "faci": "Baie, pijama, poveste, pupic. Aceeași ordine, la aceeași oră."
   },
   {
    "spui": "Uite ce fac eu: îmi pregătesc pijamaua.",
    "faci": "Îți faci treptele în fața lui, fără să grăbești nimic."
   },
   {
    "spui": "Ce jucărie veghează azi?",
    "faci": "Alege jucăria de veghe. Tu alegi doar ce poveste citești."
   },
   {
    "spui": "Lumina se micșorează.",
    "faci": "Stingi lumina mare, apoi veioza, la două minute."
   },
   {
    "spui": "Mâine urcăm iar scara.",
    "faci": "Aceeași frază în prag, în fiecare seară, la aceeași oră."
   }
  ],
  "eviti": [
   {
    "b": "Mita.",
    "text": "„Dacă dormi, primești ceva” mută atenția de pe rutină pe răsplată: copilul învață să negocieze somnul, nu să adoarmă."
   },
   {
    "b": "Prelungirea rămas-bunului.",
    "text": "Fiecare „încă un pupic” îl învață că plecarea se poate amâna. Un pupic, o frază, ușa."
   },
   {
    "b": "Amenințarea cu întunericul.",
    "text": "„Dacă nu dormi, vine ceva” produce frică, nu somn. Frica ține copilul treaz."
   },
   {
    "b": "Adormitul doar în brațe.",
    "text": "Somnnul din brațe nu se transferă în pat. Treapta se mută: brațele pe scaun, apoi mâna pe umăr, apoi vocea."
   }
  ],
  "mecanisme": [
   {
    "nume": "Rutină previzibilă",
    "sursa": "practică clinică standard",
    "text": "Aceeași ordine, aceeași oră: creierul primește semnalul culcării înainte ca cineva să i-o ceară.",
    "scena": "scena 1 și scena 9"
   },
   {
    "nume": "Co-reglare",
    "sursa": "Bowlby, 1969 · Ainsworth, 1978",
    "text": "Calmul adultului se împrumută. Prezența ta liniștită, pe scaun, nu în pat, e ce adoarme copilul.",
    "scena": "scena 7"
   },
   {
    "nume": "Obiect de tranziție",
    "sursa": "practică clinică standard",
    "text": "Jucăria de veghe ține locul părintelui după ce ușa se închide: prezența nu dispare, se mută.",
    "scena": "scena 5"
   },
   {
    "nume": "Consecvență",
    "sursa": "Lally et al., 2010",
    "text": "Obiceiul se formează prin repetare în context stabil. O seară identică nu schimbă nimic; douăzeci da.",
    "scena": "scena 9"
   }
  ],
  "urmaresti": [
   {
    "b": "Urci scara fără să negociezi.",
    "text": "Ordinea se face fără „încă un pic” la fiecare treaptă."
   },
   {
    "b": "Adoarme în patul lui.",
    "text": "Nu în brațe, nu pe canapea: în pat, cu jucăria de veghe."
   },
   {
    "b": "Ieșirile din pat scad.",
    "text": "De la trei pe seară la una, apoi la niciuna, în două-trei săptămâni."
   }
  ],
  "urmaresti_nota": "Dacă niciunul nu apare în două săptămâni, nu e eșec: e semnalul să schimbi o singură variabilă (ora, lumina, cine pune pijamaua), nu tot ritualul.",
  "nu_merge": [
   {
    "q": "Iese din pat de trei ori",
    "a": "Îl duci înapoi calm, de fiecare dată, cu tot mai puțină implicare. Fără discuție, fără pedeapsă."
   },
   {
    "q": "Plânge la separare",
    "a": "Stai pe scaun, nu în pat, și te retragi un pas la fiecare două seri."
   },
   {
    "q": "Cere apă sau încă o poveste",
    "a": "Un pahar mic, o singură poveste. A doua cerere primește același răspuns calm."
   },
   {
    "q": "Adoarme doar în brațe",
    "a": "Mută treapta: brațele pe scaun, apoi mâna pe umăr, apoi doar vocea din prag."
   },
   {
    "q": "A mers, apoi a regresat",
    "a": "Normal. Regresia e parte din formare. Nu schimbi nimic două seri la rând."
   }
  ],
  "dupa_cinci": [
   {
    "b": "Ții ora fixă și în weekend.",
    "text": "Ora fixă e jumătate din rutină; o excepție de sâmbătă costă trei seri."
   },
   {
    "b": "Lași jucăria de veghe în pat,",
    "text": "nu o mutați dintr-o cameră în alta. Obiectul își pierde puterea dacă e oriunde."
   },
   {
    "b": "Adaugi o treaptă nouă abia după ce primele patru merg singure.",
    "text": "Cinci trepte deodată nu se țin."
   }
  ],
  "tehnici": [
   {
    "nume": "Rutină",
    "unde": "scena 1 și scena 9",
    "ce": "baie, pijama, poveste, pupic, la aceeași oră"
   },
   {
    "nume": "Modelare",
    "unde": "scena 4",
    "ce": "îți faci treptele în fața lui, fără să grăbești"
   },
   {
    "nume": "Obiect de tranziție",
    "unde": "scena 5",
    "ce": "jucăria de veghe, aleasă de el, rămâne în pat"
   },
   {
    "nume": "Co-reglare",
    "unde": "scena 7",
    "ce": "stai pe scaun, nu în pat, și te retragi treptat"
   },
   {
    "nume": "Consecvență",
    "unde": "scena 9",
    "ce": "aceeași frază în prag, în fiecare seară"
   }
  ],
  "pasi": [
   "Citește povestea cu douăzeci de minute **înainte** de culcare, nu în pat.",
   "Fixează ora și ordinea; scrie-le pe o planșă dacă simți nevoia.",
   "Fă treptele în fața lui, fără să grăbești și fără „hai odată”.",
   "Lasă-l să aleagă jucăria de veghe și povestea; restul rămâne al tău.",
   "Stinge lumina mare, apoi veioza, la două minute.",
   "Închide cu aceeași frază: „mâine urcăm iar scara”."
  ],
  "atentie": [
   "**Ecranele cu o oră înainte de culcare** întârzie somnul: lumina puternică ține creierul treaz.",
   "**Somnul de zi prea târziu** mută ora de culcare cu o oră-două, oricât de bună e rutina."
  ],
  "asteptari": [
   "**Două-trei săptămâni** până când rutina merge fără repetiții. Primele seri sunt cele mai grele.",
   "**Regresia e normală** după o schimbare de program, o boală sau o vacanță. Nu se reia de la zero."
  ],
  "sursa": "Surse: Bowlby, 1969 · Ainsworth, 1978 · Lally et al., 2010 (European Journal of Social Psychology)."
 },
 "combo": {
  "mama-baiat": {
   "titluri": [
    "Scara spre lună",
    "Încă un pic!",
    "Luna Veghetoare",
    "Exact ca mama",
    "Jucăria de veghe",
    "Lumina scade",
    "O ieșire",
    "Luna veghează",
    "Mâine repetăm",
    "Dimineața"
   ],
   "scene": [
    [
     "⟦NUME⟧ are ⟦VARSTA⟧ ani și o scară secretă.",
     "Scara nu se vede: sunt patru trepte pe care le știe pe de rost.",
     "Baie, pijama, poveste, pupic.",
     "Cine urcă toate patru ajunge la lună.",
     "⟦NUME⟧ le știe deja pe toate."
    ],
    [
     "Seara, când e ora de culcare, ⟦NUME⟧ mai vrea un pic.",
     "„Încă un pic!\", spune el și iese din pat.",
     "⟦NUME⟧ vrea să se joace cu trenul încă o dată.",
     "Mama nu se supără.",
     "Mama îl ia de mână și îl duce înapoi, încet."
    ]
   ],
   "descriere": "„Povestea lui ⟦NUME⟧”: un băiețel de ⟦VARSTA⟧ ani și o scară secretă care duce spre lună."
  },
  "mama-fata": {
   "titluri": [
    "Scara spre lună",
    "Încă un pic!",
    "Luna Veghetoare",
    "Exact ca mama",
    "Jucăria de veghe",
    "Lumina scade",
    "O ieșire",
    "Luna veghează",
    "Mâine repetăm",
    "Dimineața"
   ],
   "scene": [
    [
     "⟦NUME⟧ are ⟦VARSTA⟧ ani și o scară secretă.",
     "Scara nu se vede: sunt patru trepte pe care le știe pe de rost.",
     "Baie, pijama, poveste, pupic.",
     "Cine urcă toate patru ajunge la lună.",
     "⟦NUME⟧ le știe deja pe toate."
    ],
    [
     "Seara, când e ora de culcare, ⟦NUME⟧ mai vrea un pic.",
     "„Încă un pic!\", spune ea și iese din pat.",
     "⟦NUME⟧ vrea să se joace cu trenul încă o dată.",
     "Mama nu se supără.",
     "Mama o ia de mână și îl duce înapoi, încet."
    ]
   ],
   "descriere": "„Povestea ⟦NUME_GEN⟧”: o fetiță de ⟦VARSTA⟧ ani și o scară secretă care duce spre lună."
  },
  "tata-baiat": {
   "titluri": [
    "Scara spre lună",
    "Încă un pic!",
    "Luna Veghetoare",
    "Exact ca tata",
    "Jucăria de veghe",
    "Lumina scade",
    "O ieșire",
    "Luna veghează",
    "Mâine repetăm",
    "Dimineața"
   ],
   "scene": [
    [
     "⟦NUME⟧ are ⟦VARSTA⟧ ani și o scară secretă.",
     "Scara nu se vede: sunt patru trepte pe care le știe pe de rost.",
     "Baie, pijama, poveste, pupic.",
     "Cine urcă toate patru ajunge la lună.",
     "⟦NUME⟧ le știe deja pe toate."
    ],
    [
     "Seara, când e ora de culcare, ⟦NUME⟧ mai vrea un pic.",
     "„Încă un pic!\", spune el și iese din pat.",
     "⟦NUME⟧ vrea să se joace cu trenul încă o dată.",
     "Tata nu se supără.",
     "Tata îl ia de mână și îl duce înapoi, încet."
    ]
   ],
   "descriere": "„Povestea lui ⟦NUME⟧”: un băiețel de ⟦VARSTA⟧ ani și o scară secretă care duce spre lună."
  },
  "tata-fata": {
   "titluri": [
    "Scara spre lună",
    "Încă un pic!",
    "Luna Veghetoare",
    "Exact ca tata",
    "Jucăria de veghe",
    "Lumina scade",
    "O ieșire",
    "Luna veghează",
    "Mâine repetăm",
    "Dimineața"
   ],
   "scene": [
    [
     "⟦NUME⟧ are ⟦VARSTA⟧ ani și o scară secretă.",
     "Scara nu se vede: sunt patru trepte pe care le știe pe de rost.",
     "Baie, pijama, poveste, pupic.",
     "Cine urcă toate patru ajunge la lună.",
     "⟦NUME⟧ le știe deja pe toate."
    ],
    [
     "Seara, când e ora de culcare, ⟦NUME⟧ mai vrea un pic.",
     "„Încă un pic!\", spune ea și iese din pat.",
     "⟦NUME⟧ vrea să se joace cu trenul încă o dată.",
     "Tata nu se supără.",
     "Tata o ia de mână și îl duce înapoi, încet."
    ]
   ],
   "descriere": "„Povestea ⟦NUME_GEN⟧”: o fetiță de ⟦VARSTA⟧ ani și o scară secretă care duce spre lună."
  }
 }
};
