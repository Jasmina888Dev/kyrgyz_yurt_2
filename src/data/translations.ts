import { Language } from '../types/yurt';

export const UI_TRANSLATIONS: Record<
  Language,
  {
    brandTitle: string;
    nav: {
      home: string;
      explore: string;
      architecture: string;
      build: string;
      tour: string;
      culture: string;
      quiz: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      archiveNote: string;
    };
    explorer: {
      kicker: string;
      title: string;
      subtitle: string;
      explodedView: string;
      assembledView: string;
      explodeAmount: string;
      cutawayFelt: string;
      restoreFelt: string;
      resetCamera: string;
      hideControls: string;
      showControls: string;
      selectPrompt: string;
      materialLabel: string;
      dimensionsLabel: string;
      functionLabel: string;
      heritageLabel: string;
      interactionHint: string;
      fallbackNotice: string;
    };
    architecture: {
      kicker: string;
      title: string;
      subtitle: string;
      inspectIn3d: string;
      layerPrefix: string;
    };
    builder: {
      kicker: string;
      title: string;
      subtitle: string;
      stageLabel: string;
      ofLabel: string;
      dropZoneTitle: string;
      dropZoneHint: string;
      dragOrClickHint: string;
      soundOn: string;
      soundOff: string;
      resetGame: string;
      congratsTitle: string;
      congratsSubtitle: string;
      playAgain: string;
      stepCompleted: string;
    };
    tour: {
      kicker: string;
      title: string;
      subtitle: string;
      dragHint: string;
      zoomIn: string;
      zoomOut: string;
      resetView: string;
      selectArtifact: string;
      zoneLabel: string;
      materialLabel: string;
      functionLabel: string;
      significanceLabel: string;
      compassNorth: string;
    };
    culture: {
      kicker: string;
      title: string;
      subtitle: string;
      ornamentTitle: string;
      ornamentSubtitle: string;
      spatialTitle: string;
      spatialSubtitle: string;
      ornaments: {
        name: string;
        kyrgyz: string;
        meaning: string;
      }[];
      spatialZones: {
        name: string;
        kyrgyz: string;
        role: string;
      }[];
    };
    quiz: {
      kicker: string;
      title: string;
      subtitle: string;
      questionLabel: string;
      scoreLabel: string;
      bestScoreLabel: string;
      nextQuestion: string;
      finishQuiz: string;
      correctBadge: string;
      incorrectBadge: string;
      certificateKicker: string;
      certificateTitle: string;
      certificateIssuedTo: string;
      visitorDefaultName: string;
      scoreResult: string;
      accuracyLabel: string;
      dateLabel: string;
      restartQuiz: string;
      rankMaster: string;
      rankKeeper: string;
      rankTraveler: string;
    };
    footer: {
      archiveTitle: string;
      description: string;
      sectionsTitle: string;
      heritageNote: string;
      copyright: string;
    };
  }
