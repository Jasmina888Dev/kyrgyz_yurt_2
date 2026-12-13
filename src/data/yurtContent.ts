import {
  BuildStage,
  CultureChapter,
  InteriorArtifact,
  QuizQuestion,
  YurtComponentInfo,
} from '../types/yurt';

export const MEDIA_ASSETS = {
  heroYurt: '/src/assets/images/hero_kyrgyz_yurt_1797168317532.jpg',
  nomadicJailoo: '/src/assets/images/culture_nomadic_jailoo_1797168318397.jpg',
  shyrdakCraft: '/src/assets/images/culture_shyrdak_craft_1797168317573.jpg',
  dastorkon: '/src/assets/images/culture_dastorkon_hospitality_1797168317465.jpg',
  tundukSky: '/src/assets/images/culture_tunduk_sky_1797168318892.jpg',
  woodcraftKerege: '/src/assets/images/culture_woodcraft_kerege_1797168319132.jpg',
};

export const YURT_COMPONENTS: YurtComponentInfo[] = [
  {
    id: 'kerege',
    order: '01',
    kyrgyzName: 'КЕРЕГЕ',
    englishName: 'Kerege — Collapsible Lattice Wall',
    material: {
      ky: 'Бууга ийилген тал (тал жыгач), чийки тери (көк)',
      en: 'Steam-bent willow wood (tal) bound with rawhide strips (kök)',
    },
    dimensions: {
      ky: '6–12 канат · Бийиктиги ~1.65 м',
      en: '6–12 folding wings (kanat) · ~1.65 m tall',
    },
    description: {
      ky: 'Кереге — боз үйдүн тегерек дубалын түзүүчү бүктөлмө жыгач тор. Ар бир жыгач шиши чийки тери менен байланып, көчкөндө оңой жыйналат, ал эми конгондо кеңири ачылып бекем цилиндр формасын берет.',
      en: 'The kerege forms the circular perimeter wall of the yurt. Narrow willow poles are crossed in a diamond lattice and joined at intersections with rawhide pins, allowing each wing (kanat) to fold compactly onto pack animals during seasonal migration.',
    },
    functionText: {
      ky: 'Чатыр ууктарынан түшкөн вертикалдык жана сыртка түртүүчү күчтү бүт айлана боюнча бирдей бөлүштүрөт.',
      en: 'Distributes the vertical weight and outward thrust of the roof dome evenly around the circular foundation.',
    },
    culturalNote: {
      ky: 'Керегенин көздөрү кенен («тор көз») же тар («жел көз») болуп жасалып, бийик тоонун шамалына туруштук берүүгө ылайыкталат.',
      en: 'Yurt size is traditionally measured by the number of kerege wings — a 6-kanat family yurt or 8–12 kanat ceremonial yurt.',
    },
    accentColor: '#986B45',
  },
  {
    id: 'uuk',
    order: '02',
    kyrgyzName: 'УУК',
    englishName: 'Uuk — Curved Roof Poles',
    material: {
      ky: 'Түз өскөн жаш тал же кайың (төмөнкү учунда ийилген «алаканы» бар)',
      en: 'Young straight willow or birch poles with a steam-bent shoulder curve (alakan)',
    },
    dimensions: {
      ky: '60–110 даана · Узундугу ~2.7–3.2 м',
      en: '60–110 poles · ~2.7–3.2 m length',
    },
    description: {
      ky: 'Кыргыз боз үйүнүн эң айырмалуу белгиси — ууктардын төмөнкү учундагы ийилген «алаканы». Монгол боз үйүнүн түз ууктарынан айырмаланып, кыргыз уугу ийилип барып түндүккө кирет да, ичин бийик жана жарык күмбөзгө айлантат.',
      en: 'The signature grace of the Kyrgyz yurt comes from the bent lower shoulder (alakan) of each uuk pole. Unlike straight rafters elsewhere in Eurasia, Kyrgyz uuk curve upward smoothly before entering the tündük rim, creating a tall, airy dome.',
    },
    functionText: {
      ky: 'Керегенин башы менен түндүктү туташтырып, кардын жана шамалдын басымына чыдай турган ийилчээк күмбөз түзөт.',
      en: 'Bridges the kerege wall heads to the tündük crown, forming a tensioned dome resilient to heavy snow and alpine gales.',
    },
    culturalNote: {
      ky: 'Ууктардын керегеге байланган жери «уук боо» аттуу кооз токулган жиптер менен бекемделет.',
      en: 'Woven woolen ribbons (uuk boo) tie each pole to the lattice wall, adding both structural stability and interior ornament.',
    },
    accentColor: '#986B45',
  },
  {
    id: 'tunduk',
    order: '03',
    kyrgyzName: 'ТҮНДҮК',
    englishName: 'Tündük — Circular Roof Crown',
    material: {
      ky: 'Отко какталып ийилген бекем кайың жыгачы (кайың)',
      en: 'Fire-steamed and bent mature birch wood (kayyng)',
    },
    dimensions: {
      ky: 'Диаметри ~1.2–1.5 м · 3+3 чамбарак',
      en: 'Diameter ~1.2–1.5 m · Crossed chambarak ribs',
    },
    description: {
      ky: 'Түндүк — боз үйдүн эң бийик чокусундагы тегерек жыгач алкак. Анын ичинде кайчылашкан иймек чамбарак жыгачтары күн нурун өткөрүп, түтүндү сыртка чыгарып турат.',
      en: 'The tündük is the heavy bent-birch compression ring at the apex of the dome, spanned by two sets of three arched cross-slats (chambarak) containing chiselled sockets for every roof pole.',
    },
    functionText: {
      ky: 'Бүт ууктардын учун чогултуп кармап турган негизги түйүн, жарык киргизүүчү терезе жана очок түтүнү чыгуучу мор.',
      en: 'Acts as the keystone compression ring locking all uuk poles together, while serving as skylight and natural chimney.',
    },
    culturalNote: {
      ky: 'Кыргыз маданиятында түндүк — үй-бүлөнүн ыйык очогу, муундардын биримдиги жана Кыргыз Республикасынын мамлекеттик туусунун борбордук символу.',
      en: 'Revered as the sacred emblem of family continuity and heritage, the tündük sits at the center of the national flag of Kyrgyzstan.',
    },
    accentColor: '#963E32',
  },
  {
    id: 'bosogo',
    order: '04',
    kyrgyzName: 'БОСОГО',
    englishName: 'Bosogo — Carved Entrance Frame',
    material: {
      ky: 'Оюу түшүрүлгөн жаңгак, карагай же тал жыгачы',
      en: 'Carved walnut, spruce, or willow timber',
    },
    dimensions: {
      ky: 'Туурасы ~0.95 м · Бийиктиги ~1.65 м',
      en: 'Width ~0.95 m · Height ~1.65 m',
    },
    description: {
      ky: 'Босого — эки каптал таяктан, үстүңкү баш босогодон, төмөнкү аяк босогодон жана кош жапма каалгадан турган кире бериш рамкасы. Ал керегенин эки башын бекем туташтырат.',
      en: 'The bosogo is the solid timber portal uniting the two ends of the circular kerege wall. It comprises vertical jambs, an upper lintel, a raised threshold, and double carved wooden doors (kaalga).',
    },
    functionText: {
      ky: 'Кереге айланасын туюктап, кире беришти бекемдейт; жамгыр-шамалдан жана сууктан сактайт.',
      en: 'Locks the circular lattice perimeter into tension and frames the threshold against mountain wind and snow.',
    },
    culturalNote: {
      ky: 'Салт боюнча босогону басып турууга болбойт — ал үйдүн сырткы дүйнө менен ички ыйык мейкиндигинин чеги катары урматталат.',
      en: 'By nomadic custom, visitors never step directly onto the wooden threshold, honoring the boundary between steppe and home.',
    },
    accentColor: '#986B45',
  },
  {
    id: 'tuurduk',
    order: '05',
    kyrgyzName: 'ТУУРДУК',
    englishName: 'Tuurduk — Felt Wall Covering',
    material: {
      ky: 'Күзгү кыркылган кой жүнүнөн уютулган тыгыз кийиз жана тегирич тасмасы',
      en: 'Dense autumn-sheared sheep wool felt secured with patterned tegirich bands',
    },
    dimensions: {
      ky: '3–4 бөлүк кийиз · Калыңдыгы ~1.2–1.5 см',
      en: '3–4 overlapping felt panels · ~1.2–1.5 cm thick',
    },
    description: {
      ky: 'Туурдук — керегенин сыртын айланта жапкан чоң тик бурчтуу ак же боз кийиздер. Сыртынан «тегирич» же «кырчоо» деп аталган оюу-өрнөктүү жазы тасма менен таңылып бекемделет.',
      en: 'Large rectangular sheets of felted sheep wool wrapped around the exterior of the kerege walls, bound tightly by wide patterned woven bands (tegirich and kyrchoo).',
    },
    functionText: {
      ky: 'Жайында сырткы аптаптан салкындык сактайт, кышында жылуулукту кармап, нымдуулукту жөнгө салат.',
      en: 'Provides breathable thermal insulation—keeping the interior cool under summer sun and warm during sub-zero alpine nights.',
    },
    culturalNote: {
      ky: 'Кийиз уютуу — айыл аялдары биргелешип аткарган чоң эмгек майрамы болгон. Ак кийиз менен жабылган үй «Ак өргөө» деп аталган.',
      en: 'Bright white felt yurts (Ak Örgöö) were traditionally crafted for newlyweds and respected leaders, symbolizing purity and hospitality.',
    },
    accentColor: '#E9D8B8',
  },
  {
    id: 'uzuk',
    order: '06',
    kyrgyzName: 'ҮЗҮК',
    englishName: 'Üzük — Felt Roof Covering',
    material: {
      ky: 'Жамгыр өткөрбөс үчүн майлуулугу сакталган тыгыз кой жүнү кийизи',
      en: 'Lanolin-rich dense felted sheep wool',
    },
    dimensions: {
      ky: 'Алдыңкы жана арткы 2 жарым ай формасындагы бөлүк',
      en: '2 curved semicircular panels (front & rear)',
    },
    description: {
      ky: 'Үзүк — ууктардын үстүн түндүктүн четинен керегенин башына чейин жаап туруучу эки чоң трапеция-жарым ай формасындагы кийиз жабуу.',
      en: 'Two sweeping curved felt panels tailored specifically to drape over the conical dome of uuk poles from the edge of the tündük down to the top of the kerege.',
    },
    functionText: {
      ky: 'Күмбөздү нөшөр жаандан, кардан жана тоонун катуу шамалынан коргоп, үстүңкү катмардын суусун сыртка агызат.',
      en: 'Sheds rain and snow along the dome’s curve while sealing the upper roof skeleton against mountain gusts.',
    },
    culturalNote: {
      ky: 'Үзүктүн четтери бекем жиптер менен жээктелип («кыюу»), боолору ички уукка же керегеге байланат.',
      en: 'Reinforced braided wool edges and tension straps anchor the üzük securely even in high-altitude storms.',
    },
    accentColor: '#E9D8B8',
  },
  {
    id: 'tunduk_jabuu',
    order: '07',
    kyrgyzName: 'ТҮНДҮК ЖАБУУ',
    englishName: 'Tündük Jabuu — Roof Opening Cover',
    material: {
      ky: 'Төрт бурчтуу ак кийиз, төрт бурчуна тагылган кыл аркандар',
      en: 'Square white felt cover with four braided wool corner ropes',
    },
    dimensions: {
      ky: '~1.8 × 1.8 м · Төрт боо',
      en: '~1.8 × 1.8 m square · Four tension cords',
    },
    description: {
      ky: 'Түндүк жабуу — түндүктүн үстүн жаап же ачып коюуга ылайыкталган төрт бурчтуу кийиз. Эртең менен бир бурчу жип менен тартылып ачылып, түнү же жаанда кайра жабылат.',
      en: 'A square felt flap resting atop the tündük with long corner ropes reaching the ground. Pulled back by a single cord at dawn to let sunlight in, and drawn shut during rain or freezing nights.',
    },
    functionText: {
      ky: 'Ички аба алмашууну, жарыкты, жылуулукту жана түтүн чыгуусун бир адам эле жерде туруп башкарууга мүмкүндүк берет.',
      en: 'Allows one person to regulate ventilation, daylight, smoke exit, and heat retention from ground level.',
    },
    culturalNote: {
      ky: 'Кыргыз тилинде «Түндүгүң ачык болсун» деген бата үйдө кут, тынчтык жана өмүр улансын деген тилекти билдирет.',
      en: 'Opening the tündük jabuu at sunrise marks the start of the nomadic day; leaving the hearth dark is a sign of distress.',
    },
    accentColor: '#963E32',
  },
];

