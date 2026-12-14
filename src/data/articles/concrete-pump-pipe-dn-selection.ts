import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'concrete-pump-pipe-dn-selection',
  title: L(
    'Concrete Pump Pipe DN Selection: DN80 vs DN100/125',
    '混凝土泵管径：DN80 与 DN100/125',
  ),
  seoTitle: L(
    'DN80 and DN100/125 Are Cells on Specific Xingtai Rows',
    'DN80 和 DN100/125 是邢台具体型号上的格子',
  ),
  description: L(
    'Electric 20 lists an 80 mm delivery pipe. Electric 15 lists 100–125 mm. The integrated mixer pump lists 100 / 125 mm. Match the pipe to the model row, not to a generic DN chart.',
    '电动20型的输送管是80 mm。电动15型是100–125 mm。搅拌泵一体机是100 / 125 mm。管子跟型号行走，不跟一张通用DN表走。',
  ),
  category: 'manufacturing-knowledge',
  date: '2026-09-06',
  dateModified: '2026-10-16',
  keywords: ['concrete pump pipe DN', 'DN80 concrete pump pipe', 'DN125 concrete pump hose'],
  primaryKeyword: 'concrete pump pipe DN selection',
  relatedProductSlugs: ['electric-20-concrete-pump', 'electric-15-concrete-pump', 'integrated-mixer-pump'],
  relatedArticleSlugs: ['electric-20-vs-30-concrete-pump', 'mixer-pump-vs-concrete-mixing-plant'],
  relatedPaths: [
    { href: '/products/electric-20-concrete-pump', label: L('Electric 20, 80 mm pipe', '电动20型，80 mm管') },
    { href: '/products/concrete-pump-parts', label: L('Pipeline spare parts', '管路配件') },
    { href: '/contact', label: L('Confirm diameter before ordering pipe', '订管前先确认管径') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'Pipe diameter is printed on the model, not chosen from a universal table. Electric 20 is 80 mm. Electric 15 is 100–125 mm. The mixer pump is 100 / 125 mm.',
      '管径印在型号上，不是从一张通用表里挑。电动20型是80 mm。电动15型是100–125 mm。搅拌泵是100 / 125 mm。',
    ),
    who: L(
      'Buyers ordering delivery pipe or hose with a Pinjin pump and needing the diameter that belongs to that model.',
      '要随品锦的泵订输送管或软管、需要该型号所属管径的买家。',
    ),
    factors: [
      L('Electric 20: 80 mm and aggregate 1–2 cm', '电动20型：80 mm，骨料1–2 cm'),
      L('Electric 15: 100–125 mm and aggregate 1–3 cm', '电动15型：100–125 mm，骨料1–3 cm'),
      L('Mixer pump: 100 / 125 mm and aggregate 4 cm and below', '搅拌泵：100 / 125 mm，骨料4 cm及以下'),
    ],
    relatedModels: ['electric-20-concrete-pump', 'electric-15-concrete-pump', 'integrated-mixer-pump'],
  },
  content: [
    {
      heading: L('DN follows the pump row', 'DN跟着泵的那一行'),
      paragraphs: [
        L(
          'Hebei Pinjin Machinery prints the delivery pipe on the Xingtai model you buy. Electric 20 lists 80 mm. That is the DN80 cell for that pump, together with aggregate limited to 1–2 cm.',
          '河北品锦机械把输送管印在你购买的邢台型号上。电动20型是80 mm。这就是那台泵的DN80格子，同时骨料限制在1–2 cm。',
        ),
        L(
          'Electric 15 lists 100–125 mm, with aggregate 1–3 cm. It is the smaller machine by weight, 450 kg against the Electric 20 at 900 kg, and it does not use the 80 mm cell.',
          '电动15型是100–125 mm，骨料1–3 cm。按重量它更小，450 kg，电动20型是900 kg，而且它不用80 mm这一格。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-concrete-pump-manufacturing.webp',
        alt: L(
          'Pinjin concrete pump manufacturing in Xingtai, where pipe diameter is set by the model row',
          '品锦邢台混凝土泵制造，管径由型号行决定',
        ),
      },
    },
    {
      heading: L('The mixer pump is a third diameter note', '搅拌泵是第三种管径说明'),
      paragraphs: [
        L(
          'The integrated mixer pump lists delivery pipe 100 / 125 mm and aggregate 4 cm and below, with output 21 m³/h. Its pipe cell is closer to the Electric 15 band than to the Electric 20, but the machine is not an Electric 15: it is a mixer and pump on one trailer at 4500 kg.',
          '搅拌泵一体机的输送管是100 / 125 mm，骨料4 cm及以下，输送量21 m³/h。它的管径更接近电动15型那一档，而不是电动20型，但这台机器不是电动15型：它是拖车上的搅拌加泵送，4500 kg。',
        ),
        L(
          'Spare pipeline and clamps are quoted after the size is confirmed. Do not order DN80 hose against a 100–125 mm pump row.',
          '管路和管卡在确认尺寸之后报价。不要按100–125 mm的泵行去订DN80软管。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Is every small Pinjin pump DN80?', '品锦的小型泵都是DN80吗？'),
      answer: L(
        'No. Electric 20 lists 80 mm. Electric 15 lists 100–125 mm.',
        '不是。电动20型是80 mm。电动15型是100–125 mm。',
      ),
    },
    {
      question: L('Can the pipe diameter be taken from another brand’s chart?', '管径能照别的品牌的表来吗？'),
      answer: L(
        'Use the diameter printed on the Pinjin model you are buying. A chart from another pump does not change this row.',
        '用你要买的品锦型号上印的管径。别的泵的表不会改这一行。',
      ),
    },
  ],
};
