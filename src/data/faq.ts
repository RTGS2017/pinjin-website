import type { LocalizedText } from '@/i18n/types';
import type { Lang } from '@/i18n/config';
import { pick } from '@/i18n/types';

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

/**
 * 15 条采购意图 FAQ（答案仅基于产品目录已公开参数与公司事实，不编造项目/认证/标价）
 */
export const siteFaqs: FaqItem[] = [
  {
    id: 'what-is-concrete-pump',
    question: {
      en: 'What is a concrete pump used for?',
      zh: '混凝土泵（输送泵）是做什么的？',
    },
    answer: {
      en: 'A concrete pump is construction equipment designed to transport liquid concrete through pipelines to hard-to-reach placement areas. Instead of relying only on manual handling or crane buckets, contractors use pumps for faster and more continuous pouring. Hebei Pinjin Machinery manufactures concrete delivery pumps and related construction machinery for building and infrastructure work. Pinjin models cover compact transfer pumps and higher-capacity units, so buyers can match delivery capacity, aggregate size and conveying distance to the job site.',
      zh: '混凝土泵用于通过管道将混凝土输送到人工或吊斗不易到达的浇筑点，提高施工连续性与效率。河北品锦机械制造混凝土输送泵及相关工程机械，型号覆盖紧凑型输送泵与更大产能机型，采购方可按输送量、骨料粒径与输送距离匹配工况。',
    },
  },
  {
    id: 'who-is-pinjin',
    question: {
      en: 'Who is Hebei Pinjin Machinery?',
      zh: '河北品锦机械是一家什么样的公司？',
    },
    answer: {
      en: 'Hebei Pinjin Machinery Manufacturing Co., Ltd. is a construction machinery manufacturer focused on special equipment. The company is located in Renze Industrial Park, Xingtai City, Hebei Province, China. Its positioning is a professional source manufacturer of delivery pumps. Core activities include R&D, production and sales of electric concrete pumps, diesel concrete pumps, mixer pumps and spraying machines.',
      zh: '河北品锦机械制造有限公司是专注特种设备制造的工程机械企业，位于河北省邢台市任泽工业园区，定位为专业输送泵生产源头厂家。主营电动混凝土泵、柴油混凝土泵、搅拌泵与喷涂机的研发、生产与销售。',
    },
  },
  {
    id: 'what-products',
    question: {
      en: 'What products does Pinjin manufacture?',
      zh: '品锦主要生产哪些产品？',
    },
    answer: {
      en: 'Pinjin manufactures four catalogue groups plus pipeline spare parts: electric concrete pumps, diesel concrete pumps, mixer pumps, spraying machines, and replacement pipes, elbows, clamps and hoses. Typical electric models include Electric 15 / 20 / 40 / 50 / 60 / 80 and HBT8018 / HBT80-16. Diesel models include the 20 Diesel (4102 / 37 kW, 8–15 m³/h), Diesel 30–120, LZ-60 / LZ-80, Tractor-Driven 4100 and rural diesel pumps. Mixer pumps include an electric integrated unit and a diesel mixer-integrated pump. Spraying machines include two 380 V hydraulic concrete sprayers (5 m³/h and 7 m³/h), M9 automatic plaster (30 L/min), the M10 concrete spraying machine (220/380 V, 3 kW, 30 L/min, aggregate 6 mm) and a diesel concrete sprayer (5 m³/h). Spare parts are quoted after the pump model, diameter and quantity are confirmed; they are not sold in small batches. A mixing plant, boom pump or rebar line is not listed on this website.',
      zh: '品锦目录分为四类再加管路配件：电动混凝土泵、柴油混凝土泵、搅拌泵、喷涂机，以及输送管、弯管、管卡与胶管替换件。电动典型型号包括电动15 / 20 / 40 / 50 / 60 / 80 以及 HBT8018 / HBT80-16。柴油包括 20 型柴油泵（4102 / 37 kW、8–15 m³/h）、柴油30–120、LZ-60 / LZ-80、拖拉机带动4100与农村柴油泵。搅拌泵包括电动一体机与柴油搅拌泵一体机。喷涂机包括两台 380V 液压混凝土喷涂机（5 m³/h 与 7 m³/h）、M9 全自动石膏喷涂机（30 L/min）、M10 混凝土喷涂机（220/380V、3 kW、30 L/min、骨料 6 mm）与柴油混凝土喷涂机（5 m³/h）。配件在确认泵型号、管径与数量后报价，不支持小批量发货。本站未列出搅拌站、臂架泵或钢筋设备产品线。',
    },
  },
  {
    id: 'how-to-choose',
    question: {
      en: 'How to choose a concrete pump for a construction project?',
      zh: '施工项目如何选择混凝土泵？',
    },
    answer: {
      en: 'Start with four catalogue parameters: theoretical delivery capacity, horizontal conveying distance, vertical conveying height, and max aggregate diameter. Then check power type (diesel or electric), machine dimensions and weight for site access. For smaller jobs, Electric 15, Electric 10 Series, Tractor-Driven 4100 or the rural diesel pump may fit. For medium buildings, compare Electric 40 / 50 and Diesel 40 / 50. For longer reach and higher output, compare Electric 80, Electric 60, HBT8018 and Diesel 120. Share pour volume, pipe layout and aggregate size with Pinjin so the team can recommend a suitable listed model.',
      zh: '优先对照四类目录参数：理论输送量、水平输送距离、垂直输送高度、最大骨料粒径；再确认动力形式（柴油/电机）、外形尺寸与整机重量是否便于进场。小型工况可看电动15、电动10系列、拖拉机带动4100或农村柴油泵；中型建筑对照电动40 / 50 与柴油40 / 50；更长距离与更高产量对照电动80、电动60、HBT8018 与柴油120。把浇筑量、管路布置与骨料粒径发给品锦，可按已列机型推荐。',
    },
  },
  {
    id: 'max-horizontal',
    question: {
      en: 'What is the maximum horizontal conveying distance of Pinjin concrete pumps?',
      zh: '品锦混凝土泵最大水平输送距离是多少？',
    },
    answer: {
      en: 'In the current product catalogue, the highest listed horizontal conveying distance is 900 m on the Electric 80 concrete pump (HBT80-1816-110). Other models list shorter ranges according to their design, for example Electric 15 at 60–80 m, Diesel 30 at 60 m, and Electric 60 fine-stone at 200 m. Always select by the specific model page rather than assuming one distance for the whole range.',
      zh: '当前产品目录中，列出的最大水平输送距离为电动80（HBT80-1816-110）的 900 m。其他型号按设计不同，例如电动15 为 60–80 m、柴油30 为 60 m、电动60 细石 200 m。请以具体型号页面参数为准，不要把单一距离套用到全系列。',
    },
  },
  {
    id: 'max-vertical',
    question: {
      en: 'What vertical conveying height can Pinjin pumps reach?',
      zh: '品锦泵的垂直输送高度能到多少？',
    },
    answer: {
      en: 'The highest listed vertical conveying height in the catalogue is 600 m for Electric 60 on fine stone. Diesel 120 lists 500 m. Compact pumps are lower, for example Electric 15 at 15–20 m. Match vertical height to building floors or placement elevation before ordering, and use the figure printed on that model page.',
      zh: '目录中最高列出的垂直输送高度为电动60细石工况的 600 m。柴油120 为 500 m。紧凑型更低，如电动15 为 15–20 m。下单前请按楼层或浇筑高度匹配型号，并以该型号页面公布值为准。',
    },
  },
  {
    id: 'diesel-vs-motor',
    question: {
      en: 'Should I choose a diesel or motor concrete pump?',
      zh: '应该选柴油泵还是电机泵？',
    },
    answer: {
      en: 'Choose by site power availability. Diesel trailer or rural diesel units suit remote or power-limited sites; for example Diesel 50 lists a diesel engine and 30 m³/h output. Electric models suit stable industrial power; Electric 40 lists motor power and 21 m³/h. Confirm local fuel and electricity conditions before selection.',
      zh: '按现场供电选择。柴油拖泵或农村柴油泵适合偏远或供电不便工地，如柴油50列出柴油机与 30 m³/h；电机型适合稳定工业用电，电动40列出电机功率与 21 m³/h。请结合燃油与供电条件选型。',
    },
  },
  {
    id: 'small-pump',
    question: {
      en: 'Which Pinjin models suit small concrete pumping jobs?',
      zh: '哪些品锦型号适合小型混凝土输送工况？',
    },
    answer: {
      en: 'For compact transfer needs, start with Electric 15 (8–10 m³/h, 60–80 m horizontal, 450 kg), Electric 10 Series, Tractor-Driven 4100 or the rural diesel pump. When the job is a diesel trailer at 8–15 m³/h, 16 MPa and vertical 20–60 m, open the 20 Diesel Concrete Pump (4102 / 37 kW, 1500 kg) instead of Diesel 30. These models are lighter than Electric 80 / Diesel 120 class pumps.',
      zh: '紧凑输送可优先看电动15（8–10 m³/h，水平 60–80 m，重量 450 kg）、电动10系列、拖拉机带动4100或农村柴油泵。若是 8–15 m³/h、16 MPa、垂直 20–60 m 的柴油拖泵，请打开 20 型柴油混凝土泵（4102 / 37 kW、1500 kg），不要直接用柴油30。这些型号比电动80 / 柴油120 更轻。',
    },
  },
  {
    id: 'electric-80',
    question: {
      en: 'What is special about the Electric 80 concrete pump?',
      zh: '电动80型混凝土泵有什么特点？',
    },
    answer: {
      en: 'Electric 80 (HBT80-1816-110) is positioned for long-distance conveying among currently listed Pinjin electric pumps. Key parameters include theoretical delivery capacity 60 m³/h, horizontal conveying distance 900 m, vertical conveying height 300 m, outlet pressure 40 MPa, and a 110 kW motor.',
      zh: '在当前目录电动泵中，电动80（HBT80-1816-110）面向长距离输送。主要参数包括理论输送量 60 m³/h、水平输送距离 900 m、垂直输送高度 300 m、出口压力 40 MPa，以及 110 kW 电机。',
    },
  },
  {
    id: 'mortar-machine',
    question: {
      en: 'Do you manufacture mortar spraying machines?',
      zh: '你们是否生产砂浆喷涂机？',
    },
    answer: {
      en: 'Yes. The spraying-machines hub lists Type 311 (4 kW, 2 m³/h, ≤2 mm), Type 511 (7.5 kW, 3 m³/h, ≤6 mm), Type 511 diesel (diesel engine, 3 m³/h, 3–5 MPa, 360 kg; engine kW not printed), the German type (7.5/9 kW, 3–5 m³/h, 8 MPa, ≤5 mm), the double-cylinder plunger unit (9/11 kW, 4 m³/h, 8 MPa), two 380 V hydraulic concrete sprayers (5 m³/h and 7 m³/h, particle ≤8 mm) and a diesel concrete sprayer (5 m³/h, particle ≤6 mm). They are not trailer concrete pumps. Open /products/spraying-machines and match particle size, hose and power, then inquire. No list price.',
      zh: '是。喷涂机分类页列出 311（4 kW、2 m³/h、≤2 mm）、511（7.5 kW、3 m³/h、≤6 mm）、511 柴油机（柴油机、3 m³/h、3–5 MPa、360 kg；不印发动机 kW）、德式机（7.5/9 kW、3–5 m³/h、8 MPa、≤5 mm）、双缸柱塞式（9/11 kW、4 m³/h、8 MPa）、两台 380V 液压混凝土喷涂机（5 m³/h 与 7 m³/h，粒径 ≤8 mm）与一台柴油混凝土喷涂机（5 m³/h，粒径 ≤6 mm）。它们不是拖式混凝土泵。请打开 /products/spraying-machines 对照粒径、管径与动力后再询盘。无公开标价。',
    },
  },
  {
    id: 'plaster-machine',
    question: {
      en: 'What plaster spraying equipment do you offer?',
      zh: '你们有哪些石膏喷涂设备？',
    },
    answer: {
      en: 'The M9 automatic plaster spraying machine is listed on /products/m9-automatic-plaster-spraying-machine: 380 V/50 Hz, 30 L/min, 50 bar, 25 mm hose, 115 L hopper, particle ≤4 mm, 50 m / 20 m. It is not a hydraulic concrete sprayer. Quote only; no published list price.',
      zh: 'M9 全自动石膏喷涂机列在 /products/m9-automatic-plaster-spraying-machine：380V/50Hz、30 L/min、50 bar、管径 25 mm、料斗 115 L、粒径 ≤4 mm、50 m / 20 m。它不是液压混凝土喷涂机。询价报价，无公开标价。',
    },
  },
  {
    id: 'customization',
    question: {
      en: 'Do you support customized concrete pumps or mixer pumps?',
      zh: '是否支持混凝土泵或搅拌泵定制？',
    },
    answer: {
      en: 'Customization starts from a listed electric pump, diesel pump, mixer pump or spraying machine. Buyers can send project requirements—capacity, conveying or spray distance, power type and site constraints—and Pinjin can discuss whether a listed configuration fits or what adjustment is feasible. Unpublished performance figures are not promised.',
      zh: '定制从已列电动泵、柴油泵、搅拌泵或喷涂机出发。欢迎提供产能、输送或喷涂距离、动力形式与场地限制等需求，品锦可基于现有机型讨论适配或可行调整。不承诺未公布的性能数字。',
    },
  },
  {
    id: 'price',
    question: {
      en: 'Can I get a concrete pump price from your China manufacturer?',
      zh: '如何向厂家询价混凝土泵价格？',
    },
    answer: {
      en: 'Product pages do not publish a list price. Send the model, quantity and destination by WhatsApp or email for a confirmed factory quotation. International freight is extra and paid by the buyer.',
      zh: '产品页不公布标价。请通过 WhatsApp 或邮件告知型号、数量与目的地，由工厂确认报价。国际运费另计，由买方承担。',
    },
  },
  {
    id: 'location',
    question: {
      en: 'Where is Pinjin located and can overseas buyers inquire?',
      zh: '品锦工厂在哪里？海外买家能否询盘？',
    },
    answer: {
      en: 'Pinjin is located in Renze Industrial Park, Xingtai City, Hebei Province, China. Located in Xingtai, Hebei, Xingjiawan is known as an important manufacturing area for concrete machinery. Overseas buyers can request quotations by WhatsApp or email with project needs and preferred models.',
      zh: '品锦位于中国河北省邢台市任泽工业园区。邢台邢家湾是中国重要的混凝土机械制造集聚区之一。海外买家可通过 WhatsApp 或邮件说明项目需求与意向型号获取报价。',
    },
  },
  {
    id: 'aggregate',
    question: {
      en: 'What aggregate size can Pinjin concrete pumps handle?',
      zh: '品锦混凝土泵可输送多大骨料？',
    },
    answer: {
      en: 'Max aggregate diameter depends on the model. Catalogue examples include 1–3 cm on Electric 15, ≤2 cm on Electric 80, and 6 cm and below on Diesel 120 and LZ-80. Choosing a pump with insufficient aggregate allowance can cause pipe blockage, so always verify this parameter against your concrete mix.',
      zh: '最大骨料粒径因型号而异。目录示例：电动15 为 1–3 cm，电动80 为 ≤2 cm，柴油120 与 LZ-80 为 6 cm 及以下。骨料允许值不足易堵管，请务必对照配合比核对该参数。',
    },
  },
  {
    id: 'not-suitable',
    question: {
      en: 'What is Pinjin equipment not suitable for?',
      zh: '品锦设备不适用什么工况？',
    },
    answer: {
      en: 'Listed pumps are not truck-mounted placing booms, dedicated mortar sprayers, grout pumps or concrete mixing plants. Electric models need the listed grid supply. Compact frames such as Electric 15 are not substitutes for Electric 60 / 80 high-rise or 900 m rows. Mixer pumps mix and pump on one trailer; they are not a batching-plant line.',
      zh: '已列泵不是车载布料杆、独立砂浆喷涂机、灌浆泵或混凝土搅拌站。电机型需要目录所列电网。电动15一类紧凑机不能替代电动60/80高层或 900 m 行。搅拌泵是同一拖车搅拌并泵送，不是搅拌站产品线。',
    },
  },
  {
    id: 'inquiry-fields',
    question: {
      en: 'What should a quote inquiry include?',
      zh: '报价询盘要带哪些信息？',
    },
    answer: {
      en: 'Send mix or material, maximum aggregate, required output, horizontal and vertical pumping distance, diesel or site voltage/frequency, country, buyer role and timing. Spare parts: part name, DN or outer diameter, and quantity. Use WhatsApp or email. Empty fields can be omitted.',
      zh: '请发送材料/配合比、最大骨料、目标产量、水平与垂直输送距离、柴油或现场电压频率、国家、买家角色与采购时间。配件请带名称、管径或外径与数量。使用 WhatsApp 或邮件。空项可省略。',
    },
  },
  {
    id: 'no-overseas-warehouse',
    question: {
      en: 'Do you have an overseas warehouse or a published dealer network?',
      zh: '是否有海外仓或公开经销网络？',
    },
    answer: {
      en: 'No. Equipment ships from Xingtai. Target-market pages describe catalogue matching for export jobs; they do not mean a local warehouse, exclusive distributors or a global after-sales network.',
      zh: '没有。设备从邢台发货。目标市场页说明的是按目录参数匹配出口工况，不表示当地仓库、独家经销商或全球售后网络。',
    },
  },
];

export function buildFaqPageJsonLd(faqs: FaqItem[], lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: pick(item.question, lang),
      acceptedAnswer: {
        '@type': 'Answer',
        text: pick(item.answer, lang),
      },
    })),
  };
}