export const BUILD_STAGES: BuildStage[] = [
  {
    id: 'stage-kerege',
    stepNumber: 1,
    partId: 'kerege',
    title: {
      ky: '1-баскыч: Кереге жаюу жана босогону коюу',
      en: 'Stage 1: Place the Kerege & Entrance Frame',
    },
    instruction: {
      ky: 'Алгач тегиз жерге кийиз-чий төшөп, бүктөлмө жыгач дубалды тегерек кылып жайып, эшик алкагына бекитиш керек. Кайсы бөлүктү тандайсыз?',
      en: 'Every Kyrgyz yurt begins on level ground by expanding the collapsible wooden lattice walls in a circle and joining them to the door frame. Choose the first structural layer:',
    },
    hint: {
      ky: 'Кеңеш: Жерге алгач дубалдын жыгач торун (Кереге) коюшат.',
      en: 'Hint: Start with the collapsible willow lattice wall (Kerege).',
    },
    successNote: {
      ky: 'Азаматсыз! Кереге канаттары тегерек болуп жайылып, босого менен туюкталды.',
      en: 'Well done! The kerege wings form a sturdy circular perimeter anchored at the bosogo doorway.',
    },
    options: [
      {
        id: 'opt-kerege',
        label: { ky: 'Кереге (жыгач дубал) жана Босого', en: 'Kerege Lattice Wall & Bosogo Frame' },
        materialTag: { ky: 'Ийилген тал · Чийки тери', en: 'Willow Lattice · Rawhide' },
        isCorrect: true,
        errorFeedback: { ky: '', en: '' },
      },
      {
        id: 'opt-uzuk-early',
        label: { ky: 'Үзүк (чатыр кийизи)', en: 'Üzük Felt Roof Panels' },
        materialTag: { ky: 'Кой жүнү кийизи', en: 'Sheep Wool Felt' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Азыр эрте! Ууктар коюла электе чатыр кийизин жабууга мүмкүн эмес.',
          en: 'Too early! Felt roof panels cannot stand without the wooden frame beneath them.',
        },
      },
      {
        id: 'opt-tunduk-early',
        label: { ky: 'Түндүк (чоку алкагы)', en: 'Tündük Roof Crown' },
        materialTag: { ky: 'Кайың жыгачы', en: 'Bent Birch Wood' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Кереге дубалы жайыла электе түндүктү көтөрсөк, ууктарды сайганга таяныч жок болот.',
          en: 'Before raising the tündük crown, the circular kerege wall must be anchored first.',
        },
      },
    ],
  },
  {
    id: 'stage-tunduk',
    stepNumber: 2,
    partId: 'tunduk',
    title: {
      ky: '2-баскыч: Түндүк көтөрүү',
      en: 'Stage 2: Position the Tündük Crown',
    },
    instruction: {
      ky: 'Кереге даяр болгон соң, узун «бакан» шыргыйы менен борборго боз үйдүн эң жогорку тегерек алкагын көтөрүшөт. Кайсы бөлүктү көтөрөбүз?',
      en: 'Once the lattice wall stands, builders use a forked pole (bakan) to hoist the heavy wooden sky-ring high over the center. Which element goes up now?',
    },
    hint: {
      ky: 'Кеңеш: Бул кайыңдан ийилген, кайчылаш чамбарактуу тегерек чоку.',
      en: 'Hint: Select the circular bent-birch crown with crossed ribs.',
    },
    successNote: {
      ky: 'Эң сонун! Түндүк асманга карап, ортодо бекем кармалып турат.',
      en: 'Excellent! The tündük crown is poised above the center, ready to receive the roof poles.',
    },
    options: [
      {
        id: 'opt-tuurduk-2',
        label: { ky: 'Туурдук (дубал кийизи)', en: 'Tuurduk Wall Felt' },
        materialTag: { ky: 'Кой жүнү', en: 'Wool Felt' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Жок, адегенде жыгач сөөгү толук тургузулушу керек — кийиз кийин жабылат.',
          en: 'Not yet — the full wooden skeleton must be erected before wrapping any felt.',
        },
      },
      {
        id: 'opt-tunduk',
        label: { ky: 'Түндүк (күмбөздүн тегерек чокусу)', en: 'Tündük Circular Crown' },
        materialTag: { ky: 'Кайың жыгачы · Чамбарак', en: 'Birch Ring · Chambarak' },
        isCorrect: true,
        errorFeedback: { ky: '', en: '' },
      },
      {
        id: 'opt-shyrdak-2',
        label: { ky: 'Шырдак килемдери', en: 'Shyrdak Floor Carpets' },
        materialTag: { ky: 'Оймолуу кийиз', en: 'Mosaic Felt' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Килемдер боз үйдүн чатыры жабылгандан кийин эң акырында төшөлөт.',
          en: 'Floor carpets are laid last after the roof protects the interior from weather.',
        },
      },
    ],
  },
  {
    id: 'stage-uuk',
    stepNumber: 3,
    partId: 'uuk',
    title: {
      ky: '3-баскыч: Уук саюу',
      en: 'Stage 3: Connect the Uuk Roof Poles',
    },
    instruction: {
      ky: 'Эми түндүктүн көзөнөктөрүнө узун, төмөн жагы ийилген чатыр устундарын сайып, экинчи учун керегенин башына байлоо керек.',
      en: 'Now connect the hoisted tündük to the kerege walls by inserting dozens of curved wooden roof poles around the full circle.',
    },
    hint: {
      ky: 'Кеңеш: Бул кыргыз боз үйүнө бийик күмбөз формасын берген ийилген жыгач устундар.',
      en: 'Hint: Look for the curved wooden rafters with bent shoulders (alakan).',
    },
    successNote: {
      ky: 'Мыкты! Бардык ууктар сайылып, тегерек боз үйдүн жыгач сөөгү толук калыптанды.',
      en: 'Splendid! The curved uuk poles lock the tündük and kerege into a self-supporting dome.',
    },
    options: [
      {
        id: 'opt-uuk',
        label: { ky: 'Уук (ийилген чатыр устундары)', en: 'Uuk Curved Roof Poles' },
        materialTag: { ky: 'Тал же кайың · Уук боо', en: 'Willow/Birch · Woven Ties' },
        isCorrect: true,
        errorFeedback: { ky: '', en: '' },
      },
      {
        id: 'opt-jabuu-3',
        label: { ky: 'Түндүк жабуу', en: 'Tündük Jabuu Roof Flap' },
        materialTag: { ky: 'Ак кийиз', en: 'White Felt' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Ууктар сайылмайынча түндүк жалгыз туруп калат. Адегенде уук сайыңыз!',
          en: 'The roof poles must connect the crown to the walls before any felt cover goes on.',
        },
      },
      {
        id: 'opt-dastorkon-3',
        label: { ky: 'Дасторкон жана сандык', en: 'Dastorkon & Wooden Chests' },
        materialTag: { ky: 'Жасалга буюмдары', en: 'Interior Furnishings' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Ички буюмдар боз үй толук жабылгандан кийин киргизилет.',
          en: 'Furnishings are arranged only after the roof skeleton and felt layers are finished.',
        },
      },
    ],
  },
  {
    id: 'stage-felt',
    stepNumber: 4,
    partId: 'tuurduk',
    title: {
      ky: '4-баскыч: Кийиз жабуу (Туурдук, Үзүк, Жабуу)',
      en: 'Stage 4: Add the Felt Coverings',
    },
    instruction: {
      ky: 'Жыгач сөөгү бекем турду! Эми шамал, жаан жана суук өтпөс үчүн дубалды, чатырды жана түндүктү тыгыз кой жүнүнөн уютулган кийиздер менен жабабыз.',
      en: 'The wooden skeleton is complete. Now wrap the outer walls, drape the dome, and fit the skylight cover with dense sheep-wool felt secured by patterned woven bands.',
    },
    hint: {
      ky: 'Кеңеш: Туурдук, үзүк, түндүк жабуу жана тегирич тасмасын тандаңыз.',
      en: 'Hint: Select the layered wool felt ensemble (Tuurduk, Üzük, Tündük Jabuu).',
    },
    successNote: {
      ky: 'Керемет! Аппак боз үй тоо шамалынан ишенимдүү корголду.',
      en: 'Magnificent! The luminous white wool felt now shelters the entire structure.',
    },
    options: [
      {
        id: 'opt-interior-4',
        label: { ky: 'Төр жасалгасы: шырдак жана туш кийиз', en: 'Interior Textiles: Shyrdak & Tush Kiyiz' },
        materialTag: { ky: 'Ички жасалга', en: 'Interior Decor' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Алгач сырткы кийиз жабууларын жаап, үйдү суук-жаандан тосуу зарыл.',
          en: 'Seal the exterior with felt coverings first before furnishing the inside.',
        },
      },
      {
        id: 'opt-felt-4',
        label: { ky: 'Туурдук, Үзүк, Түндүк жабуу жана Тегирич', en: 'Tuurduk, Üzük, Tündük Cover & Tegirich Band' },
        materialTag: { ky: 'Тыгыз ак кийиз · Оюулуу тасма', en: 'Sheep Felt · Woven Band' },
        isCorrect: true,
        errorFeedback: { ky: '', en: '' },
      },
      {
        id: 'opt-kerege-4',
        label: { ky: 'Кошумча кереге канаты', en: 'Extra Kerege Wing' },
        materialTag: { ky: 'Тал жыгачы', en: 'Willow Wood' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Кереге 1-баскычта эле коюлган. Азыр кийиз жабуу кезеги!',
          en: 'The kerege walls are already set. Now it is time for the insulating felt layers.',
        },
      },
    ],
  },
  {
    id: 'stage-interior',
    stepNumber: 5,
    partId: 'interior',
    title: {
      ky: '5-баскыч: Боз үйдүн ичин жасалгалоо',
      en: 'Stage 5: Decorate the Interior',
    },
    instruction: {
      ky: 'Эң жагымдуу учур! Төргө сандыктарды тизип, жерге шырдак менен ала-кийиз төшөп, керегеге туш кийиз илип, ортого дасторкон жаялы.',
      en: 'The final step brings warmth and hospitality inside: lay out shyrdak carpets, stack wooden chests at the tör, hang embroidered tush kiyiz, and spread the dastorkon.',
    },
    hint: {
      ky: 'Кеңеш: Ички салттуу буюмдардын топтомун тандаңыз.',
      en: 'Hint: Choose the complete traditional Kyrgyz interior furnishings set.',
    },
    successNote: {
      ky: 'Бүттү! Боз үйдө очок жагылып, төр конокторго ачылды.',
      en: 'Complete! The hearth glows and the Boz Üy welcomes guests with timeless warmth.',
    },
    options: [
      {
        id: 'opt-interior-5',
        label: {
          ky: 'Шырдак, Ала-кийиз, Сандык, Туш кийиз жана Дасторкон',
          en: 'Shyrdak, Ala-kiyiz, Sandyk Chests, Tush Kiyiz & Dastorkon',
        },
        materialTag: { ky: 'Улуттук кол өнөрчүлүк', en: 'Traditional Textiles & Woodwork' },
        isCorrect: true,
        errorFeedback: { ky: '', en: '' },
      },
      {
        id: 'opt-uuk-5',
        label: { ky: 'Чатыр ууктары', en: 'Extra Uuk Roof Poles' },
        materialTag: { ky: 'Кайың жыгачы', en: 'Birch Wood' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Ууктар эчак эле чатырга орнотулган. Азыр үйдүн ичин кооздойбуз!',
          en: 'The roof frame is already built. Choose the interior carpets, chests, and dastorkon.',
        },
      },
      {
        id: 'opt-bosogo-5',
        label: { ky: 'Сырткы эшик босогосу', en: 'Exterior Bosogo Frame' },
        materialTag: { ky: 'Оюулуу жыгач', en: 'Carved Timber' },
        isCorrect: false,
        errorFeedback: {
          ky: 'Босого 1-баскычта орнотулган. Ички жасалгаларды тандаңыз.',
          en: 'The doorway frame was set in Stage 1. Select the interior furnishings.',
        },
      },
    ],
  },
];

