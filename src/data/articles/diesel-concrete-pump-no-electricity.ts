import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'diesel-concrete-pump-no-electricity',
  title: L(
    'Diesel Concrete Pump for Sites Without Electricity',
    '无电工地用柴油混凝土泵',
  ),
  seoTitle: L(
    'Diesel Concrete Pump When the Site Has No Three-Phase Power',
    '没有三相电时怎么选柴油混凝土泵',
  ),
  description: L(
    'Without site power, start from the Xingtai diesel rows: the rural 17 kW pump, the tractor-driven 4100, or Diesel 30 at 56 kW. Do not substitute an electric motor row.',
    '工地没有电源时，从邢台的柴油行里选：农村17 kW、拖拉机带动4100，或56 kW的柴油30型。不要用电动那一行代替。',
  ),
  category: 'application-solutions',
  date: '2026-08-28',
  dateModified: '2026-10-16',
  keywords: ['diesel concrete pump', 'concrete pump without electricity', 'rural diesel concrete pump'],
  primaryKeyword: 'diesel concrete pump no electricity',
  relatedProductSlugs: ['rural-diesel-concrete-pump', 'tractor-4100-concrete-pump', 'diesel-30-concrete-pump'],
  relatedArticleSlugs: ['tractor-4100-concrete-pump-rural', 'electric-15-concrete-pump-applications'],
  relatedPaths: [
    { href: '/products/diesel-concrete-pumps', label: L('Diesel concrete pumps', '柴油混凝土泵') },
    { href: '/products/rural-diesel-concrete-pump', label: L('Rural diesel pump', '农村柴油泵') },
    { href: '/contact', label: L('Send the no-grid note to Xingtai', '把无电说明发给邢台') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'A site without three-phase power has to use a diesel or tractor-driven row. The rural pump is 17 kW and 5–8 m³/h; Diesel 30 is 4105 / 56 kW and 15 m³/h.',
      '没有三相电的工地要走柴油或拖拉机带动那一行。农村泵是17 kW、5–8 m³/h；柴油30型是4105 / 56 kW、15 m³/h。',
    ),
    who: L(
      'Contractors whose site cannot feed an electric motor and who need a trailer pump, not a spraying machine.',
      '工地供不上电机、需要拖式泵而不是喷涂机的承包商。',
    ),
    factors: [
      L('Rural row: 17 kW diesel, 15 MPa, 800 kg', '农村行：17 kW柴油、15 MPa、800 kg'),
      L('Diesel 30: 56 kW, 20 MPa, 2000 kg', '柴油30型：56 kW、20 MPa、2000 kg'),
      L('Electric rows are a different power source', '电动行是另一种动力'),
    ],
    relatedModels: ['rural-diesel-concrete-pump', 'diesel-30-concrete-pump', 'tractor-4100-concrete-pump'],
  },
  content: [
    {
      heading: L('Pick the power source before the output', '先定动力，再看输送量'),
      paragraphs: [
        L(
          'Electric 15 and Electric 20 need a motor supply. If the site has no stable grid, those rows are the wrong family even when the output number looks close. Hebei Pinjin Machinery lists separate diesel machines in Xingtai for that case.',
          '电动15型和电动20型都要电机供电。工地没有稳定电网时，即使输送量数字接近，也不该停在电动那一家。河北品锦机械在邢台为这种情况单列了柴油机。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-construction-machinery-factory-loading.webp',
        alt: L(
          'Construction machinery loading at the Hebei Pinjin Machinery factory in Xingtai',
          '河北品锦机械邢台工厂的工程机械装车',
        ),
        caption: L(
          'Factory loading in Xingtai. Confirm the diesel nameplate on the row you inquire, not from this loading photo.',
          '邢台工厂装车。询价时以你点名的柴油铭牌为准，不以这张装车照片代替。',
        ),
      },
    },
    {
      heading: L('Three no-grid rows, three different jobs', '三条无电行，三种活'),
      paragraphs: [
        L(
          'The rural diesel pump is the compact house row: 17 kW diesel, 5–8 m³/h, 15 MPa, 30–50 m horizontal / 10–30 m vertical, aggregate 1–3 cm, hopper 0.2 m³, and 800 kg.',
          '农村柴油泵是紧凑的房屋行：17 kW柴油机、5–8 m³/h、15 MPa、水平30–50 m / 垂直10–30 m、骨料1–3 cm、料斗0.2 m³、800 kg。',
        ),
        L(
          'The tractor-driven 4100 uses a tractor for power: 40 kW, 6–12 m³/h, 15 MPa, 40–100 m horizontal / 15–45 m vertical, hopper 0.25 m³, and 1300 kg. It is not the same machine as the 17 kW rural pump.',
          '拖拉机带动4100由拖拉机提供动力：40 kW、6–12 m³/h、15 MPa、水平40–100 m / 垂直15–45 m、料斗0.25 m³、1300 kg。它和17 kW农村泵不是同一台。',
        ),
        L(
          'Diesel 30 steps up for a larger pour without grid power: 4105 diesel at 56 kW, 15 m³/h, 20 MPa, 60 m horizontal / 180 m vertical, aggregate 3 cm and below, hopper 0.3 m³, and 2000 kg.',
          '柴油30型用于没有电网、浇筑量更大的场合：4105柴油机56 kW、15 m³/h、20 MPa、水平60 m / 垂直180 m、骨料3 cm及以下、料斗0.3 m³、2000 kg。',
        ),
      ],
    },
    {
      heading: L('What to write in the inquiry', '询价里要写什么'),
      paragraphs: [
        L(
          'Write “no grid”, the largest stone, and the horizontal and vertical pipe you measured. Ask for one named row. A diesel spraying machine is a separate product and does not inherit these pump distances.',
          '写上「无电网」、最大石子，以及你量到的水平管和垂直管。只问一个点名的型号。柴油喷涂机是另一类产品，不继承这些泵的距离。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Can an Electric 15 run a site that has no power?', '没有电的工地能用电动15型吗？'),
      answer: L(
        'No. The Electric 15 row is a 15 kW motor pump. Use a diesel or tractor-driven row when the site cannot supply that motor.',
        '不能。电动15型是15 kW电机泵。工地供不上这台电机时，用柴油或拖拉机带动那一行。',
      ),
    },
    {
      question: L('Is the rural 17 kW pump the same as Diesel 30?', '农村17 kW泵和柴油30型是同一台吗？'),
      answer: L(
        'No. The rural pump is 5–8 m³/h and 800 kg. Diesel 30 is 15 m³/h, 56 kW, and 2000 kg.',
        '不是。农村泵是5–8 m³/h、800 kg。柴油30型是15 m³/h、56 kW、2000 kg。',
      ),
    },
  ],
};
