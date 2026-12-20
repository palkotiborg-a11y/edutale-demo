/* EduTale — cele 13 teme din catalogul de teme (kb/teme/00-catalog-teme.md).
   În prototip, tema schimbă paleta (accent + foile colorate), emblema decorului și
   misiunea afișată; povestea și ilustrațiile rămân cele ale temei „Micii Supereroi”
   (singura ilustrată în lotul de producție). Vezi nota din fluxul paginii. */
window.__EDUTALE_TEME = [
  {
    slug: 'micii-supereroi', nume: 'Micii Supereroi',
    decor: 'pelerină, mască, orașul luminat noaptea',
    misiune: 'fiecare pas mic e o faptă de erou.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z"/></svg>',
    tokens: { '--accent': '#C2404A', '--accent-2': '#A83641', '--butter': '#F6E3B4', '--butter-edge': '#DFC48A', '--sage': '#CFE0C9', '--sage-edge': '#A8C5A0', '--sky': '#CFE3EE', '--sky-edge': '#A6C6D8' }
  },
  {
    slug: 'lumea-dino', nume: 'Lumea Dino',
    decor: 'dinozauri colorați, ouă, ferigi din junglă',
    misiune: 'trop-trop! Puiul de dinozaur învață pas cu pas.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 13.2c-2.5-2-5-1.5-6 .8-1 2.2.6 4.7 3.2 5.2 1.5.3 1.9 1.5 2.8 1.5s1.3-1.2 2.8-1.5c2.6-.5 4.2-3 3.2-5.2-1-2.3-3.5-2.8-6-.8z"/><path d="M6.8 9.6c0-1.6.8-2.6 1.6-2.6s1.5 1 1.5 2.6M11.3 7c0-1.8.8-3 1.7-3s1.5 1.2 1.5 3M15.6 9.4c.2-1.5 1-2.4 1.8-2.3s1.2 1.2.9 2.6"/></svg>',
    tokens: { '--accent': '#237347', '--accent-2': '#1B5C39', '--butter': '#F8DDB0', '--butter-edge': '#E0B878', '--sage': '#CFE3B4', '--sage-edge': '#A6C98A', '--sky': '#CDE7EA', '--sky-edge': '#9EC9CF' }
  },
  {
    slug: 'mica-galaxie', nume: 'Mica Galaxie',
    decor: 'rachetă, planete cu inel, stele',
    misiune: 'numărătoarea inversă spre odihnă: 3, 2, 1…',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="5"/><path d="M3.2 15.8c-1.3-2 .8-4.4 4.7-5.4m8.2-1.8c3.9-1 6.3.3 4.7 2.6-1 1.4-3 2.7-5.6 3.6"/><path d="M18.5 3.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>',
    tokens: { '--accent': '#5344B0', '--accent-2': '#40348F', '--butter': '#F7E5A8', '--butter-edge': '#DDC36E', '--sage': '#D6D4F2', '--sage-edge': '#ADA8DA', '--sky': '#D4DDF5', '--sky-edge': '#A8B8DE' }
  },
  {
    slug: 'echipa-salvatorilor', nume: 'Echipa Salvatorilor',
    decor: 'cască, furtun, autospeciala roșie',
    misiune: 'echipa se pregătește: fiecare pas contează.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 15a7 7 0 0 1 14 0"/><path d="M3.5 15h17M8 15v4h8v-4M12 8V4.5h3.2"/><path d="M10 19h4"/></svg>',
    tokens: { '--accent': '#B3261E', '--accent-2': '#8F1D17', '--butter': '#F9E2A6', '--butter-edge': '#E2BF6F', '--sage': '#D7E0DC', '--sage-edge': '#B0BFB8', '--sky': '#CDE4F1', '--sky-edge': '#9EC4D8' }
  },
  {
    slug: 'norul-de-sus', nume: 'Norul de Sus',
    decor: 'avion cu elice, nori pufoși, turnul de control',
    misiune: 'checklist-ul pilotului, apoi aterizare lină.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17.5a4 4 0 0 1-.5-7.9 6 6 0 0 1 11.4 1.5A3.4 3.4 0 0 1 17.4 17.5z"/><path d="M8.5 21h7"/></svg>',
    tokens: { '--accent': '#2B6CB0', '--accent-2': '#1F548C', '--butter': '#F9E7B0', '--butter-edge': '#E2C679', '--sage': '#D6EBDD', '--sage-edge': '#ADD0BB', '--sky': '#D3E8F7', '--sky-edge': '#A6CBE3' }
  },
  {
    slug: 'castelul-curcubeu', nume: 'Castelul Curcubeu',
    decor: 'castel cu turnulețe, coroană, flori',
    misiune: 'cu „te rog” și „mulțumesc”, ordinea e vraja castelului.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 17l-1-9 5 4 4-7 4 7 5-4-1 9z"/><path d="M4 20h16"/></svg>',
    tokens: { '--accent': '#7B3FA0', '--accent-2': '#602E80', '--butter': '#F8E6B0', '--butter-edge': '#E0C77A', '--sage': '#FAD9E0', '--sage-edge': '#E2B0BC', '--sky': '#E6DAF5', '--sky-edge': '#C1AEDD' }
  },
  {
    slug: 'casuta-pufoasa', nume: 'Căsuța Pufoasă',
    decor: 'cățel, pisică, păturică și coșuleț',
    misiune: 'îngrijim prietenul blănos, cu blândețe și rutină.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="6.5" cy="10.5" r="1.7"/><circle cx="10.7" cy="6.8" r="1.7"/><circle cx="15.3" cy="6.8" r="1.7"/><circle cx="19" cy="10.5" r="1.7"/><path d="M12 13c-2.6 0-5.2 2.3-5.2 4.5 0 1.6 1.3 2.5 2.8 2.2 1.6-.3 3.2-.3 4.8 0 1.5.3 2.8-.6 2.8-2.2 0-2.2-2.6-4.5-5.2-4.5z"/></svg>',
    tokens: { '--accent': '#8A5A2B', '--accent-2': '#6E4620', '--butter': '#F9E9C9', '--butter-edge': '#E3C999', '--sage': '#D8E8D2', '--sage-edge': '#B0CBA6', '--sky': '#D9E7F1', '--sky-edge': '#B0CADC' }
  },
  {
    slug: 'tara-de-sub-valuri', nume: 'Țara de sub Valuri',
    decor: 'corali, pești colorați, bule și recif',
    misiune: 'valurile line aduc liniștea.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 9c2-2 4.2-2 6.3 0s4.2 2 6.3 0 4.2-2 6.4 0"/><path d="M2.5 14c2-2 4.2-2 6.3 0s4.2 2 6.3 0 4.2-2 6.4 0"/><circle cx="17" cy="19" r="2"/><circle cx="8" cy="19.5" r="1.2"/></svg>',
    tokens: { '--accent': '#0F6E78', '--accent-2': '#0B555D', '--butter': '#F9E7BC', '--butter-edge': '#E0C786', '--sage': '#CDEBDD', '--sage-edge': '#9FD0BD', '--sky': '#CBE8F2', '--sky-edge': '#9CCADB' }
  },
  {
    slug: 'garajul-vesel', nume: 'Garajul Vesel',
    decor: 'mașini zâmbitoare, semafor, garaj',
    misiune: 'la final de zi, fiecare mașină se parchează la locul ei.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 15.5v-4l2.2-3.9a2 2 0 0 1 1.7-1h10.2a2 2 0 0 1 1.7 1L21 11.5v4z"/><circle cx="7.5" cy="16.5" r="1.9"/><circle cx="16.5" cy="16.5" r="1.9"/><path d="M3 12h18M9.5 10.5h5"/></svg>',
    tokens: { '--accent': '#2456A6', '--accent-2': '#1B4282', '--butter': '#FAE49C', '--butter-edge': '#E3C35F', '--sage': '#D9DED8', '--sage-edge': '#B4BDB2', '--sky': '#D2DEEE', '--sky-edge': '#A8BDD6' }
  },
  {
    slug: 'lumea-cu-sclipici', nume: 'Lumea cu Sclipici',
    decor: 'zână cu baghetă, sclipici, flori uriașe',
    misiune: 'vraja merge doar dacă o faci tu, pas cu pas.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 20L15 9M13.5 7.5l3 3"/><path d="M17 3l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/><path d="M6 4.5l.6 1.7 1.7.6-1.7.6L6 9.1l-.6-1.7-1.7-.6 1.7-.6z"/></svg>',
    tokens: { '--accent': '#A0357E', '--accent-2': '#802663', '--butter': '#FAE9B5', '--butter-edge': '#E3C97E', '--sage': '#D4EEDD', '--sage-edge': '#AAD4BC', '--sky': '#F3D6EC', '--sky-edge': '#D9AFCF' }
  },
  {
    slug: 'atelierul-robo', nume: 'Atelierul Robo',
    decor: 'roboțel prietenos, butoane, circuite',
    misiune: 'programul blând, executat pas cu pas.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="8" width="14" height="11" rx="3"/><circle cx="9.5" cy="13" r="1.2"/><circle cx="14.5" cy="13" r="1.2"/><path d="M9.5 16.2h5M12 8V4.5M3 12v3M21 12v3"/><circle cx="12" cy="4" r=".8"/></svg>',
    tokens: { '--accent': '#A64A07', '--accent-2': '#853A05', '--butter': '#FADDAE', '--butter-edge': '#E2B978', '--sage': '#DDE2E8', '--sage-edge': '#B8C1CC', '--sky': '#CFE0F5', '--sky-edge': '#A3C0E0' }
  },
  {
    slug: 'curtea-fermecata', nume: 'Curtea Fermecată',
    decor: 'tractor, hambar, animale și grâu',
    misiune: 'la fermă, fiecare are rutina lui.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 21v-9"/><path d="M12 14c-5 0-7.5-3-8-8 5 .5 8 3 8 8z"/><path d="M12 12c.7-4 3.2-6.3 7.5-6.8-.4 4.6-2.8 6.8-7.5 6.8z"/></svg>',
    tokens: { '--accent': '#9A3B22', '--accent-2': '#7B2D19', '--butter': '#F9E2A0', '--butter-edge': '#E1C264', '--sage': '#D3E6BD', '--sage-edge': '#ABC98D', '--sky': '#D5E6F2', '--sky-edge': '#AAC7DA' }
  },
  {
    slug: 'insula-comoara', nume: 'Insula Comoara',
    decor: 'corabie, hartă, busolă și palmieri',
    misiune: 'echipajul urmează harta până la X-ul somnului.',
    emblema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
    tokens: { '--accent': '#A32C5A', '--accent-2': '#822146', '--butter': '#F8E3A6', '--butter-edge': '#DFC273', '--sage': '#D5E8C2', '--sage-edge': '#AECB94', '--sky': '#EFE1C6', '--sky-edge': '#D2BE98' }
  }
];