export const INTERIOR_ARTIFACTS: InteriorArtifact[] = [
  {
    id: 'shyrdak',
    kyrgyzName: 'Шырдак',
    englishName: 'Shyrdak — Mosaic Felt Carpet',
    zone: { ky: 'Төр жана бүт таман бети', en: 'Floor & Tör Honor Area' },
    yaw: 0,
    pitch: -26,
    material: {
      ky: 'Боёлгон кой жүнү, жүн жип («жээк»), бириктирилип шырылган эки кат кийиз',
      en: 'Hand-dyed sheep wool felt inlaid with contrasting mosaic motifs and quilted stitching',
    },
    functionText: {
      ky: 'Жердин суугун өткөрбөй жылуулук берет жана конокторго жайлуу орун түзөт.',
      en: 'Insulates the yurt floor from cold mountain earth while creating a soft seating surface.',
    },
    culturalSignificance: {
      ky: 'ЮНЕСКО тизмесине кирген кыргыздын эң баалуу кол өнөрчүлүк мурасы; «кочкор мүйүз» оюусу берекени билдирет.',
      en: 'Inscribed by UNESCO as Urgent Safeguarding Intangible Heritage; its kochkor müyüz motifs symbolize pastoral prosperity.',
    },
  },
  {
    id: 'ala_kiyiz',
    kyrgyzName: 'Ала-кийиз',
    englishName: 'Ala-Kiyiz — Rolled Wool Felt Rug',
    zone: { ky: 'Каптал таман жана отуруу аймагы', en: 'Side Perimeter Floor' },
    yaw: -68,
    pitch: -22,
    material: {
      ky: 'Табигый боёкторго боёлгон жумшак жүн нымдуу ыкма менен бир бүтүнгө уютулат',
      en: 'Dyed loose wool fibers felted directly together through rolling and hot water pressing',
    },
    functionText: {
      ky: 'Шырдактын үстүнө же капталдарга салынып, жумшак жана ным тартпас төшөнчү катары кызмат кылат.',
      en: 'Adds plush warmth beneath seating cushions and along the circular wall base.',
    },
    culturalSignificance: {
      ky: 'Ар бир ала-кийиздин сүрөтү кайталангыс жумшак чекке ээ болуп, уз айымдын чеберчилигин көрсөтөт.',
      en: 'Its organically blended edges reflect the spontaneous artistry of Kyrgyz women working collaboratively.',
    },
  },
  {
    id: 'sandyk',
    kyrgyzName: 'Сандык жана Жүк',
    englishName: 'Sandyk & Jük — Painted Chests & Stacked Quilts',
    zone: { ky: 'Төр (эшикке маңдайлаш)', en: 'Tör (Directly Opposite Entrance)' },
    yaw: 10,
    pitch: -4,
    material: {
      ky: 'Калай бастырылган же оюу-чиймеленген карагай сандык, үстүндө шырдак-төшөктөр',
      en: 'Carved or tin-ornamented pine chests topped with neatly folded silk and cotton quilts (juurkan)',
    },
    functionText: {
      ky: 'Баалуу буюмдарды, кийим-кечектерди сактайт; көчкөндө төөгө же атка жүктөөгө ыңгайлуу.',
      en: 'Stores family heirlooms, ceremonial attire, and bedding in transport-ready chests.',
    },
    culturalSignificance: {
      ky: 'Төрдөгү жыйылган жүктүн бийиктиги жана тыкандыгы үй-бүлөнүн берекесин жана кожойкенин тыңдыгын көрсөтөт.',
      en: 'A tall, neatly aligned jük stack at the tör is a traditional mark of household order and hospitality.',
    },
  },
  {
    id: 'tush_kiyiz',
    kyrgyzName: 'Туш кийиз',
    englishName: 'Tush Kiyiz — Embroidered Wall Hanging',
    zone: { ky: 'Төр үстүндөгү кереге бети', en: 'Wall Above the Tör' },
    yaw: -16,
    pitch: 6,
    material: {
      ky: 'Жибек жип менен саймаланган баркыт же нооту кездеме',
      en: 'Velvet and wool cloth richly embroidered with silk thread in floral and horn patterns',
    },
    functionText: {
      ky: 'Керегеге илинип, үйдүн ичин кооздоп, дубал тараптан келген желден коргойт.',
      en: 'Adorns the wall behind guests of honor while dampening drafts through the lattice.',
    },
    culturalSignificance: {
      ky: 'Кыздын себине энеси же эжелери тарабынан сайылып берилип, энелик ак батаны сактайт.',
      en: 'Traditionally embroidered by mothers and aunts for a bride’s dowry as a lifelong blessing.',
    },
  },
  {
    id: 'dastorkon',
    kyrgyzName: 'Дасторкон',
    englishName: 'Dastorkon — Ceremonial Tablecloth',
    zone: { ky: 'Ортоңку конок аймагы', en: 'Center Seating Area' },
    yaw: 48,
    pitch: -20,
    material: {
      ky: 'Кең жазы кездеме, боорсок, сары май, курут, кымыз куюлган көөкөр жана чынылар',
      en: 'Woven cloth spread with golden boorsok bread, kurut, mountain honey, tea pialas, and kymyz',
    },
    functionText: {
      ky: 'Ар бир келген коноктун алдына дароо жайылып, сый тамак тартууланат.',
      en: 'Spread upon the floor carpets whenever guests arrive to share bread, tea, and fermented mare’s milk.',
    },
    culturalSignificance: {
      ky: 'Кыргыз элинде «Дасторконуң жайылуу болсун» деген сөз ачык жүрөктүүлүктү жана берекелүү меймандостукту туюнтат.',
      en: 'Symbolizes sacred nomadic hospitality: no traveler passes a yurt without being invited to the dastorkon.',
    },
  },
  {
    id: 'tunduk_ceiling',
    kyrgyzName: 'Түндүк (ички көрүнүш)',
    englishName: 'Tündük Skylight & Uuk Dome',
    zone: { ky: 'Чатырдын эң жогорку борбору', en: 'Apex Overhead' },
    yaw: 0,
    pitch: 42,
    material: {
      ky: 'Ышталган кайың түндүк, нурдай тараган ууктар жана оймолуу тегирич-боолор',
      en: 'Seasoned birch ring, radiating curved uuk rafters, and patterned woven ceiling ribbons (boo)',
    },
    functionText: {
      ky: 'Боз үйгө табигый күн нурун жана таза тоо абасын киргизет, убакытты күн нурунун кыймылы менен өлчөйт.',
      en: 'Channels daylight and mountain air into the home; sunlight moving across the floor acts as a natural sundial.',
    },
    culturalSignificance: {
      ky: 'Түндүктөн көрүнгөн көк асман — адам менен жаратылыштын түздөн-түз байланышын символдоштурат.',
      en: 'Frames the open alpine sky directly above the hearth, connecting the family home to the cosmos.',
    },
  },
  {
    id: 'komuz',
    kyrgyzName: 'Комуз жана Эр жак шаймандары',
    englishName: 'Komuz Lute & Equestrian Gear',
    zone: { ky: 'Эр жак (сол тарап)', en: 'Er Jak (Men’s Side · Left)' },
    yaw: -115,
    pitch: -2,
    material: {
      ky: 'Өрүк жыгачынан чабылган үч кылдуу комуз, күмүш чегеленген ээр жана камчы',
      en: 'Three-stringed apricot-wood komuz lute alongside silver-inlaid saddle and braided whip',
    },
    functionText: {
      ky: 'Кечкисин очок боюнда күү чертип, элдик дастандарды айтууга жана жол жүрүүгө даяр турат.',
      en: 'Provides evening music and storytelling around the hearth while keeping riding tack protected indoors.',
    },
    culturalSignificance: {
      ky: 'Комуз күүлөрү кыргыздын тарыхын, тоо-таштын добушун жана көчмөн рухун сактап келет.',
      en: 'The komuz carries centuries of oral epic poetry and mountain melodies inside the yurt.',
    },
  },
  {
    id: 'sabaa_chiy',
    kyrgyzName: 'Чыгдан, Сабаа жана Жыгач идиштер',
    englishName: 'Chygdan Reed Screen & Kymyz Vessels',
    zone: { ky: 'Эпчи жак (оң тарап)', en: 'Epchi Jak (Women’s Side · Right)' },
    yaw: 112,
    pitch: -8,
    material: {
      ky: 'Түркүн түстүү жүн оролгон чий капкак, жылкы терисинен тигилген сабаа, арча чара',
      en: 'Wool-wrapped chiy reed screen, smoked horsehide kymyz churn (sabaa), and carved wooden bowls',
    },
    functionText: {
      ky: 'Ашкана идиштерин таза сактап, кымыз ачытууга жана күнүмдүк тамак даярдоого колдонулат.',
      en: 'Organizes culinary tools behind a patterned reed partition and ferments traditional kymyz.',
    },
    culturalSignificance: {
      ky: 'Чырмалган чий өрнөктөрү боз үйдүн ичин бөлүп турган сулуу көркөм парда милдетин аткарат.',
      en: 'Chiy weaving turns humble steppe reeds into shimmering geometric screens unique to Central Asia.',
    },
  },
];

