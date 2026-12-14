import type { BlogPost } from '@/data/blog';
import type { LocalizedText } from '@/i18n/types';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const article: BlogPost = {
  slug: 'concrete-pump-daily-maintenance-checklist',
  title: L(
    'Concrete Pump Maintenance: Factory Daily Checklist',
    '混凝土泵保养：出厂前能核对的每日项目',
  ),
  seoTitle: L(
    'What the Xingtai Catalogue Does and Does Not Say About Daily Care',
    '邢台目录里写了和没写的日常保养',
  ),
  description: L(
    'The Xingtai catalogue does not print an oil-filter hour or a universal service interval. Daily care starts from the row you bought: hopper, aggregate limit, pipe diameter, and a service note requested for that model.',
    '邢台目录没有印机油滤芯小时数，也没有通用保养周期。日常保养从你买的那一行开始：料斗、骨料上限、管径，以及向该型号索取的保养说明。',
  ),
  category: 'manufacturing-knowledge',
  date: '2026-09-04',
  dateModified: '2026-10-16',
  keywords: ['concrete pump maintenance', 'concrete pump daily check', 'Xingtai concrete pump service'],
  primaryKeyword: 'concrete pump daily maintenance',
  relatedProductSlugs: ['electric-40-concrete-pump', 'diesel-40-concrete-pump', 'integrated-mixer-pump'],
  relatedArticleSlugs: ['concrete-pump-pipe-dn-selection', 'low-pressure-40-concrete-pump-guide'],
  relatedPaths: [
    { href: '/products/concrete-pump-parts', label: L('Wear and pipeline parts', '易损件和管路配件') },
    { href: '/contact', label: L('Request the model service note', '索取该型号的保养说明') },
    { href: '/factory', label: L('Xingtai factory', '邢台工厂') },
  ],
  indexLangs: ['en'],
  answerBlock: {
    what: L(
      'There is no single daily checklist printed across every Pinjin pump. Confirm the hopper, the aggregate limit, and the pipe on your model, and ask Xingtai for the service note for that row.',
      '品锦并没有一份盖住所有泵的每日清单。核对你这台的料斗、骨料上限和管子，并向邢台索取这一行的保养说明。',
    ),
    who: L(
      'Operators who want a care list and should not copy an unrelated filter diagram onto a concrete pump.',
      '想要保养清单、又不该把无关的滤芯图套到混凝土泵上的操作人员。',
    ),
    factors: [
      L('Hopper capacity is a model cell, from 0.2 m³ on the rural diesel to 0.7 m³ on Electric 60', '料斗容积是型号格子，从农村柴油泵的0.2 m³到电动60型的0.7 m³'),
      L('Pipe diameter is also a model cell, 80 mm or 100–125 mm', '管径也是型号格子，80 mm或100–125 mm'),
      L('Wear parts are quoted after size confirmation, with no list price', '易损件在确认尺寸后报价，没有公开标价'),
    ],
    relatedModels: ['electric-40-concrete-pump', 'integrated-mixer-pump'],
  },
  content: [
    {
      heading: L('The catalogue is not a service-hour table', '目录不是保养小时表'),
      paragraphs: [
        L(
          'Hebei Pinjin Machinery publishes output, pressure, hopper, distance, pipe, aggregate, size, and weight in Xingtai. It does not publish one oil-filter change interval for every pump. A diagram from a general engineering page does not become the service schedule for these machines.',
          '河北品锦机械在邢台公布的是输送量、压力、料斗、距离、管子、骨料、外形和重量。它没有给每一台泵公布同一个机油滤芯更换周期。普通工程页面上的图，不会变成这些机器的保养日程。',
        ),
      ],
      image: {
        src: '/images/factory/pinjin-concrete-pump-manufacturing.webp',
        alt: L(
          'Hebei Pinjin Machinery factory in Xingtai where each pump row is built to its catalogue',
          '河北品锦机械邢台工厂，每台泵按自己的目录行制造',
        ),
        caption: L(
          'Factory photo in Xingtai. Service steps for a named model come from that model’s note, not from this shop view.',
          '邢台工厂照片。点名型号的保养步骤来自该型号的说明，不来自这张车间照片。',
        ),
      },
    },
    {
      heading: L('Checks that follow the row you own', '按你这台的那一行来核对'),
      paragraphs: [
        L(
          'Before a pour, the hopper you clean is the hopper on your row. The rural diesel pump lists 0.2 m³. Electric 20 lists 0.25 m³. Electric 40 and the integrated mixer pump list 0.4 m³. Electric 60 lists 0.7 m³. Do not assume every hopper is the largest one.',
          '开浇之前，你清理的料斗是你这一行的料斗。农村柴油泵是0.2 m³。电动20型是0.25 m³。电动40型和搅拌泵一体机是0.4 m³。电动60型是0.7 m³。不要默认每个料斗都是最大的那个。',
        ),
        L(
          'The pipe you inspect is the diameter on that same row. Electric 20 is 80 mm. Electric 15 and the mixer pump are in the 100–125 mm band. A clamp or hose from the other diameter is a different part.',
          '你检查的管子是同一行上的管径。电动20型是80 mm。电动15型和搅拌泵在100–125 mm这一档。另一个管径的管卡或软管是另一种配件。',
        ),
        L(
          'Aggregate left in the hopper has to stay inside the printed limit. Electric 20 stops at 1–2 cm. The mixer pump allows 4 cm and below. Pumping a coarser mix than the row allows is outside the published machine.',
          '留在料斗里的骨料必须落在印出的上限以内。电动20型到1–2 cm为止。搅拌泵允许4 cm及以下。泵送比这一行更粗的料，就超出了已公布的这台机器。',
        ),
      ],
    },
    {
      heading: L('Ask for the note instead of inventing an interval', '要说明，而不是编一个周期'),
      paragraphs: [
        L(
          'For seals, pistons, and the hydraulic service interval, send the model name to Xingtai. Wear parts are quoted after the size is confirmed. There is no published list price and no small-batch retail counter. The daily record worth keeping is the model, the stone you pumped, and any part size you already measured.',
          '密封、活塞和液压保养周期，把型号名发给邢台。易损件在确认尺寸后报价。没有公开标价，也没有小批量零售柜台。值得留下的日常记录是型号、你泵过的石子，以及你已经量到的配件尺寸。',
        ),
      ],
    },
  ],
  faqs: [
    {
      question: L('Is there one oil-change hour for every Pinjin pump?', '品锦每台泵都有同一个换油小时数吗？'),
      answer: L(
        'No. The public catalogue does not print a shared hour interval. Ask for the note that belongs to the model you operate.',
        '没有。公开目录没有印一个共用的小时周期。向你操作的那台型号索取对应说明。',
      ),
    },
    {
      question: L('Can wear parts be ordered without the size?', '不确认尺寸就能订易损件吗？'),
      answer: L(
        'No. Pipeline and wear parts are quoted after the size is confirmed.',
        '不能。管路和易损件要在确认尺寸之后报价。',
      ),
    },
  ],
};
