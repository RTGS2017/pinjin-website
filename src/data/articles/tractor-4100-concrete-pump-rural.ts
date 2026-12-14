import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'tractor-4100-concrete-pump-rural',
  title: L(
    'Tractor Concrete Pump 4100 for Rural Roads and Village Houses',
    '拖拉机带动4100混凝土泵：乡村道路和村宅',
  ),
  seoTitle: L(
    'Tractor-Driven 4100 for a Village House Without a Grid',
    '没有电网的村宅用拖拉机带动4100',
  ),
  description: L(
    'The Xingtai tractor-driven 4100 is 40 kW, 6–12 m³/h, 15 MPa, 40–100 m horizontal and 15–45 m vertical. It needs a tractor. The 17 kW rural diesel pump is a different row.',
    '邢台的拖拉机带动4100是40 kW、6–12 m³/h、15 MPa、水平40–100 m、垂直15–45 m。它要配拖拉机。17 kW农村柴油泵是另一行。',
  ),
  category: 'application-solutions',
  date: '2026-09-10',
  dateModified: '2026-10-16',
  keywords: ['tractor concrete pump', '4100 concrete pump', 'rural house concrete pump'],
  primaryKeyword: 'tractor 4100 concrete pump',
  relatedProductSlugs: ['tractor-4100-concrete-pump', 'rural-diesel-concrete-pump', 'diesel-30-concrete-pump'],
  relatedArticleSlugs: ['diesel-concrete-pump-no-electricity', 'electric-15-concrete-pump-applications'],
  relatedPaths: [
    { href: '/products/tractor-4100-concrete-pump', label: L('Tractor 4100 product page', '拖拉机4100产品页') },
    { href: '/products/rural-diesel-concrete-pump', label: L('Rural diesel pump', '农村柴油泵') },
    { href: '/contact', label: L('Say whether a tractor is on site', '说明现场有没有拖拉机') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'The tractor-driven 4100 is a rural trailer pump powered by the tractor: 40 kW, 6–12 m³/h, 15 MPa, hopper 0.25 m³, and 1300 kg.',
      '拖拉机带动4100是由拖拉机提供动力的农村拖泵：40 kW、6–12 m³/h、15 MPa、料斗0.25 m³、1300 kg。',
    ),
    who: L(
      'Village-house builders who have a tractor and a pour inside 40–100 m horizontal and 15–45 m vertical.',
      '有拖拉机、浇筑范围在水平40–100 m、垂直15–45 m以内的村宅施工方。',
    ),
    factors: [
      L('Slump on this row is 180–220 mm', '这一行坍落度是180–220 mm'),
      L('Aggregate is 1–3 cm', '骨料是1–3 cm'),
      L('It is not the 17 kW self-powered rural diesel', '它不是17 kW自带柴油机的农村泵'),
    ],
    relatedModels: ['tractor-4100-concrete-pump', 'rural-diesel-concrete-pump'],
  },
  content: [
    {
      heading: L('The tractor is the power source', '动力来自拖拉机'),
      paragraphs: [
        L(
          'Hebei Pinjin Machinery lists the tractor-driven 4100 for rural houses in Xingtai. The row is 40 kW, 6–12 m³/h, 15 MPa, conveying distance 40–100 m horizontal / 15–45 m vertical, aggregate 1–3 cm, hopper 0.25 m³, slump 180–220 mm, size 2900 × 1000 × 1350 mm, and 1300 kg.',
          '河北品锦机械在邢台把拖拉机带动4100列给农村房屋。这一行是40 kW、6–12 m³/h、15 MPa、输送距离水平40–100 m / 垂直15–45 m、骨料1–3 cm、料斗0.25 m³、坍落度180–220 mm、外形2900 × 1000 × 1350 mm、1300 kg。',
        ),
        L(
          'The pump does not carry its own 17 kW diesel engine. The inquiry should say that a tractor will drive it.',
          '这台泵不自带17 kW柴油机。询价里应写明由拖拉机带动。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-construction-machinery-factory-loading.webp',
        alt: L(
          'Rural machinery prepared for loading at the Pinjin factory in Xingtai',
          '品锦邢台工厂准备装车的农村机械',
        ),
      },
    },
    {
      heading: L('The self-powered rural diesel is the neighbour, not the twin', '自带动力的农村柴油泵是邻居，不是双胞胎'),
      paragraphs: [
        L(
          'The rural diesel concrete pump is 17 kW, 5–8 m³/h, 15 MPa, 30–50 m horizontal / 10–30 m vertical, hopper 0.2 m³, and 800 kg. It is lighter and shorter than the 4100. Choose it when there is no tractor and the pour fits the shorter cells.',
          '农村柴油混凝土泵是17 kW、5–8 m³/h、15 MPa、水平30–50 m / 垂直10–30 m、料斗0.2 m³、800 kg。它比4100更轻、距离更短。没有拖拉机、浇筑又落在更短的格子里时，选它。',
        ),
        L(
          'If the vertical rise is above 45 m, neither rural row covers it. Open a larger diesel row, such as Diesel 30 at 180 m vertical, and check the stone and the road that must carry 2000 kg.',
          '垂直高度超过45 m时，两条农村行都盖不住。去看更大的柴油行，例如柴油30型的垂直180 m，并核对石子和能不能走2000 kg的路。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Does the 4100 include a diesel engine?', '4100自带柴油机吗？'),
      answer: L(
        'The published row is tractor-driven at 40 kW. The separate rural diesel pump is the 17 kW machine.',
        '公布的这一行是拖拉机带动、40 kW。单独的农村柴油泵才是17 kW那台。',
      ),
    },
    {
      question: L('What slump does the 4100 row allow?', '4100这一行允许的坍落度是多少？'),
      answer: L(
        'The catalogue cell is 180–220 mm. Mixes outside that cell need a different row or a factory check.',
        '目录格子是180–220 mm。落在这个格子外面的拌合料要换一行，或让工厂核对。',
      ),
    },
  ],
};