export const CULTURE_CHAPTERS: CultureChapter[] = [
  {
    id: 'nomadic-lifestyle',
    index: '01',
    title: {
      ky: 'Көчмөн жашоо образы жана Жайлоо',
      en: 'Nomadic Rhythm & High-Mountain Jailoo',
    },
    subtitle: {
      ky: 'Жыл мезгилине жараша бийик тоо жайыттарына көчүү маданияты',
      en: 'Vertical transhumance across the Tien Shan valleys',
    },
    image: MEDIA_ASSETS.nomadicJailoo,
    imageCaption: {
      ky: 'Сүрөт 1 — Бийик тоолуу көл жээгиндеги жайлоого тигилген кыргыз боз үйлөрү',
      en: 'Fig. 1 — Traditional white Boz Üy encampment beside an alpine Tien Shan lake',
    },
    summary: {
      ky: 'Кыргыз эли кылымдар бою жаратылыштын ыргагына ылайык кыштоодон жаздоого, андан бийик жайлоого көчүп-конуп жашаган.',
      en: 'For centuries, Kyrgyz pastoralists moved vertically with the seasons—from sheltered winter valleys (kyshtoo) to lush summer alpine pastures (jailoo).',
    },
    paragraphs: [
      {
        ky: 'Боз үй дал ушул көчмөн турмуштун талабынан жаралган архитектуралык керемет. Бир үй-бүлөнүн турак жайын эки-үч сааттын ичинде тигип, кайра жыйнап, ат же төөгө жүктөп кетүүгө болот.',
        en: 'The Boz Üy evolved directly from this mobile way of life. A complete family dwelling can be dismantled or erected in roughly two to three hours and carried by two horses or camels without leaving scars on the meadow.',
      },
      {
        ky: 'Тегерек формасы бийик тоолордогу катуу шамалды айланып өткөрсө, табигый кийиз менен жыгач курамы айлана-чөйрөгө эч кандай зыян келтирбейт.',
        en: 'Its aerodynamic dome deflects fierce mountain winds around its perimeter, while every element—willow, birch, rawhide, and sheep wool—returns harmlessly to the earth.',
      },
    ],
    keyFactLabel: { ky: 'Тигүү убактысы', en: 'Assembly Time' },
    keyFactValue: { ky: '2–3 саат (үй-бүлө күчү менен)', en: '2–3 hours by family & neighbors' },
  },
  {
    id: 'hospitality',
    index: '02',
    title: {
      ky: 'Меймандостук салты жана Дасторкон',
      en: 'Sacred Hospitality & The Dastorkon',
    },
    subtitle: {
      ky: 'Алыскы жолоочуну сыйлоонун байыркы көчмөн адеби',
      en: 'Welcoming every traveler beneath the open dome',
    },
    image: MEDIA_ASSETS.dastorkon,
    imageCaption: {
      ky: 'Сүрөт 2 — Боз үй ичинде боорсок, кымыз жана чай коюлган салттуу дасторкон',
      en: 'Fig. 2 — Traditional dastorkon spread with golden boorsok, tea pialas, and kymyz',
    },
    summary: {
      ky: '«Конок — Кудайдын элчиси» деген ишеним кыргыз коомундагы эң бийик адеп-ахлак эрежеси болуп саналат.',
      en: 'In Kyrgyz tradition, a guest arrives as a sacred blessing; hospitality in the mountain steppe was both moral duty and mutual survival.',
    },
    paragraphs: [
      {
        ky: 'Боз үйгө кирген ар бир мейманга алгач очок боюнан жылуу чай, ысык боорсок, сары май жана жайлоонун кымызы сунулат. Конок эч качан ким экенин же кайда баратканын сураганга чейин ачка калтырылбайт.',
        en: 'Every visitor stepping across the bosogo is immediately seated toward the honored tör and offered hot tea, freshly fried boorsok bread, clotted cream, and cool kymyz before any questions are asked.',
      },
      {
        ky: 'Боз үйдүн ачык эшиги жана үстүндөгү түтүнү алыстан келе жаткан жолоочуга үйдө жашоо бар экенин, коломто жылуу экенин кабарлап турган.',
        en: 'A ribbon of smoke curling from the tündük signaled across kilometers of valley that warmth, shelter, and bread awaited anyone on the trail.',
      },
    ],
    keyFactLabel: { ky: 'Ардактуу орун', en: 'Honor Seating' },
    keyFactValue: { ky: 'Төр (эшикке маңдайлаш)', en: 'Tör (opposite the doorway)' },
  },
  {
    id: 'craftsmanship',
    index: '03',
    title: {
      ky: 'Боз үй жасоо өнөрү — Устачылык',
      en: 'Master Woodcraft — The Üy Chyy Craft',
    },
    subtitle: {
      ky: 'Бир да темир мыксыз ийилген жыгач инженериясы',
      en: 'Steam-bent willow & birch joinery without a single nail',
    },
    image: MEDIA_ASSETS.woodcraftKerege,
    imageCaption: {
      ky: 'Сүрөт 3 — Устаканада босого жыгачын оюп жаткан уста жана даяр кереге канаты',
      en: 'Fig. 3 — Master yurt maker carving a bosogo door jamb beside a finished kerege wing',
    },
    summary: {
      ky: 'Кыргыз боз үйүнүн жыгач сөөгүн жасаган усталар («үйчү» усталар) жыгачтын ийилчээктигин, кургатуу мөөнөтүн жана оордук бөлүштүрүүнү мыкты билишкен.',
      en: 'Master yurt woodworkers (üychü) combine forestry, steam-bending geometry, and relief carving to construct a frame resilient enough for decades of travel.',
    },
    paragraphs: [
      {
        ky: 'Тал жана кайың жыгачтары кесилген соң оттун табына же нымдуу тезекке коюлуп жумшартылат да, атайын «тез» деп аталган жыгач станокто ийилет. Бул ыкма жыгач булаларын сындырбай, тескерисинче тыгыз жана серпилгич кылат.',
        en: 'Green willow and birch trunks are heated in damp smoke or embers, then pulled smoothly in a wooden bending jig (tez). This preserves continuous wood grain rather than cutting joints across fibers.',
      },
      {
        ky: 'Кереге көздөрү темир мык менен эмес, нымдуу чийки тери («көк») менен байланат; кургаган сайын тери тартылып, темирден да ишенимдүү бирикме жаратат.',
        en: 'Instead of metal nails that rust or split wood under tension, rawhide pins (kök) are threaded wet through drilled lattice holes and shrink tight as they dry.',
      },
    ],
    keyFactLabel: { ky: 'Өмүр мөөнөтү', en: 'Frame Longevity' },
    keyFactValue: { ky: '50–80 жыл (туура сакталса)', en: '50–80 years across generations' },
  },
  {
    id: 'felt-traditions',
    index: '04',
    title: {
      ky: 'Шырдак, Ала-кийиз жана Салттуу ууздук',
      en: 'Shyrdak & Ala-Kiyiz Felt Mastery',
    },
    subtitle: {
      ky: 'Кой жүнүнөн жасалган көркөм полотнолор',
      en: 'UNESCO-recognized wool felt mosaic traditions',
    },
    image: MEDIA_ASSETS.shyrdakCraft,
    imageCaption: {
      ky: 'Сүрөт 4 — Кочкор мүйүз оюусу түшүрүлгөн шырдакты шырып жаткан уз чебер',
      en: 'Fig. 4 — Master artisan hand-stitching a traditional crimson and ivory shyrdak rug',
    },
    summary: {
      ky: 'Кийиз басуу жана шырдак жасоо кыргыз аялдарынын жамааттык өнөрү болуп, ар бир үй-бүлөгө жылуулук жана көркөм маанай тартуулайт.',
      en: 'Felt making unites entire villages of women who card, dye, roll, cut, and quilt sheep wool into waterproof coverings and heirloom floor art.',
    },
    paragraphs: [
      {
        ky: 'Шырдак жасоодо эки түрдүү боёлгон кийиз кабатталып коюлуп, бир эле учурда курч бычак менен кесилет. Ошондо оң жана терс түстөр бири-бирине калдыксыз кыналышып («оюу кыйыштыруу»), эки башка түстөгү жуп килем жаралат.',
        en: 'To craft a shyrdak, two contrasting felt sheets are stacked and carved together with a sharp knife so positive and negative motifs interlock seamlessly without waste—producing a balanced pair of rugs.',
      },
      {
        ky: 'Кызыл, кочкул жашыл, күрөң, ак жана сары түстөр мурун тоо өсүмдүктөрүнөн, курут-кабыктардан жана минералдардан алынган табигый боёктор менен боёлгон.',
        en: 'Deep heritage reds, forest greens, natural ivory, and earth browns were traditionally obtained from mountain roots, walnut husks, barberry, and natural fleece tones.',
      },
    ],
    keyFactLabel: { ky: 'ЮНЕСКО статусу', en: 'UNESCO Recognition' },
    keyFactValue: { ky: '2012-ж. (Шырдак жана Ала-кийиз)', en: '2012 · Intangible Cultural Heritage' },
  },
  {
    id: 'tunduk-symbolism',
    index: '05',
    title: {
      ky: 'Түндүктүн философиясы жана символикасы',
      en: 'Symbolism of the Tündük & Cosmos',
    },
    subtitle: {
      ky: 'Көчмөн дүйнө таанымындагы аалам менен үй-бүлөнүн түйүнү',
      en: 'The sky-crown uniting hearth, clan, and open heaven',
    },
    image: MEDIA_ASSETS.tundukSky,
    imageCaption: {
      ky: 'Сүрөт 5 — Боз үйдүн ичинен түндүк жана ууктар аркылуу ачылган Ала-Тоо асманы',
      en: 'Fig. 5 — Looking straight up through the birch tündük toward the alpine sky',
    },
    summary: {
      ky: 'Түндүк — жөн гана чатыр тешиги эмес, кыргыз элинин укум-тукумунун, тынчтыгынын жана ата конушунун эң ыйык белгиси.',
      en: 'More than an engineering keystone, the tündük embodies family lineage, cosmic order, and the enduring homeland of the Kyrgyz people.',
    },
    paragraphs: [
      {
        ky: 'Салт боюнча ата-эненин улуу мурасы кенже уулга («керегеге ээ, түндүк ээси») калып, түндүктү муундан муунга көчүрүп жеткирүү урматтуу милдет болгон. Жаңы үй-бүлө курулганда да «Түндүгүң бийик болсун» деп ак бата берилет.',
        en: 'A family’s tündük was cherished across generations; elders blessed newlyweds with the wish “May your tündük stand high,” wishing stability, warmth, and descendants.',
      },
      {
        ky: 'Кайчылашкан үч-үчтөн чамбарак сызыктары дүйнөнүн төрт тарабын жана ааламдын тең салмактуулугун чагылдырса, тегерек алкагы биримдикти билдирет. Дал ушул ыйык белги Кыргызстандын мамлекеттик туусунда жаркырап турат.',
        en: 'Its circular rim represents unity and the sun’s path, while the crossed chambarak slats evoke balance across the four directions—immortalized today on the flag of Kyrgyzstan.',
      },
    ],
    keyFactLabel: { ky: 'Мамлекеттик символ', en: 'National Emblem' },
    keyFactValue: { ky: 'КР мамлекеттик туусунун борбору', en: 'Central emblem of the Kyrgyz Flag' },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: { ky: 'Архитектура', en: 'Architecture' },
    question: {
      ky: 'Кыргыз боз үйүнүн тегерек жыгач тор дубалы эмне деп аталат?',
      en: 'What is the collapsible circular wooden lattice wall of a Kyrgyz yurt called?',
    },
    options: [
      { ky: 'Уук', en: 'Uuk' },
      { ky: 'Кереге', en: 'Kerege' },
      { ky: 'Үзүк', en: 'Üzük' },
      { ky: 'Туурдук', en: 'Tuurduk' },
    ],
    correctIndex: 1,
    explanation: {
      ky: 'Кереге — бууга ийилген талдан жасалып, бүктөлүп-жайылып туруучу боз үйдүн тегерек дубалы.',
      en: 'The kerege is the folding willow lattice wall that forms the circular perimeter of the yurt.',
    },
  },
  {
    id: 2,
    topic: { ky: 'Архитектура', en: 'Architecture' },
    question: {
      ky: 'Кыргыз боз үйүн монгол боз үйүнөн айырмалаган эң негизги чатыр устуну кайсы?',
      en: 'Which structural feature gives the Kyrgyz yurt its tall, rounded dome compared to straight-roofed yurts?',
    },
    options: [
      { ky: 'Төмөнкү учунда ийилген «алаканы» бар ууктар', en: 'Curved uuk roof poles with a bent lower shoulder (alakan)' },
      { ky: 'Темирден жасалган тирөөч мамылар', en: 'Iron support pillars inside the center' },
      { ky: 'Тегиз төрт бурчтуу чатыр', en: 'Flat rectangular roof beams' },
      { ky: 'Жалпак таш дубалдар', en: 'Stacked stone foundation walls' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Кыргыз ууктарынын төмөнкү бөлүгү ийилгендиктен («алакан»), боз үй бийик, кооз күмбөз формасына ээ болот.',
      en: 'The bent shoulder (alakan) of Kyrgyz uuk poles arches smoothly upward, creating the iconic dome silhouette.',
    },
  },
  {
    id: 3,
    topic: { ky: 'Материалдар', en: 'Materials' },
    question: {
      ky: 'Салттуу керегенин жыгач көздөрү бири-бирине эмне менен байланат?',
      en: 'How are the wooden lattice intersections of a traditional kerege fastened without nails?',
    },
    options: [
      { ky: 'Жез зым менен', en: 'Copper wire' },
      { ky: 'Нымдуу чийки тери («көк») менен', en: 'Wet rawhide leather strips (kök)' },
      { ky: 'Жыгач желим менен', en: 'Pine resin glue' },
      { ky: 'Чоюн бурамалар менен', en: 'Cast-iron screws' },
    ],
    correctIndex: 1,
    explanation: {
      ky: 'Чийки тери («көк») кургаганда тартылып, жыгачты сындырбай бекем жана ийкемдүү кармап турат.',
      en: 'Rawhide pins (kök) are threaded wet and shrink tightly as they dry, keeping the lattice flexible during travel.',
    },
  },
  {
    id: 4,
    topic: { ky: 'Архитектура', en: 'Architecture' },
    question: {
      ky: 'Боз үйдүн эң жогорку тегерек алкагы кандай аталат?',
      en: 'What is the circular wooden compression crown at the top of a Kyrgyz yurt called?',
    },
    options: [
      { ky: 'Түндүк', en: 'Tündük' },
      { ky: 'Босого', en: 'Bosogo' },
      { ky: 'Тегирич', en: 'Tegirich' },
      { ky: 'Сандык', en: 'Sandyk' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Түндүк — ууктардын учун чогултуп кармап турган тегерек кайың алкак, жарык жана түтүн чыгуучу чоку.',
      en: 'The tündük is the bent-birch roof crown uniting all uuk poles and serving as skylight and chimney.',
    },
  },
  {
    id: 5,
    topic: { ky: 'Маданият', en: 'Culture' },
    question: {
      ky: 'Түндүктү атайын көтөрүү үчүн колдонулган узун ачакей шыргый эмне деп аталат?',
      en: 'What is the long forked wooden pole used to hoist the tündük into place during construction?',
    },
    options: [
      { ky: 'Бакан', en: 'Bakan' },
      { ky: 'Камчы', en: 'Kamchy' },
      { ky: 'Сабаа', en: 'Sabaa' },
      { ky: 'Комуз', en: 'Komuz' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Боз үй тигүүдө узун бакан менен түндүктү ортодо көтөрүп турушат, анан ууктар сайылат.',
      en: 'Builders hold the tündük aloft with a long forked bakan pole while inserting the surrounding uuk rafters.',
    },
  },
  {
    id: 6,
    topic: { ky: 'Материалдар', en: 'Materials' },
    question: {
      ky: 'Түндүк жасоодо эң бышык жана ийилүүгө ылайыктуу кайсы дарак тандалат?',
      en: 'Which wood is traditionally prized for bending the heavy circular tündük crown?',
    },
    options: [
      { ky: 'Кайың', en: 'Birch (Kayyng)' },
      { ky: 'Терек', en: 'Poplar' },
      { ky: 'Өрүк', en: 'Apricot wood' },
      { ky: 'Арча', en: 'Juniper' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Кайың жыгачы бекем, оордукту жакшы көтөрөт жана бууга ийгенде жарылбайт.',
      en: 'Mature birch combines strength, resilience under compression, and smooth steam-bending behavior.',
    },
  },
  {
    id: 7,
    topic: { ky: 'Архитектура', en: 'Architecture' },
    question: {
      ky: 'Боз үйдүн кереге дубалын айланта жапкан кийиз эмне деп аталат?',
      en: 'Which felt panels wrap around the exterior of the vertical kerege walls?',
    },
    options: [
      { ky: 'Туурдук', en: 'Tuurduk' },
      { ky: 'Түндүк жабуу', en: 'Tündük jabuu' },
      { ky: 'Шырдак', en: 'Shyrdak' },
      { ky: 'Туш кийиз', en: 'Tush kiyiz' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Туурдук дубалдарды курчап, жылуулукту сактайт; ал эми чатырды жапкан кийиз «үзүк» деп аталат.',
      en: 'Tuurduk panels insulate the vertical walls, while curved üzük panels drape over the roof.',
    },
  },
  {
    id: 8,
    topic: { ky: 'Архитектура', en: 'Architecture' },
    question: {
      ky: 'Эшик алкагына карата кайсы тарап «Төр» — эң ардактуу орун болуп эсептелет?',
      en: 'Where is the Tör (the place of highest honor for elders and guests) located inside a yurt?',
    },
    options: [
      { ky: 'Эшикке маңдайлаш каршы тарабы', en: 'Directly opposite the entrance doorway' },
      { ky: 'Кире бериштин жанында', en: 'Immediately beside the door threshold' },
      { ky: 'Чатырдын үстүндө', en: 'Outside beside the roof ropes' },
      { ky: 'Сол капталда гана', en: 'Only along the left doorway post' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Төр — кире беришке маңдайлаш жайгашкан эң ыйык жана урматтуу орун; анын артында сандыктар менен жүк жыйналат.',
      en: 'The tör sits directly opposite the doorway, backed by stacked quilts (jük) and ornate wooden chests.',
    },
  },
  {
    id: 9,
    topic: { ky: 'Ички буюмдар', en: 'Interior Objects' },
    question: {
      ky: 'ЮНЕСКОнун маданий мурастар тизмесине кирген, эки түстүү кийизди оймо-чиймелеп кесип, бири-бирине кынаштырып шырылган килем кандай аталат?',
      en: 'What is the UNESCO-recognized Kyrgyz mosaic felt carpet created by interlocking cut contrasting felt patterns?',
    },
    options: [
      { ky: 'Шырдак', en: 'Shyrdak' },
      { ky: 'Бакан', en: 'Bakan' },
      { ky: 'Босого', en: 'Bosogo' },
      { ky: 'Үзүк', en: 'Üzük' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Шырдак — оюуларды кесип-кынаштырып, бекем жип менен шырып жасалган салттуу кийиз килем.',
      en: 'A shyrdak is crafted by cutting matching motifs from contrasting felt sheets, inlaying them, and quilting them together.',
    },
  },
  {
    id: 10,
    topic: { ky: 'Маданият', en: 'Culture' },
    question: {
      ky: 'Шырдактарда эң көп кездешкен «кочкор мүйүз» оймосу эмнени символдоштурат?',
      en: 'What does the widespread “kochkor müyüz” (ram’s horn) motif represent in Kyrgyz felt art?',
    },
    options: [
      { ky: 'Байлыкты, берекени жана тоо күчүн', en: 'Prosperity, abundance, and pastoral vitality' },
      { ky: 'Деңиз толкундарын', en: 'Ocean tides and naval navigation' },
      { ky: 'Түнкү туман коркунучун', en: 'Danger of winter storms' },
      { ky: 'Соода кемелерин', en: 'Merchant riverboats' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Кочкор мүйүз — мал чарбачылыгына таянган көчмөндөр үчүн молчулуктун, тукум улоонун жана кубаттын белгиси.',
      en: 'The ram’s horn spiral honors livestock abundance, strength, and continuity in mountain nomadic life.',
    },
  },
  {
    id: 11,
    topic: { ky: 'Ички буюмдар', en: 'Interior Objects' },
    question: {
      ky: 'Боз үйдүн ичиндеги чийден чырмылып, тамак-аш тарапты кооздоп бөлүп турган жабуу эмне деп аталат?',
      en: 'What woven reed screen is placed along the interior wall (especially on the kitchen side) for decoration and insulation?',
    },
    options: [
      { ky: 'Чыгдан / Чырмалган чий', en: 'Chygdan / Woven Chiy reed screen' },
      { ky: 'Кереге баш', en: 'Kerege head' },
      { ky: 'Түндүк жабуу', en: 'Tündük jabuu' },
      { ky: 'Тегирич', en: 'Tegirich' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Чырмалган чий табигый камыш сабактарына түркүн түстүү жүн оролуп жасалат жана ашкана аймагын иретке келтирет.',
      en: 'Wrapped in colored wool, chiy reed screens form decorative interior partitions around the culinary area.',
    },
  },
  {
    id: 12,
    topic: { ky: 'Көчмөн жашоо', en: 'Nomadic Lifestyle' },
    question: {
      ky: 'Кыргыздар жай мезгилинде боз үйлөрүн тигип чыккан бийик тоолуу жашыл жайыттар эмне деп аталат?',
      en: 'What are the lush high-altitude summer mountain pastures where Kyrgyz families pitch their yurts called?',
    },
    options: [
      { ky: 'Жайлоо', en: 'Jailoo' },
      { ky: 'Кыштоо', en: 'Kyshtoo' },
      { ky: 'Босого', en: 'Bosogo' },
      { ky: 'Очок', en: 'Ochok' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Жайлоо — жайкы бийик тоо жайыты; ал эми кышкы туруктуу конуш «кыштоо» деп аталат.',
      en: 'Jailoo refers to summer alpine pastures, contrasting with sheltered winter valleys called kyshtoo.',
    },
  },
  {
    id: 13,
    topic: { ky: 'Маданият', en: 'Culture' },
    question: {
      ky: 'Боз үйгө киргенде оң тарап салттуу түрдө кимдин аймагы («Эпчи жак») болуп эсептелет?',
      en: 'Upon entering a Kyrgyz yurt, which side is traditionally the Epchi Jak (domain of domestic crafts and culinary vessels)?',
    },
    options: [
      { ky: 'Кире бериштен оң тарап', en: 'The right side upon entering' },
      { ky: 'Кире бериштен сол тарап', en: 'The left side upon entering' },
      { ky: 'Түндүктүн үстү', en: 'Above the tündük' },
      { ky: 'Сырткы короо', en: 'Outside behind the yurt' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Оң тарап — Эпчи жак (аялдар жана ашкана-идиш аяк тарабы), ал эми сол тарап — Эр жак (эркектер жана ээр-токум тарабы).',
      en: 'The right side is Epchi Jak (women’s & culinary side), while the left side is Er Jak (men’s & equestrian side).',
    },
  },
  {
    id: 14,
    topic: { ky: 'Ички буюмдар', en: 'Interior Objects' },
    question: {
      ky: 'Кыздын себине кошулуп, төрдүн дубалына илинүүчү саймалуу баркыт буюм кандай аталат?',
      en: 'Which richly embroidered velvet wall hanging is hung above the tör and traditionally gifted in a bride’s dowry?',
    },
    options: [
      { ky: 'Туш кийиз', en: 'Tush kiyiz' },
      { ky: 'Ала-кийиз', en: 'Ala-kiyiz' },
      { ky: 'Уук боо', en: 'Uuk boo' },
      { ky: 'Чара', en: 'Chara' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Туш кийиз — энелер кыздарына арнап жибек жип менен сайган көркөм дубал жабуусу.',
      en: 'A tush kiyiz is an embroidered tapestry hung over the tör carrying familial blessings.',
    },
  },
  {
    id: 15,
    topic: { ky: 'Архитектура', en: 'Architecture' },
    question: {
      ky: 'Күндүз ачылып, түнү же жамгырда жип менен тартылып жабылуучу чатырдын үстүңкү төрт бурчтуу кийизи эмне?',
      en: 'What is the square felt cover atop the yurt that is pulled open for daylight and drawn shut against rain or cold?',
    },
    options: [
      { ky: 'Түндүк жабуу', en: 'Tündük jabuu' },
      { ky: 'Босого', en: 'Bosogo' },
      { ky: 'Кереге', en: 'Kerege' },
      { ky: 'Дасторкон', en: 'Dastorkon' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Түндүк жабуу төрт бурчундагы аркан боолору аркылуу жерден оңой башкарылат.',
      en: 'The tündük jabuu regulates sunlight, smoke ventilation, and warmth via four corner cords.',
    },
  },
  {
    id: 16,
    topic: { ky: 'Көчмөн жашоо', en: 'Nomadic Lifestyle' },
    question: {
      ky: 'Адатта орточо үй-бүлөлүк кыргыз боз үйүн канча адам жана канча убакытта тиге алат?',
      en: 'Roughly how long does it take a few experienced family members to erect a traditional Kyrgyz family yurt?',
    },
    options: [
      { ky: '2–3 саатта', en: 'About 2–3 hours' },
      { ky: '2–3 жумада', en: '2–3 weeks' },
      { ky: 'Бир нече айда', en: 'Several months' },
      { ky: '5 мүнөттө жалгыз адам', en: '5 minutes by one person' },
    ],
    correctIndex: 0,
    explanation: {
      ky: 'Үй-бүлө жана коңшулардын биргелешкен аракети («ашар») менен боз үй 2–3 саат ичинде толук тигилет.',
      en: 'With cooperative family effort, a full Boz Üy goes from packed bundles to a sheltered home in 2 to 3 hours.',
    },
  },
];
