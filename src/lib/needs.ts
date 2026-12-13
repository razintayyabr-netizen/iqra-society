// Every figure here is copied from the public source it cites. Update the
// figures and the "checked" date together when the sources publish new data.

export type Source = { id: string; title: string; publisher: string; date: string; url: string };

export const SOURCES: Record<string, Source> = {
  unhcr2026: {
    id: 'unhcr2026',
    title: 'UN and partners appeal for USD 710.5 million to meet the critical needs of Rohingya refugees and Bangladeshi host communities',
    publisher: 'UNHCR Operational Data Portal',
    date: '20 May 2026',
    url: 'https://data.unhcr.org/en/documents/details/122526',
  },
  jrp2026: {
    id: 'jrp2026',
    title: 'Rohingya Joint Response Plan (JRP), 2026 priorities',
    publisher: 'UN OCHA, Humanitarian Action',
    date: '2026',
    url: 'https://humanitarianaction.info/plan/1524/article/rohingya-joint-response-plan-jrp-1',
  },
  sg2026: {
    id: 'sg2026',
    title: 'Situation of human rights of Rohingya Muslims and other minorities in Myanmar (A/81/302)',
    publisher: 'Report of the UN Secretary-General',
    date: '3 August 2026',
    url: 'https://iimm.un.org/sites/default/files/2026/09/SG%20report%202026%20Situation%20of%20human%20rights%20of%20Rohingya%20Muslims%20and%20other%20minorities%20in%20Myanmar%20English.pdf',
  },
};

export type Need = { figure: string; label: string; detail: string; source: keyof typeof SOURCES };

export const BANGLADESH_NEEDS: Need[] = [
  {
    figure: '1 million+',
    label: "Rohingya refugees in Cox's Bazar",
    detail: 'Plus around 30,000 on Bhasan Char island. 1,143,096 refugees were registered in 2025.',
    source: 'jrp2026',
  },
  {
    figure: '190,000+',
    label: 'children left without education in 2025',
    detail: 'Closures affected 43% of learning facilities in the camps.',
    source: 'jrp2026',
  },
  {
    figure: '35%',
    label: 'of refugee households are food insecure',
    detail: 'Food assistance moved to vulnerability-based prioritisation from 1 January 2026.',
    source: 'jrp2026',
  },
  {
    figure: '35%',
    label: 'of households reported no income in 2025',
    detail: 'Refugees have very few legal ways to earn a living, so families depend on aid.',
    source: 'jrp2026',
  },
  {
    figure: '130,000',
    label: 'new arrivals from Myanmar in 2025',
    detail: 'An estimated 35,000 more were expected to arrive in 2026.',
    source: 'jrp2026',
  },
  {
    figure: '26% less',
    label: 'funding requested in 2026 than in 2025',
    detail: 'The USD 710.5 million appeal covers only the minimum needed to sustain life-saving aid for up to 1.56 million people.',
    source: 'unhcr2026',
  },
];

export const MYANMAR_NEEDS: Need[] = [
  {
    figure: '225,000',
    label: 'Rohingya living in confined camps',
    detail: 'Arakan State hosts about 500,000 internally displaced people in total.',
    source: 'sg2026',
  },
  {
    figure: '519,200+',
    label: 'people in Arakan State remain stateless',
    detail: 'Most of them are Rohingya, still denied citizenship in the land of their birth.',
    source: 'sg2026',
  },
  {
    figure: '80%+',
    label: 'estimated poverty rate',
    detail: 'More than one third of households are food insecure. Child nutrition reached extremely severe levels in Buthidaung and critical levels in Maungdaw (Nov 2025 to May 2026).',
    source: 'sg2026',
  },
  {
    figure: 'Collapsed',
    label: 'health system in Arakan State',
    detail: 'Clinics face acute shortages of medicines, supplies and trained staff.',
    source: 'sg2026',
  },
  {
    figure: 'Excluded',
    label: 'from accredited education',
    detail: 'Rohingya youth are largely shut out of recognised schooling pathways.',
    source: 'sg2026',
  },
  {
    figure: 'Since 2024',
    label: 'repeated phone and internet shutdowns',
    detail: 'Blockades, movement restrictions and limited humanitarian access make it hard for help to arrive.',
    source: 'sg2026',
  },
];

export const NEEDS_CHECKED = 'December 2026';
