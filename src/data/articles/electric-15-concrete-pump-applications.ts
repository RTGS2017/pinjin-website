import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'electric-15-concrete-pump-applications',
  title: L(
    'Electric 15 Concrete Pump for Small Building Sites',
    '电动15型混凝土泵：小型建筑与二次结构怎么选',
  ),
  seoTitle: L(
    'Electric 15 Concrete Pump for 2–3 Floor Houses',
    '电动15型：2–3层与二次结构',
  ),
  description: L(
    'Hebei Pinjin Machinery lists the Electric 15 in Xingtai as 15 kW, 8–10 m³/h, 15–20 m vertical and 60–80 m horizontal. Use that row for short secondary-structure lines, not for a high-rise.',
    '河北品锦机械在邢台把电动15型列为15 kW、8–10 m³/h、垂直15–20 m、水平60–80 m。它对照的是短距离二次结构，不是高层。',
  ),
  category: 'product-guide',
  date: '2026-08-26',
  dateModified: '2026-10-16',
  keywords: ['electric 15 concrete pump', 'small building concrete pump', 'secondary structure concrete pump'],
  primaryKeyword: 'electric 15 concrete pump',
  relatedProductSlugs: ['electric-15-concrete-pump', 'electric-20-concrete-pump', 'electric-10-series-concrete-pump'],
  relatedArticleSlugs: ['electric-20-vs-30-concrete-pump', 'concrete-pump-pipe-dn-selection'],
  relatedPaths: [
    { href: '/products/electric-15-concrete-pump', label: L('Electric 15 product page', '电动15型产品页') },
    { href: '/products/electric-concrete-pumps', label: L('Electric concrete pumps', '电动混凝土泵') },
    { href: '/contact', label: L('Ask Xingtai for this row', '按这一行向邢台询价') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'The Electric 15 row is a 15 kW compact pump: 8–10 m³/h, 15–20 m vertical, 60–80 m horizontal, aggregate 1–3 cm, pipe 100–125 mm, and 450 kg.',
      '电动15型这一行是15 kW紧凑泵：8–10 m³/h、垂直15–20 m、水平60–80 m、骨料1–3 cm、管径100–125 mm、整机450 kg。',
    ),
    who: L(
      'Buyers placing concrete on a 2–3 floor house or a short secondary-structure line who already have site power.',
      '已有工地电源、要给2–3层房屋或短距离二次结构布料的买家。',
    ),
    factors: [
      L('15 kW motor and 450 kg total weight', '电机15 kW，整机450 kg'),
      L('Vertical limit on the row is 15–20 m', '目录垂直高度是15–20 m'),
      L('Aggregate on this row is 1–3 cm', '这一行骨料是1–3 cm'),
    ],
    relatedModels: ['electric-15-concrete-pump', 'electric-20-concrete-pump'],
  },
  content: [
    {
      heading: L('What the Xingtai row actually lists', '邢台这一行写了什么'),
      paragraphs: [
        L(
          'Hebei Pinjin Machinery builds the Electric 15 in Xingtai. The published row is 15 kW, theoretical output 8–10 m³/h, vertical delivery 15–20 m, horizontal delivery 60–80 m, aggregate 1–3 cm, delivery pipe 100–125 mm, size 1900 × 900 × 1200 mm, and total weight 450 kg.',
          '河北品锦机械在邢台生产电动15型。已公布的一行是：15 kW、理论输送量8–10 m³/h、垂直15–20 m、水平60–80 m、骨料1–3 cm、输送管100–125 mm、外形1900 × 900 × 1200 mm、整机450 kg。',
        ),
        L(
          'Those figures are the selection limits. A floor count, a photo of another machine, or a marketplace average does not add metres to this row.',
          '选型以这些数字为界。楼层数、别的机器的照片，或市场上的平均口径，都不会给这一行加米数。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-concrete-pump-manufacturing.webp',
        alt: L(
          'Trailer concrete pump assembly at the Hebei Pinjin Machinery factory in Xingtai',
          '河北品锦机械邢台工厂的拖式混凝土泵装配',
        ),
        caption: L(
          'Xingtai factory assembly. The Electric 15 nameplate is the catalogue row, not this wide shop photo.',
          '邢台工厂装配现场。电动15型的铭牌以目录那一行为准，不以这张车间全景代替。',
        ),
      },
    },
    {
      heading: L('Where 15–20 m vertical is enough', '垂直15–20 m够用的场合'),
      paragraphs: [
        L(
          'A low house or a secondary-structure pour that stays inside 15–20 m vertical and 60–80 m horizontal can be checked against this row. The pump needs site power for the 15 kW motor. It is not a diesel set and it is not a spraying machine.',
          '低层房屋或二次结构，只要垂直落在15–20 m、水平落在60–80 m以内，就可以对照这一行。15 kW电机需要工地电源。它不是柴油机组，也不是喷涂机。',
        ),
      ],
    },
    {
      heading: L('When to leave this row', '什么时候不要停在这一行'),
      paragraphs: [
        L(
          'Electric 20, built in the same factory, is a different row: 22 kW, the same 8–10 m³/h band, 10 MPa, 120 m horizontal / 40 m vertical, 80 mm pipe, aggregate 1–2 cm, and 900 kg. If the measured vertical rise is above 20 m, open Electric 20 or a higher row instead of stretching the Electric 15 numbers.',
          '同一工厂的电动20型是另一行：22 kW、同样是8–10 m³/h这一档、10 MPa、水平120 m / 垂直40 m、管径80 mm、骨料1–2 cm、900 kg。量到的垂直高度超过20 m时，去看电动20型或更高的一行，不要把电动15型的数字拉长。',
        ),
        L(
          'Send Xingtai the measured horizontal and vertical pipe, the largest stone, and whether the site has power. The quote follows the row you name.',
          '把量到的水平管、垂直管、最大石子，以及工地有没有电，发给邢台。报价按你点名的那一行。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Is the Electric 15 a high-rise pump?', '电动15型是高层泵吗？'),
      answer: L(
        'No. Its published vertical delivery is 15–20 m. High-rise rows on this catalogue are separate machines, such as Electric 60 and Electric 80.',
        '不是。它公布的垂直输送高度是15–20 m。本目录里的高层行是另外的机器，例如电动60型和电动80型。',
      ),
    },
    {
      question: L('Does 450 kg include a truck-mounted boom?', '450 kg里包含车载布料杆吗？'),
      answer: L(
        'No. 450 kg is the listed total weight of this compact trailer pump. Hebei Pinjin Machinery does not catalogue truck-mounted boom pumps.',
        '不包含。450 kg是这台紧凑型拖泵的整机重量。河北品锦机械的目录里没有车载臂架泵。',
      ),
    },
  ],
};
