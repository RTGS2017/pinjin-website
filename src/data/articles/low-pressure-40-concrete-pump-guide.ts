import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'low-pressure-40-concrete-pump-guide',
  title: L(
    'Low Pressure Concrete Pump: Fine-Stone Electric 40 Guide',
    '低压混凝土泵：细石电动40型说明',
  ),
  seoTitle: L(
    'Electric Low Pressure 40 Is Not the Standard Electric 40',
    '电动低压40型不是标准电动40型',
  ),
  description: L(
    'Electric Low Pressure 40 is 37 kW, 12–15 m³/h, 20 MPa, and fine stone at 80 m / 240 m. Standard Electric 40 is 45 kW, 21 m³/h, 23 MPa, and fine stone at 120 m / 360 m.',
    '电动低压40型是37 kW、12–15 m³/h、20 MPa，细石为80 m / 240 m。标准电动40型是45 kW、21 m³/h、23 MPa，细石为120 m / 360 m。',
  ),
  category: 'product-guide',
  date: '2026-09-14',
  dateModified: '2026-10-16',
  keywords: ['low pressure concrete pump', 'electric low pressure 40', 'fine stone concrete pump'],
  primaryKeyword: 'electric low pressure 40 concrete pump',
  relatedProductSlugs: ['electric-low-pressure-40-concrete-pump', 'electric-40-concrete-pump', 'electric-30-concrete-pump'],
  relatedArticleSlugs: ['electric-20-vs-30-concrete-pump', 'high-rise-building-concrete-pump-selection'],
  relatedPaths: [
    { href: '/products/electric-low-pressure-40-concrete-pump', label: L('Low Pressure 40 product page', '低压40型产品页') },
    { href: '/products/electric-40-concrete-pump', label: L('Electric 40 product page', '电动40型产品页') },
    { href: '/contact', label: L('Name which 40 you mean', '写清你指的是哪一台40') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'The low-pressure 40 and the standard Electric 40 are two catalogue rows. The low-pressure machine is 37 kW and 12–15 m³/h. The standard Electric 40 is 45 kW and 21 m³/h.',
      '低压40型和标准电动40型是目录里的两行。低压那台是37 kW、12–15 m³/h。标准电动40型是45 kW、21 m³/h。',
    ),
    who: L(
      'Buyers who searched “40 concrete pump” and need to know which Xingtai row they are opening.',
      '搜过「40型混凝土泵」、需要知道自己打开的是邢台哪一行的买家。',
    ),
    factors: [
      L('Low Pressure 40 fine stone: 80 m horizontal / 240 m vertical', '低压40型细石：水平80 m / 垂直240 m'),
      L('Electric 40 fine stone: 120 m horizontal / 360 m vertical', '电动40型细石：水平120 m / 垂直360 m'),
      L('Both list a 0.3 m³ or 0.4 m³ hopper, not the same hopper', '料斗一个是0.3 m³，一个是0.4 m³，不是同一个料斗'),
    ],
    relatedModels: ['electric-low-pressure-40-concrete-pump', 'electric-40-concrete-pump'],
  },
  content: [
    {
      heading: L('Two machines share the number 40', '两台机器都带40这个数字'),
      paragraphs: [
        L(
          'Hebei Pinjin Machinery lists Electric Low Pressure 40 as 37 kW, 12–15 m³/h, 20 MPa, hopper 0.3 m³, fine-stone pumping 80 m horizontal / 240 m vertical, hydraulic pump Kawasaki 112, size 3300 × 1500 × 1500 mm, and 1200 kg.',
          '河北品锦机械把电动低压40型列为37 kW、12–15 m³/h、20 MPa、料斗0.3 m³、细石输送水平80 m / 垂直240 m、液压泵川崎112、外形3300 × 1500 × 1500 mm、1200 kg。',
        ),
        L(
          'Electric 40, without the low-pressure name, is 45 kW, 21 m³/h, 23 MPa, hopper 0.4 m³, fine stone 120 m / 360 m, aggregate-13 distance 40 m / 120 m, Kawasaki 112, size 3900 × 1500 × 1600 mm, and 2300 kg.',
          '不带低压字样的电动40型是45 kW、21 m³/h、23 MPa、料斗0.4 m³、细石120 m / 360 m、13骨料距离40 m / 120 m、川崎112、外形3900 × 1500 × 1600 mm、2300 kg。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-concrete-pump-manufacturing.webp',
        alt: L(
          'Xingtai factory floor where Pinjin electric trailer pumps are assembled',
          '品锦电动拖泵在邢台工厂装配的车间',
        ),
      },
    },
    {
      heading: L('Fine stone is the distance that was printed', '细石距离就是印出来的那一格'),
      paragraphs: [
        L(
          'Both fine-stone cells are horizontal first, then vertical. Low Pressure 40 does not inherit the 360 m vertical cell from Electric 40. Electric 30 sits nearby on output, also 12–15 m³/h, but its fine-stone cell is 60 m / 180 m and its motor is 30 kW. Naming “40” without “low pressure” or “standard” leaves three different vertical numbers in play.',
          '两个细石格都是先水平、后垂直。低压40型不继承电动40型的垂直360 m。电动30型的输送量也是12–15 m³/h，离得近，但它的细石格是60 m / 180 m，电机是30 kW。只说「40」而不说「低压」或「标准」，垂直数字就会有三种。',
        ),
      ],
    },
    {
      heading: L('Weight is the transport check', '重量用来核对运输'),
      paragraphs: [
        L(
          'Low Pressure 40 lists 1200 kg. Electric 40 lists 2300 kg. A truck planned for the lighter row will not match the heavier row. Put the full model name in the subject before asking for a loading plan.',
          '低压40型是1200 kg。电动40型是2300 kg。按较轻那一行准备的车，对不上较重那一行。问装车方案之前，先在标题里写完整型号。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Is Low Pressure 40 the same pump as Electric 40?', '低压40型和电动40型是同一台泵吗？'),
      answer: L(
        'No. One is 37 kW and 1200 kg. The other is 45 kW and 2300 kg.',
        '不是。一台是37 kW、1200 kg。另一台是45 kW、2300 kg。',
      ),
    },
    {
      question: L('Which vertical distance belongs to Low Pressure 40?', '低压40型的垂直距离是哪一个？'),
      answer: L(
        'Fine-stone pumping on that row is 80 m horizontal and 240 m vertical.',
        '那一行的细石输送是水平80 m、垂直240 m。',
      ),
    },
  ],
};
