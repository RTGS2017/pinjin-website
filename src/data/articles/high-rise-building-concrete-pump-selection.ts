import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'high-rise-building-concrete-pump-selection',
  title: L(
    'High-rise building concrete pump selection: convert floors to metres first',
    '高层建筑混凝土泵选型：先把楼层换成垂直米数',
  ),
  seoTitle: L(
    'Match High-Rise Floors to Catalogue Vertical Metres',
    '高层楼层先换成目录里的垂直米数',
  ),
  description: L(
    'Convert the building to vertical metres and add the horizontal pipe before opening an Xingtai row. Electric 60 lists fine-stone vertical 600 m; Electric 80 lists 300 m vertical at 2 cm aggregate.',
    '先把楼换成垂直米数，再加上水平管，再打开邢台的一行。电动60型细石垂直是600 m；电动80型在2 cm骨料时垂直是300 m。',
  ),
  category: 'application-solutions',
  date: '2026-09-02',
  dateModified: '2026-10-16',
  keywords: ['high-rise concrete pump', 'concrete pump vertical distance', 'electric 60 concrete pump'],
  primaryKeyword: 'high-rise concrete pump selection',
  relatedProductSlugs: ['electric-60-concrete-pump', 'electric-80-concrete-pump', 'electric-40-concrete-pump'],
  relatedArticleSlugs: ['low-pressure-40-concrete-pump-guide', 'electric-20-vs-30-concrete-pump'],
  relatedPaths: [
    { href: '/products/electric-60-concrete-pump', label: L('Electric 60 product page', '电动60型产品页') },
    { href: '/products/electric-80-concrete-pump', label: L('Electric 80 product page', '电动80型产品页') },
    { href: '/product-selection-guide', label: L('Selection guide', '选型指南') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'A floor count is not a pump model. Measure vertical metres and horizontal pipe, then compare that pair with one Xingtai row.',
      '楼层数不是泵的型号。先量垂直米数和水平管，再拿这一对数字去对邢台的一行。',
    ),
    who: L(
      'Buyers placing concrete above the compact-pump rows and comparing Electric 40, Electric 60, and Electric 80.',
      '浇筑高度已经超出紧凑泵、正在比较电动40、电动60和电动80的买家。',
    ),
    factors: [
      L('Electric 60 fine stone: 200 m horizontal / 600 m vertical', '电动60型细石：水平200 m / 垂直600 m'),
      L('Electric 80: 900 m horizontal / 300 m vertical at 2 cm aggregate', '电动80型：2 cm骨料时水平900 m / 垂直300 m'),
      L('No truck-mounted boom is in this catalogue', '本目录没有车载布料杆'),
    ],
    relatedModels: ['electric-60-concrete-pump', 'electric-80-concrete-pump', 'electric-40-concrete-pump'],
  },
  content: [
    {
      heading: L('Floors become metres, then a named row', '楼层先变成米，再点名一行'),
      paragraphs: [
        L(
          'Hebei Pinjin Machinery does not publish a pump called “high-rise”. The Xingtai tables publish horizontal and vertical metres on each model. Convert the storeys you have to vertical metres, add the ground pipe you will actually lay, and only then open a row.',
          '河北品锦机械没有一台名叫「高层」的泵。邢台的表在每个型号上写的是水平米数和垂直米数。先把你的层数换成垂直米，加上实际要铺的地面管，然后再打开某一行。',
        ),
        L(
          'Pinjin does not sell truck-mounted placing booms. A trailer pump still needs pipeline to the pour.',
          '品锦不销售车载布料杆。拖式泵仍然要把管路接到浇筑点。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-concrete-pump-manufacturing.webp',
        alt: L(
          'Concrete pump manufacturing floor at Hebei Pinjin Machinery in Xingtai',
          '河北品锦机械邢台的混凝土泵制造车间',
        ),
      },
    },
    {
      heading: L('Three rows that are not interchangeable', '三行不能互相替换'),
      paragraphs: [
        L(
          'Electric 40 lists 45 kW, 21 m³/h, 23 MPa, and fine-stone pumping of 120 m horizontal / 360 m vertical. Its 13 mm aggregate distance is shorter: 40 m / 120 m.',
          '电动40型列出45 kW、21 m³/h、23 MPa，细石输送是水平120 m / 垂直360 m。13 mm骨料的距离更短：40 m / 120 m。',
        ),
        L(
          'Electric 60 lists 90 kW, 40 m³/h, 35 MPa, hopper 0.7 m³, and 3300 kg. Fine stone is 200 m horizontal / 600 m vertical. The 13 mm stone row is 150 m / 450 m, and the 24 mm stone row is 100 m / 300 m.',
          '电动60型列出90 kW、40 m³/h、35 MPa、料斗0.7 m³、3300 kg。细石是水平200 m / 垂直600 m。13 mm石子是150 m / 450 m，24 mm石子是100 m / 300 m。',
        ),
        L(
          'Electric 80 / HBT80-1816-110 lists 110 kW, 60 m³/h, 40 MPa, hopper 0.7 m³, and 6000 kg. Its distance cell is 900 m horizontal / 300 m vertical for aggregate up to 2 cm. The long horizontal reach does not mean the vertical cell is also 900 m.',
          '电动80型 / HBT80-1816-110列出110 kW、60 m³/h、40 MPa、料斗0.7 m³、6000 kg。它的距离格是水平900 m / 垂直300 m，骨料到2 cm。水平远，不等于垂直也是900 m。',
        ),
      ],
    },
    {
      heading: L('Stone size changes the distance on the same pump', '同一台泵，石子一变，距离就变'),
      paragraphs: [
        L(
          'On Electric 60 the fine-stone vertical cell is 600 m and the 24 mm vertical cell is 300 m. Quote the stone you will pump. Sending only a floor count leaves the row unchosen.',
          '在电动60型上，细石垂直格是600 m，24 mm垂直格是300 m。报你要泵的石子。只报楼层数，这一行还定不下来。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Does Electric 80 pump 900 m straight up?', '电动80型能垂直打900 m吗？'),
      answer: L(
        'No. The published cell is 900 m horizontal and 300 m vertical for aggregate up to 2 cm.',
        '不能。公布的格子是水平900 m、垂直300 m，骨料到2 cm。',
      ),
    },
    {
      question: L('Can a compact Electric 15 cover a tower?', '紧凑的电动15型能打塔楼吗？'),
      answer: L(
        'No. Electric 15 lists 15–20 m vertical. Use a row whose vertical cell covers the metres you measured.',
        '不能。电动15型的垂直高度是15–20 m。要用垂直格盖住你量到的米数的那一行。',
      ),
    },
  ],
};
