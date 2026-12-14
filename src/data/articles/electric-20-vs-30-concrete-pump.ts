import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'electric-20-vs-30-concrete-pump',
  title: L(
    'Electric 20 vs Electric 30 Concrete Pump: Hopper, Pressure and Catalogue Distance',
    '电动20型与电动30型：料斗、压力和目录距离',
  ),
  seoTitle: L(
    'Electric 20 vs Electric 30: Different Pressure and Distance',
    '电动20型对比电动30型：压力和距离不同',
  ),
  description: L(
    'Electric 20 is 22 kW, 8–10 m³/h, 10 MPa and 120 m / 40 m. Electric 30 is 30 kW, 12–15 m³/h, 20 MPa, with fine stone at 60 m / 180 m. Same factory, different rows.',
    '电动20型是22 kW、8–10 m³/h、10 MPa、120 m / 40 m。电动30型是30 kW、12–15 m³/h、20 MPa，细石为60 m / 180 m。同一工厂，两行不同。',
  ),
  category: 'product-guide',
  date: '2026-09-05',
  dateModified: '2026-10-16',
  keywords: ['electric 20 vs electric 30', 'electric 20 concrete pump', 'electric 30 concrete pump'],
  primaryKeyword: 'electric 20 vs electric 30 concrete pump',
  relatedProductSlugs: ['electric-20-concrete-pump', 'electric-30-concrete-pump', 'electric-15-concrete-pump'],
  relatedArticleSlugs: ['electric-15-concrete-pump-applications', 'concrete-pump-pipe-dn-selection'],
  relatedPaths: [
    { href: '/products/electric-20-concrete-pump', label: L('Electric 20 product page', '电动20型产品页') },
    { href: '/products/electric-30-concrete-pump', label: L('Electric 30 product page', '电动30型产品页') },
    { href: '/contact', label: L('Inquire with both measurements', '带上两组尺寸询价') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'Electric 20 and Electric 30 are separate Xingtai rows. The 20 is a lower-pressure, longer-horizontal compact trailer pump. The 30 raises output, pressure, and the fine-stone vertical cell.',
      '电动20型和电动30型是邢台的两行。20型压力更低、水平更长，是紧凑拖泵。30型提高了输送量、压力和细石垂直格。',
    ),
    who: L(
      'Buyers choosing between the 22 kW row and the 30 kW row for a building line that already has power.',
      '工地已有电源、要在22 kW和30 kW两行之间选择的买家。',
    ),
    factors: [
      L('Electric 20 hopper 0.25 m³, weight 900 kg, pipe 80 mm', '电动20型料斗0.25 m³、900 kg、管径80 mm'),
      L('Electric 30 hopper 0.3 m³, weight 1200 kg, aggregate ≤ 3 cm', '电动30型料斗0.3 m³、1200 kg、骨料≤3 cm'),
      L('Output bands do not overlap: 8–10 vs 12–15 m³/h', '输送量不重叠：8–10 对 12–15 m³/h'),
    ],
    relatedModels: ['electric-20-concrete-pump', 'electric-30-concrete-pump'],
  },
  content: [
    {
      heading: L('Read the two rows side by side', '把两行并排来读'),
      paragraphs: [
        L(
          'Hebei Pinjin Machinery lists both machines in Xingtai. Electric 20: 22 kW, 8–10 m³/h, 10 MPa, hopper 0.25 m³, 120 m horizontal / 40 m vertical, pipe 80 mm, aggregate 1–2 cm, 2800 × 1300 × 1500 mm, 900 kg.',
          '河北品锦机械在邢台同时列出这两台。电动20型：22 kW、8–10 m³/h、10 MPa、料斗0.25 m³、水平120 m / 垂直40 m、管径80 mm、骨料1–2 cm、2800 × 1300 × 1500 mm、900 kg。',
        ),
        L(
          'Electric 30: 30 kW, 12–15 m³/h, 20 MPa, hopper 0.3 m³, fine stone 60 m horizontal / 180 m vertical, aggregate-13 distance 20 m / 60 m, aggregate ≤ 3 cm, 3300 × 1500 × 1500 mm, 1200 kg.',
          '电动30型：30 kW、12–15 m³/h、20 MPa、料斗0.3 m³、细石水平60 m / 垂直180 m、13骨料距离20 m / 60 m、骨料≤3 cm、3300 × 1500 × 1500 mm、1200 kg。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-concrete-pump-manufacturing.webp',
        alt: L(
          'Hebei Pinjin Machinery concrete pump shop in Xingtai',
          '河北品锦机械邢台混凝土泵车间',
        ),
      },
    },
    {
      heading: L('The horizontal winner is not the vertical winner', '水平更长的那台，垂直不一定更高'),
      paragraphs: [
        L(
          'Electric 20 publishes the longer horizontal cell, 120 m, and the shorter vertical cell, 40 m. Electric 30 publishes 60 m horizontal and 180 m vertical on fine stone. A tall secondary structure with a short yard can fit the 30 even though its horizontal number is smaller.',
          '电动20型公布的水平格更长，是120 m，垂直格更短，是40 m。电动30型细石是水平60 m、垂直180 m。院子短、竖向高的二次结构，可能更靠近30型，尽管它的水平数字更小。',
        ),
        L(
          'Pressure is also a different cell: 10 MPa on the 20, 20 MPa on the 30. Do not copy one into the other.',
          '压力也是不同的格子：20型是10 MPa，30型是20 MPa。不要把一个抄到另一个上。',
        ),
      ],
    },
    {
      heading: L('Pipe and stone stay on their own row', '管子和石子各归各的行'),
      paragraphs: [
        L(
          'Electric 20 prints an 80 mm pipe and 1–2 cm aggregate. Electric 30 prints aggregate up to 3 cm and a separate, shorter distance once the stone is the 13 mm grade. If the mix is coarser than 1–2 cm, the Electric 20 row is the wrong place to start.',
          '电动20型印的是80 mm管和1–2 cm骨料。电动30型印的骨料到3 cm，一旦石子到13 mm这一档，距离是另一组更短的数字。拌合料粗于1–2 cm时，不该从电动20型起步。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Do both pumps move 8–10 m³/h?', '两台都是8–10 m³/h吗？'),
      answer: L(
        'Only Electric 20 lists 8–10 m³/h. Electric 30 lists 12–15 m³/h.',
        '只有电动20型是8–10 m³/h。电动30型是12–15 m³/h。',
      ),
    },
    {
      question: L('Is the 900 kg machine the Electric 30?', '900 kg那台是电动30型吗？'),
      answer: L(
        'No. 900 kg is Electric 20. Electric 30 lists 1200 kg.',
        '不是。900 kg是电动20型。电动30型是1200 kg。',
      ),
    },
  ],
};
