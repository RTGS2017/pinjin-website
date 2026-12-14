import type { LocalizedText } from '@/i18n/types';
import { manufacturingSteps } from '@/data/manufacturingProcess';

const L = (en: string, zh: string): LocalizedText => ({ en, zh });

export const HOME_SCENES = [
  { key: 'hero', id: 'scene-hero', sticky: false, steps: 0 },
  { key: 'applications', id: 'applications', sticky: false, steps: 0 },
  { key: 'products', id: 'scene-products', sticky: false, steps: 0 },
  { key: 'factory', id: 'why-pinjin', sticky: false, steps: 0 },
  { key: 'selection', id: 'scene-selection', sticky: true, steps: 0 },
  { key: 'knowledge', id: 'scene-knowledge', sticky: false, steps: 0 },
  { key: 'contact', id: 'contact', sticky: false, steps: 0 },
] as const;

export type HomeSceneKey = (typeof HOME_SCENES)[number]['key'];

export const homeSceneLabels: Record<HomeSceneKey, LocalizedText> = {
  hero: L('Hero', '首页'),
  applications: L('Applications', '应用场景'),
  products: L('Products', '产品系列'),
  factory: L('Manufacturing Capability', '制造能力'),
  selection: L('Product Selection Guide', '产品选型指南'),
  knowledge: L('Buyer Questions', '采购常见问题'),
  contact: L('Contact', '联系工厂'),
};

export const homeCopy = {
  brandLockup: L('MACHINERY', '机械'),
  viewProducts: L('VIEW PRODUCTS', '查看产品'),
  who: L('Who', '厂商'),
  what: L('What', '产品'),
  where: L('Where', '产地'),
  why: L('Why', '定位'),
  whoValue: L('Hebei Pinjin Machinery', '河北品锦机械'),
  whatValue: L('Electric · Diesel · Mixer · Spraying', '电动 · 柴油 · 搅拌泵 · 喷涂机'),
  whereValue: L('Xingtai, Hebei, China', '中国河北邢台'),
  whyValue: L('Source manufacturer of delivery pumps', '输送泵源头生产厂家'),
  heroFacts: [
    {
      k: {
        en: 'Lower the skill barrier',
        zh: '降低操作门槛',
        pt: 'Menos exigência de operação',
        ar: 'خفض عتبة التشغيل',
        ru: 'Ниже порог освоения',
      },
      v: {
        en: 'Crews learn continuous pumping sooner.',
        zh: '让施工人员更快掌握连续泵送。',
        pt: 'A equipe aprende o bombeamento contínuo mais rápido.',
        ar: 'يتعلم فريق العمل الضخ المتواصل بسرعة أكبر.',
        ru: 'Бригада быстрее осваивает непрерывную подачу.',
      },
    },
    {
      k: {
        en: 'Less manual carrying',
        zh: '减少人工搬运',
        pt: 'Menos transporte manual',
        ar: 'تقليل النقل اليدوي',
        ru: 'Меньше ручной переноски',
      },
      v: {
        en: 'Material goes through the pipeline to the placement point.',
        zh: '材料直接通过管路输送到施工位置。',
        pt: 'O material segue pela tubulação até o ponto de aplicação.',
        ar: 'تصل المواد عبر الأنابيب إلى موضع التنفيذ.',
        ru: 'Материал идёт по трубопроводу к месту укладки.',
      },
    },
    {
      k: {
        en: 'Higher site efficiency',
        zh: '提高施工效率',
        pt: 'Mais eficiência na obra',
        ar: 'رفع كفاءة التنفيذ',
        ru: 'Выше эффективность работ',
      },
      v: {
        en: 'More time stays on the work itself, not on carrying and tipping.',
        zh: '把更多时间留给真正的施工，而不是搬料和倒料。',
        pt: 'Mais tempo fica na execução, não em carregar e despejar.',
        ar: 'يبقى وقت أطول للعمل نفسه، لا للحمل والتفريغ.',
        ru: 'Больше времени остаётся на саму работу, а не на переноску и выгрузку.',
      },
    },
  ] as const,
  modelRange: L('Catalogue models', '目录型号'),
  explore: L('Explore', '查看分类'),
  nextQuestion: L('Next question', '下一问'),
  fullGuide: L('Open the full Product Selection Guide', '开始快速选型'),
  buyerQuestions: L('Buyer questions', '采购常见问题'),
  moreFaq: L('Read all FAQs', '查看全部问答'),
  moreKnowledge: L('More technical notes', '更多技术文章'),
  inquiryStep: L('Inquiry', '询盘'),
  inquiryBody: L(
    'Send mix type, aggregate size, output, horizontal and vertical distance, and site power. The factory replies by WhatsApp or email with a listed model — not a matching algorithm.',
    '发送材料、骨料粒径、输送量、水平/垂直距离与现场动力。工厂通过 WhatsApp 或邮件对照已列型号回复，不是自动匹配算法。',
  ),
  shipmentStep: L('Factory packing and dispatch', '出厂包装与发运'),
  shipmentBody: L(
    'Finished equipment is packed and dispatched from the Xingtai factory after production and inspection.',
    '成品在邢台工厂完成生产与检测后包装发运。',
  ),
  factoryLead: L(
    'Workshop production, assembly, inspection and packing at the Xingtai factory in Renze Industrial Park.',
    '邢台任泽工业园区工厂：车间生产、装配、检测与包装。',
  ),
  productSectionBody: L(
    'Electric concrete pumps, diesel concrete pumps, mixer pumps, spraying machines and pipeline spare parts from the Xingtai factory catalogue.',
    '不知道哪一款适合你的工况？\n联系我们，由专业人员根据你的施工需求、输送距离和实际工况，为你推荐更合适、更有性价比的设备。',
  ),
  selectionSectionBody: L(
    'Match project conditions to catalogue specifications and recommended models. Match capacity, conveying distance, power type and site conditions to catalogue parameters to shortlist suitable models.',
    '这是我们根据长期销售与实际成交经验整理的快速选型指南。\n根据你的施工类型、输送量、输送距离、动力需求和现场条件，快速缩小适合的产品范围。\n\n不确定实际效果，或者不知道哪一款更划算？\n联系我们，把你的工况告诉我们，由专业人员帮你选择更合适的机型，避免买大、买小或买错。',
  ),
  factorySectionBody: L(
    'Workshop production, assembly, inspection and packing at the Xingtai factory in Renze Industrial Park. Source manufacturing in Xingtai, Hebei: workshop production, assembly, inspection and factory packing for concrete machinery.',
    '不确定产品实际款式，或者想先确认设备到底长什么样？\n联系我们，由生产厂家直接为你介绍具体产品、配置和实际出厂情况。\n\n从源头了解设备，比只看图片和参数更放心。\n你可以直接向厂家确认产品细节、配置和出厂信息，再决定是否购买。',
  ),
  factorySectionLink: L('View factory', '查看真实产品'),
};

