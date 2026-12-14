import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'mixer-pump-vs-concrete-mixing-plant',
  title: L(
    'Mixer Pump vs Mixing Plant: Trailer Mix and Pump',
    '搅拌泵和搅拌站：拖车上搅拌并泵送',
  ),
  seoTitle: L(
    'A Pinjin Mixer Pump Is Not a Concrete Mixing Plant',
    '品锦的搅拌泵不是混凝土搅拌站',
  ),
  description: L(
    'The Xingtai integrated mixer pump mixes and pumps on one trailer: 45 kW plus 14 kW, 21 m³/h, 23 MPa, 100 m / 300 m. Hebei Pinjin Machinery does not catalogue a mixing plant.',
    '邢台的搅拌泵一体机在一台拖车上搅拌并泵送：45 kW加14 kW、21 m³/h、23 MPa、100 m / 300 m。河北品锦机械的目录里没有搅拌站。',
  ),
  category: 'product-guide',
  date: '2026-09-08',
  dateModified: '2026-10-16',
  keywords: ['mixer pump', 'concrete mixing plant', 'integrated mixer pump'],
  primaryKeyword: 'mixer pump vs mixing plant',
  relatedProductSlugs: ['integrated-mixer-pump', 'diesel-mixer-integrated-pump', 'electric-40-concrete-pump'],
  relatedArticleSlugs: ['concrete-pump-pipe-dn-selection', 'electric-20-vs-30-concrete-pump'],
  relatedPaths: [
    { href: '/products/integrated-mixer-pump', label: L('Integrated mixer pump', '搅拌泵一体机') },
    { href: '/products/mixer-pumps', label: L('Mixer pumps', '搅拌泵') },
    { href: '/contact', label: L('Ask whether the job is mix-and-pump', '问这单是不是搅拌加泵送') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'The integrated mixer pump is one trailer that mixes and pumps. It is not a stationary mixing plant and not a boom pump.',
      '搅拌泵一体机是一台既能搅拌又能泵送的拖车。它不是固定搅拌站，也不是臂架泵。',
    ),
    who: L(
      'Buyers who need concrete mixed and placed from one machine and who might otherwise ask for a mixing plant.',
      '需要一台机器完成搅拌和布料、否则可能会去问搅拌站的买家。',
    ),
    factors: [
      L('Main motor 45 kW and mixer motor 14 kW', '主电机45 kW，搅拌电机14 kW'),
      L('21 m³/h, 23 MPa, 100 m / 300 m', '21 m³/h、23 MPa、100 m / 300 m'),
      L('Aggregate 4 cm and below, weight 4500 kg', '骨料4 cm及以下，4500 kg'),
    ],
    relatedModels: ['integrated-mixer-pump'],
  },
  content: [
    {
      heading: L('What this factory actually builds', '这家工厂实际在造什么'),
      paragraphs: [
        L(
          'Hebei Pinjin Machinery in Xingtai catalogues trailer pumps, mixer pumps, spraying machines, and wear parts. A concrete mixing plant is not one of those products. If the inquiry says “plant”, the reply has to move to a mixer pump or to a pump that receives concrete from somewhere else.',
          '河北品锦机械在邢台的目录是拖式泵、搅拌泵、喷涂机和易损件。混凝土搅拌站不在其中。询价如果写「搅拌站」，回复要改到搅拌泵，或者改到一台接收别处来料的泵。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-construction-machinery-factory-loading.webp',
        alt: L(
          'Xingtai factory loading of Pinjin construction machinery',
          '品锦邢台工厂的工程机械装车',
        ),
      },
    },
    {
      heading: L('The mixer-pump row', '搅拌泵这一行'),
      paragraphs: [
        L(
          'The integrated mixer pump lists a 45 kW main motor and a 14 kW mixer motor, theoretical output 21 m³/h, 23 MPa, hopper 0.4 m³, pumping distance 100 m horizontal / 300 m vertical, aggregate 4 cm and below, pipe 100 / 125 mm, size 3900 × 1500 × 1600 mm, and 4500 kg.',
          '搅拌泵一体机列出主电机45 kW、搅拌电机14 kW、理论输送量21 m³/h、23 MPa、料斗0.4 m³、输送距离水平100 m / 垂直300 m、骨料4 cm及以下、管径100 / 125 mm、外形3900 × 1500 × 1600 mm、4500 kg。',
        ),
        L(
          'The series note on that row says the 30 series uses a 400 mixer and the 40/50 series uses a 500 mixer. Name the series in the inquiry so the mixer size is not guessed.',
          '这一行的系列说明写着：30系列配400搅拌机，40/50系列配500搅拌机。询价时写上系列，搅拌机大小才不用猜。',
        ),
      ],
    },
    {
      heading: L('A plain trailer pump is the other path', '另一条路是普通拖泵'),
      paragraphs: [
        L(
          'Electric 40 is a pump only: 45 kW, 21 m³/h, 23 MPa, fine stone 120 m / 360 m, and 2300 kg. It does not include the 14 kW mixer motor. Choose it when concrete arrives already mixed. Choose the integrated mixer pump when the same trailer has to mix.',
          '电动40型只是泵：45 kW、21 m³/h、23 MPa、细石120 m / 360 m、2300 kg。它没有那台14 kW搅拌电机。混凝土已经拌好再来时选它。同一台拖车还要搅拌时，选搅拌泵一体机。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Does Pinjin build mixing plants?', '品锦生产搅拌站吗？'),
      answer: L(
        'No. The published lines are trailer pumps, mixer pumps, spraying machines, and replacement parts.',
        '不生产。已公布的产品线是拖式泵、搅拌泵、喷涂机和替换配件。',
      ),
    },
    {
      question: L('Is 21 m³/h the mixer output or the pump output?', '21 m³/h是搅拌机产量还是泵的输送量？'),
      answer: L(
        'On this row, 21 m³/h is the theoretical pumping output of the integrated mixer pump.',
        '在这一行里，21 m³/h是搅拌泵一体机的理论泵送输送量。',
      ),
    },
  ],
};