> = {
  ky: {
    brandTitle: 'Кыргыз Боз Үйү',
    nav: {
      home: 'Башкы бет',
      explore: '3D Изилдөө',
      architecture: 'Түзүлүшү',
      build: 'Боз үй тигүү',
      tour: 'Ички саякат',
      culture: 'Маданият',
      quiz: 'Сынак',
    },
    hero: {
      kicker: 'Санариптик Маданий Музей · Кыргызстан',
      headline: 'Discover the Soul of Kyrgyzstan',
      subtitle:
        'Explore the ancient architecture, traditions, and timeless beauty of the Kyrgyz yurt. Көчмөн элдин кылымдар бою калыптанган ыйык турак жайынын архитектурасын жана маданиятын изилдеңиз.',
      primaryCta: 'EXPLORE THE YURT',
      secondaryCta: 'DISCOVER OUR HERITAGE',
      archiveNote: 'Ала-Тоо · Салттуу Боз Үй Мурасы',
    },
    explorer: {
      kicker: 'Интерактивдүү 3D Архитектура',
      title: 'Боз үйдүн түзүлүшүн 3D форматта изилдеңиз',
      subtitle:
        'Моделди айлантып, жакындатып, ар бир бөлүктү басып көрүңүз. «Ажыратып көрүү» баскычы жыгач устундары менен кийиз жабууларынын бири-бирине кантип бекитилерин ачып берет.',
      explodedView: 'EXPLODED VIEW',
      assembledView: 'Бүтүн абалы',
      explodeAmount: 'Ажыратуу деңгээли',
      cutawayFelt: 'Кийизди ачуу',
      restoreFelt: 'Кийизди жабуу',
      resetCamera: 'Камераны калыбына келтирүү',
      hideControls: 'Башкарууну жашыруу',
      showControls: 'Башкарууну көрсөтүү',
      selectPrompt: 'Архитектуралык бөлүктү тандаңыз же 3D моделди басыңыз',
      materialLabel: 'Материалдары',
      dimensionsLabel: 'Өлчөмү жана саны',
      functionLabel: 'Архитектуралык кызматы',
      heritageLabel: 'Маданий мааниси',
      interactionHint: 'Сүйрөп айлантыңыз · Дөңгөлөк менен чоңойтуңуз · Бөлүктү басыңыз',
      fallbackNotice: '3D графика колдоого алынбаган түзмөктөр үчүн схемалык көрүнүш',
    },
    architecture: {
      kicker: 'Жети Негизги Түркүк',
      title: 'Боз үйдүн инженердик каталогу',
      subtitle:
        'Кыргыз боз үйү бир да мыксыз, ийилген тал менен кайыңдан жана тыгыз уютулган кой жүнүнөн курулат. Ар бир катмар бийик тоо шамалына туруштук берүү үчүн так тең салмакта иштейт.',
      inspectIn3d: '3D форматта кароо',
      layerPrefix: 'Бөлүк',
    },
    builder: {
      kicker: 'Интерактивдүү Курулуш Оюну',
      title: 'Өз колуңуз менен боз үй тигиңиз',
      subtitle:
        'Көчмөн усталардын салттуу ирети менен боз үйдү баскыч-баскыч боюнча куруңуз. Тийиштүү бөлүктү курулуш аянтына сүйрөп же басып орнотуңуз.',
      stageLabel: 'Баскыч',
      ofLabel: 'дан',
      dropZoneTitle: 'Курулуш аянты',
      dropZoneHint: 'Төмөндөгү бөлүктөрдөн туура келгенин сүйрөп келиңиз же басыңыз',
      dragOrClickHint: 'Сүйрөңүз же басыңыз',
      soundOn: 'Үн күйүк',
      soundOff: 'Үн өчүк',
      resetGame: 'Кайра баштоо',
      congratsTitle: 'Congratulations! You have built your own Kyrgyz Yurt!',
      congratsSubtitle:
        'Куттуктайбыз! Сиз салттуу ыкманы сактап, кыргыз боз үйүн толук тигип бүттүңүз. Эми ал конокторду тосуп алууга даяр.',
      playAgain: 'Кайра куруу',
      stepCompleted: 'Орнотулду',
    },
    tour: {
      kicker: '360° Ички Панорамалык Саякат',
      title: 'Боз үйдүн ички дүйнөсүнө саякат',
      subtitle:
        'Айлананы 360° айлантып караңыз. Шырдак, ала-кийиз, сандык, дасторкон жана түндүк аркылуу кыргыз үй-бүлөсүнүн руханий мейкиндиги менен таанышыңыз.',
      dragHint: 'Айлананы көрүү үчүн сүйрөңүз · Буюмдарды басыңыз',
      zoomIn: 'Жакындатуу',
      zoomOut: 'Алыстатуу',
      resetView: 'Борборго кайтуу',
      selectArtifact: 'Буюмдун таржымалын көрүү үчүн белгилерди басыңыз',
      zoneLabel: 'Боз үйдөгү орду',
      materialLabel: 'Жасалган материалы',
      functionLabel: 'Турмуштук кызматы',
      significanceLabel: 'Маданий баалуулугу',
      compassNorth: 'ТӨР',
    },
    culture: {
      kicker: 'Маданий Архив жана Этнография',
      title: 'Көчмөн цивилизациясынын жандуу мурасы',
      subtitle:
        'Боз үй — жөн гана турак жай эмес, ал кыргыз элинин дүйнө таанымын, меймандостугун, кол өнөрчүлүгүн жана жаратылыш менен биримдигин камтыган руханий аалам.',
      ornamentTitle: 'Салттуу кыргыз оюу-өрнөктөрү',
      ornamentSubtitle:
        'Оюулар жаратылыштын, мал-жандыктын жана коргоочу тумарлардын геометриялык тили катары муундан муунга өткөн.',
      spatialTitle: 'Боз үйдүн ички мейкиндик тартиби',
      spatialSubtitle:
        'Ар бир тарап үй-бүлөнүн ички мамилесин, улууларга болгон урматты жана конок тосуу адебин аныктайт.',
      ornaments: [
        {
          name: 'Кочкор мүйүз',
          kyrgyz: 'Байлык, береке жана тоо рухунун күчү',
          meaning:
            'Жайлоо турмушундагы мал чарбачылыгын, молчулукту жана туруктуулукту чагылдырган эң байыркы оймо.',
        },
        {
          name: 'Тумарча',
          kyrgyz: 'Үй-бүлөнү коргоочу үч бурчтуу белги',
          meaning:
            'Килемдердин жээгине жана туш кийиздерге түшүрүлүп, турак жайга тынчтык жана аманчылык тилеген символ.',
        },
        {
          name: 'Кыял',
          kyrgyz: 'Үзүлбөгөн өмүр жана ой-тилек агымы',
          meaning:
            'Өсүмдүк бутактарындай ийилип уланган өрнөк — урпактардын уланышын жана көркөм изденүүнү билдирет.',
        },
        {
          name: 'Карга тырмак',
          kyrgyz: 'Табият менен байланыш жана тыкандык',
          meaning:
            'Жер бетиндеги тиричиликтин изин туурап, шырдактын жээктерин бекемдөөчү негизги өрнөк.',
        },
      ],
      spatialZones: [
        {
          name: 'Төр',
          kyrgyz: 'Эшикке маңдайлаш ардактуу орун',
          role: 'Аксакалдар жана кадырлуу коноктор отуруучу эң ыйык жай; артында жүк жыйналат.',
        },
        {
          name: 'Эпчи жак',
          kyrgyz: 'Кире бериштен оң тарап (аялдар тарабы)',
          role: 'Ашкана буюмдары, чий капкак, кымыз сабасы жана тиричилик куралдары жайгашат.',
        },
        {
          name: 'Эр жак',
          kyrgyz: 'Кире бериштен сол тарап (эркектер тарабы)',
          role: 'Ээр-токум, камчы, аңчылык шаймандары жана комуз илинип турат.',
        },
        {
          name: 'Коломто / Очок',
          kyrgyz: 'Түндүктүн түбүндөгү борбордук очок',
          role: 'Жылуулук менен тамак-аштын борбору; түтүн түз түндүктөн көккө көтөрүлөт.',
        },
      ],
    },
    quiz: {
      kicker: 'Билимди текшерүү сынагы',
      title: 'Кыргыз боз үйү боюнча сынак',
      subtitle:
        'Архитектура, кол өнөрчүлүк, ички буюмдар жана көчмөн салттар боюнча 16 суроого жооп берип, атайын санариптик күбөлүк алыңыз.',
      questionLabel: 'Суроо',
      scoreLabel: 'Упай',
      bestScoreLabel: 'Эң жогорку жыйынтык',
      nextQuestion: 'Кийинки суроо',
      finishQuiz: 'Жыйынтыкты көрүү',
      correctBadge: 'Туура жооп',
      incorrectBadge: 'Тактап алыңыз',
      certificateKicker: 'Санариптик Музей Күбөлүгү',
      certificateTitle: 'Кыргыз Боз Үй Мурасынын Билерманы',
      certificateIssuedTo: 'Ардактуу катышуучу',
      visitorDefaultName: 'Мурас Изилдөөчүсү',
      scoreResult: 'Жыйынтык упай',
      accuracyLabel: 'Тактык деңгээли',
      dateLabel: 'Берилген күнү',
      restartQuiz: 'Сынакты кайра тапшыруу',
      rankMaster: 'Боз үй устасы (Чебер)',
      rankKeeper: 'Маданият сактоочусу',
      rankTraveler: 'Ала-Тоо саякатчысы',
    },
    footer: {
      archiveTitle: 'Кыргыз Боз Үйү — Жандуу Мурас',
      description:
        'ЮНЕСКОнун материалдык эмес маданий мурасына кирген кыргыз боз үйүнүн архитектурасын жана салттуу билимдерин сактоого арналган санариптик музей.',
      sectionsTitle: 'Бөлүмдөр',
      heritageNote: 'Салттуу кол өнөрчүлүк жана көчмөн архитектурасы боюнча этнографиялык материалдарга негизделген.',
      copyright: '© 2026 Кыргыз Боз Үйү — Жандуу Мурас',
    },
  },
  en: {
    brandTitle: 'Kyrgyz Yurt',
    nav: {
      home: 'Home',
      explore: 'Explore',
      architecture: 'Architecture',
      build: 'Build Your Yurt',
      tour: 'Virtual Tour',
      culture: 'Culture',
      quiz: 'Quiz',
    },
    hero: {
      kicker: 'Digital Cultural Museum · Kyrgyzstan',
      headline: 'Discover the Soul of Kyrgyzstan',
      subtitle:
        'Explore the ancient architecture, traditions, and timeless beauty of the Kyrgyz yurt — a living sanctuary of nomadic engineering and hospitality.',
      primaryCta: 'EXPLORE THE YURT',
      secondaryCta: 'DISCOVER OUR HERITAGE',
      archiveNote: 'Tien Shan · Living Boz Üy Archive',
    },
    explorer: {
      kicker: 'Interactive 3D Architecture',
      title: 'Examine the Boz Üy in Three Dimensions',
      subtitle:
        'Orbit, zoom, and select individual architectural components. Activate Exploded View to see how bentwood framing and layered wool felt lock together without a single nail.',
      explodedView: 'EXPLODED VIEW',
      assembledView: 'Assembled View',
      explodeAmount: 'Separation',
      cutawayFelt: 'Reveal Frame',
      restoreFelt: 'Show Felt',
      resetCamera: 'Reset Camera',
      hideControls: 'Hide Controls',
      showControls: 'Show Controls',
      selectPrompt: 'Select an architectural component or click directly on the 3D yurt',
      materialLabel: 'Traditional Materials',
      dimensionsLabel: 'Scale & Count',
      functionLabel: 'Structural Function',
      heritageLabel: 'Cultural Meaning',
      interactionHint: 'Drag to orbit · Scroll to zoom · Click any part to inspect',
      fallbackNotice: 'Interactive architectural diagram for devices without WebGL',
    },
    architecture: {
      kicker: 'Seven Structural Elements',
      title: 'Architectural Specimen Catalog',
      subtitle:
        'Every Kyrgyz yurt balances compressive dome tension with flexible willow latticework and insulating sheep wool felt engineered for high-altitude Tien Shan winds.',
      inspectIn3d: 'Inspect in 3D',
      layerPrefix: 'Element',
    },
    builder: {
      kicker: 'Interactive Construction Simulator',
      title: 'Build Your Own Kyrgyz Yurt',
      subtitle:
        'Assemble a traditional Boz Üy in the authentic nomadic sequence. Drag a component onto the meadow site or click to place it in order.',
      stageLabel: 'Stage',
      ofLabel: 'of',
      dropZoneTitle: 'Assembly Ground',
      dropZoneHint: 'Drag the correct structural stage here or click a piece below',
      dragOrClickHint: 'Drag or click to place',
      soundOn: 'Audio On',
      soundOff: 'Audio Muted',
      resetGame: 'Start Over',
      congratsTitle: 'Congratulations! You have built your own Kyrgyz Yurt!',
      congratsSubtitle:
        'Your Boz Üy stands complete with its bentwood frame, insulating wool felt, and welcoming hearth. It is ready to shelter family and travelers alike.',
      playAgain: 'Build Again',
      stepCompleted: 'Placed',
    },
    tour: {
      kicker: '360° Interior Panorama',
      title: 'Step Inside the Kyrgyz Yurt',
      subtitle:
        'Pan across a full 360-degree interior view bathed in hearth and skylight. Select woven carpets, wooden chests, textiles, and the tündük above to uncover their stories.',
      dragHint: 'Drag to look 360° · Click markers to inspect objects',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      resetView: 'Reset View',
      selectArtifact: 'Click any marker inside the panorama to read its museum record',
      zoneLabel: 'Interior Zone',
      materialLabel: 'Craft & Material',
      functionLabel: 'Everyday Use',
      significanceLabel: 'Cultural Significance',
      compassNorth: 'TÖR (HONOR)',
    },
    culture: {
      kicker: 'Editorial Cultural Archive',
      title: 'The Living Heritage of Nomadic Craft',
      subtitle:
        'Recognized by UNESCO as Intangible Cultural Heritage, the Kyrgyz yurt unites pastoral ecology, wood-bending mastery, textile artistry, and the ethics of mountain hospitality.',
      ornamentTitle: 'Traditional Kyrgyz Ornaments',
      ornamentSubtitle:
        'Geometric motifs passed down through felt mosaic and embroidery express harmony with livestock, mountains, and protective blessing.',
      spatialTitle: 'Sacred Geometry of Interior Space',
      spatialSubtitle:
        'Inside the circular wall, orientation guides seating, household craft, and respect for elders and guests.',
      ornaments: [
        {
          name: 'Kochkor Müyüz (Ram’s Horn)',
          kyrgyz: 'Abundance, prosperity & mountain strength',
          meaning:
            'The foundational spiral motif on shyrdak carpets, honoring pastoral wealth and resilience.',
        },
        {
          name: 'Tumarcha (Amulet Triangle)',
          kyrgyz: 'Protection & household harmony',
          meaning:
            'Triangular borders stitched along rugs and hangings to wish peace and safety upon the family.',
        },
        {
          name: 'Kyyal (Endless Dream)',
          kyrgyz: 'Continuity of life & imagination',
          meaning:
            'Flowing botanical scrollwork symbolizing unbroken generations and creative vitality.',
        },
        {
          name: 'Karga Tyrmak (Crow’s Claw)',
          kyrgyz: 'Connection to earth & structural framing',
          meaning:
            'Three-pronged border motif anchoring central shyrdak fields to outer edges.',
        },
      ],
      spatialZones: [
        {
          name: 'Tör (Place of Honor)',
          kyrgyz: 'Directly opposite the entrance',
          role: 'Reserved for elders and honored guests, backed by folded quilts (jük) atop wooden chests.',
        },
        {
          name: 'Epchi Jak (Women’s Side)',
          kyrgyz: 'Right side upon entering',
          role: 'Holds culinary vessels, chiy reed screens, kymyz leather flasks, and textile craft tools.',
        },
        {
          name: 'Er Jak (Men’s Side)',
          kyrgyz: 'Left side upon entering',
          role: 'Holds saddles, bridles, whips, hunting gear, and the three-stringed komuz lute.',
        },
        {
          name: 'Kolomto / Ochok (Hearth)',
          kyrgyz: 'Central fire directly beneath the tündük',
          role: 'Warmth and cooking center of the home; smoke rises cleanly through the open crown.',
        },
      ],
    },
    quiz: {
      kicker: 'Museum Knowledge Assessment',
      title: 'Kyrgyz Yurt Heritage Quiz',
      subtitle:
        'Test your understanding across 16 questions covering yurt architecture, traditional materials, interior objects, and nomadic culture to earn a digital certificate.',
      questionLabel: 'Question',
      scoreLabel: 'Score',
      bestScoreLabel: 'Best Score',
      nextQuestion: 'Next Question',
      finishQuiz: 'View Certificate',
      correctBadge: 'Correct',
      incorrectBadge: 'Historical Note',
      certificateKicker: 'Digital Cultural Certificate',
      certificateTitle: 'Steward of Kyrgyz Yurt Heritage',
      certificateIssuedTo: 'Awarded to',
      visitorDefaultName: 'Cultural Explorer',
      scoreResult: 'Final Score',
      accuracyLabel: 'Accuracy',
      dateLabel: 'Date Issued',
      restartQuiz: 'Retake Quiz',
      rankMaster: 'Usta — Master Yurt Builder',
      rankKeeper: 'Heritage Keeper',
      rankTraveler: 'Tien Shan Traveler',
    },
    footer: {
      archiveTitle: 'Kyrgyz Yurt — Living Heritage',
      description:
        'An interactive digital cultural museum celebrating the craftsmanship, architecture, and living nomadic traditions of the Kyrgyz Boz Üy.',
      sectionsTitle: 'Exhibition Sections',
      heritageNote: 'Grounded in documented Kyrgyz ethnographic craftsmanship and architectural heritage.',
      copyright: '© 2026 Kyrgyz Yurt — Living Heritage',
    },
  },
};