export const factoryNarrativeIds = [
  'workshop-crane',
  'trailer-assembly',
  'concrete-manufacturing',
  'factory-loading',
] as const;

export const factoryNarrativeCopy = [
  {
    id: 'workshop',
    slideId: 'workshop-crane',
    title: L('Workshop', '车间'),
    body: L(
      'Heavy components are handled in the production workshop at Hebei Pinjin Machinery in Xingjiawan, Xingtai.',
      '品锦机械在邢台邢家湾生产车间完成重型部件吊运与生产作业。',
    ),
  },
  {
    id: 'assembly',
    slideId: 'trailer-assembly',
    title: L('Assembly', '装配'),
    body: L(
      'Trailer concrete pumps are assembled as a source manufacturer covering R&D, production and sales.',
      '作为集研发、生产与销售一体的源头厂家完成拖式混凝土泵装配。',
    ),
  },
  {
    id: 'testing',
    slideId: 'concrete-manufacturing',
    title: manufacturingSteps[3].title,
    body: manufacturingSteps[3].body,
  },
  {
    id: 'packing',
    slideId: 'factory-loading',
    title: L('Packing', '包装'),
    body: L(
      'Finished equipment is packed at the factory in Renze Industrial Park, Xingtai, Hebei.',
      '成品在河北省邢台市任泽工业园区工厂完成包装。',
    ),
  },
] as const;

export const processNarrative = [
  {
    id: 'inquiry',
    title: homeCopy.inquiryStep,
    body: homeCopy.inquiryBody,
  },
  ...manufacturingSteps.map((step) => ({
    id: step.id,
    title: step.title,
    body: step.body,
  })),
] as const;

export const homeFaqIds = [
  'who-is-pinjin',
  'what-products',
  'how-to-choose',
  'diesel-vs-motor',
  'location',
] as const;

export const homeFaqProductLinks: Record<string, string[]> = {
  'how-to-choose': [
    'electric-40-concrete-pump',
    'diesel-50-concrete-pump',
    'electric-80-concrete-pump',
  ],
  'diesel-vs-motor': ['diesel-40-concrete-pump', 'electric-40-concrete-pump'],
  'what-products': ['integrated-mixer-pump'],
};

export const homeKnowledgeSlugsShort = [
  'electric-15-concrete-pump-applications',
  'diesel-concrete-pump-no-electricity',
  'high-rise-building-concrete-pump-selection',
] as const;

export const categoryShowcaseSlugs: Record<string, string> = {
  'electric-concrete-pump': 'electric-40-concrete-pump',
  'diesel-concrete-pump': 'diesel-50-concrete-pump',
  'mixer-pump': 'integrated-mixer-pump',
  'spraying-machine': 'hydraulic-concrete-spraying-machine',
  'spare-parts': 'concrete-pump-delivery-pipe',
};
