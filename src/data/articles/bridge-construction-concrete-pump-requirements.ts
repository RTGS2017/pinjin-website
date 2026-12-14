import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'bridge-construction-concrete-pump-requirements',
  title: L(
    'Bridge Construction Concrete Pump Requirements for Pier and Deck Pours',
    '桥梁墩柱和桥面浇筑对混凝土泵的要求',
  ),
  seoTitle: L(
    'Bridge Pours Use Measured Metres, Not a Separate Bridge Model',
    '桥梁浇筑用量到的米数，没有单独的桥梁型号',
  ),
  description: L(
    'Pinjin has no bridge-only pump. A pier or deck pour is matched to horizontal and vertical metres on an existing Xingtai row, such as Electric 60 or Electric 80, plus the stone size.',
    '品锦没有桥梁专用泵。墩柱或桥面浇筑，是拿水平米数和垂直米数去对邢台已有的一行，例如电动60型或电动80型，再加上石子粒径。',
  ),
  category: 'application-solutions',
  date: '2026-09-12',
  dateModified: '2026-10-16',
  keywords: ['bridge concrete pump', 'pier concrete pump', 'deck pour concrete pump'],
  primaryKeyword: 'bridge construction concrete pump',
  relatedProductSlugs: ['electric-60-concrete-pump', 'electric-80-concrete-pump', 'diesel-30-concrete-pump'],
  relatedArticleSlugs: ['high-rise-building-concrete-pump-selection', 'diesel-concrete-pump-no-electricity'],
  relatedPaths: [
    { href: '/products/electric-60-concrete-pump', label: L('Electric 60', '电动60型') },
    { href: '/products/electric-80-concrete-pump', label: L('Electric 80', '电动80型') },
    { href: '/solutions/infrastructure', label: L('Infrastructure applications', '基建应用') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'A bridge inquiry still lands on a standard trailer-pump row. Measure the pier height and the deck pipeline, then compare those metres with the stone size on Electric 60 or Electric 80.',
      '桥梁询价最后仍落在标准拖泵的一行上。量墩高和桥面管路，再按石子粒径去对电动60型或电动80型的米数。',
    ),
    who: L(
      'Contractors placing pier or deck concrete who need a pipeline pump rather than a placing boom.',
      '要浇墩柱或桥面、需要管路泵而不是布料杆的承包商。',
    ),
    factors: [
      L('Electric 60 fine stone vertical cell is 600 m; 24 mm stone is 300 m vertical', '电动60型细石垂直格是600 m；24 mm石子垂直是300 m'),
      L('Electric 80 vertical cell is 300 m at up to 2 cm aggregate', '电动80型在骨料不超过2 cm时垂直格是300 m'),
      L('No boom pump and no mixing plant are on this catalogue', '本目录没有臂架泵，也没有搅拌站'),
    ],
    relatedModels: ['electric-60-concrete-pump', 'electric-80-concrete-pump'],
  },
  content: [
    {
      heading: L('There is no separate bridge nameplate', '没有单独的桥梁铭牌'),
      paragraphs: [
        L(
          'Hebei Pinjin Machinery does not list a model named for bridges. Pier and deck work uses the same Xingtai trailer pumps as other pipeline pours. The useful inputs are the vertical metres up the pier, the horizontal metres along the deck or approach, the largest stone, and whether the site can power an electric motor.',
          '河北品锦机械没有以桥梁命名的型号。墩柱和桥面用的是和其他管路浇筑相同的邢台拖泵。有用的输入是墩的垂直米数、沿桥面或引桥的水平米数、最大石子，以及工地能不能给电机供电。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-concrete-pump-manufacturing.webp',
        alt: L(
          'Trailer concrete pump built at the Pinjin factory in Xingtai for pipeline pours',
          '品锦邢台工厂制造的、用于管路浇筑的拖式混凝土泵',
        ),
      },
    },
    {
      heading: L('Which published cells can cover a tall pier', '哪些已公布的格子能盖住高墩'),
      paragraphs: [
        L(
          'Electric 60 lists fine-stone conveying of 200 m horizontal / 600 m vertical, 13 mm stone at 150 m / 450 m, and 24 mm stone at 100 m / 300 m. A pier whose vertical run exceeds the stone row you will actually pump is outside that machine.',
          '电动60型的细石输送是水平200 m / 垂直600 m，13 mm石子是150 m / 450 m，24 mm石子是100 m / 300 m。墩的垂直长度如果超过你实际要泵的那一档石子，就超出了这台机器。',
        ),
        L(
          'Electric 80 lists 900 m horizontal / 300 m vertical for aggregate up to 2 cm, at 60 m³/h and 40 MPa. Use it when the deck pipeline is long and the vertical cell of 300 m is enough. Do not treat 900 m as the pier height.',
          '电动80型在骨料不超过2 cm时是水平900 m / 垂直300 m，输送量60 m³/h，压力40 MPa。桥面管路长、并且300 m垂直够用时用它。不要把900 m当成墩高。',
        ),
      ],
    },
    {
      heading: L('A site without power does not borrow the electric vertical cell', '没有电的工地不能借用电动的垂直格'),
      paragraphs: [
        L(
          'If the bridge approach has no three-phase supply, the electric rows above stay closed. Diesel 30 lists 60 m horizontal / 180 m vertical at 15 m³/h. A pier taller than that vertical cell needs a different diesel row, confirmed with the measured metres, not by renaming Electric 60.',
          '如果桥梁引道没有三相电，上面的电动行就先关上。柴油30型是水平60 m / 垂直180 m，输送量15 m³/h。墩高过了这个垂直格，就要换另一条柴油行，用量到的米数去确认，而不是把电动60型改个名字。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Does Pinjin supply a bridge boom?', '品锦提供桥梁布料杆吗？'),
      answer: L(
        'No. The catalogue is trailer and compact pipeline pumps, mixer pumps, spraying machines, and wear parts.',
        '不提供。目录是拖式和紧凑型管路泵、搅拌泵、喷涂机和易损件。',
      ),
    },
    {
      question: L('Should the inquiry say “bridge pump”?', '询价要写「桥梁泵」吗？'),
      answer: L(
        'Say pier or deck, the measured horizontal and vertical metres, the stone size, and grid or diesel. Then name the closest published row.',
        '写墩柱或桥面、量到的水平米数和垂直米数、石子粒径，以及电网或柴油。然后点出最接近的已公布型号。',
      ),
    },
  ],
};
