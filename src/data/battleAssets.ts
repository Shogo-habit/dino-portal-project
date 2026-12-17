// Auto-synced from src/pages/size-comparison.astro BATTLE_ASSETS
export interface BattleAssetCalibration {
  image: string;
  contentHeightPx: number;
  bottomGap: number;
  drawnHeightPx?: number;
}

export const BATTLE_ASSETS: Record<string, { image: string; contentHeightPx: number; bottomGap: number; drawnHeightPx?: number }> = {
    tyrannosaurus: {
        image: '/images/cyber/tyrannosaurus_battle.webp',
        contentHeightPx: 349,
        bottomGap: 306,
        drawnHeightPx: 351
    },
    triceratops: {
        image: '/images/cyber/triceratops_battle.webp',
        contentHeightPx: 322,
        bottomGap: 305,
        drawnHeightPx: 388
    },
    spinosaurus: {
        image: '/images/cyber/spinosaurus_battle.webp',
        contentHeightPx: 319,
        bottomGap: 296,
        drawnHeightPx: 394
    },
    giganotosaurus: {
        image: '/images/cyber/giganotosaurus_battle.webp',
        contentHeightPx: 294,
        bottomGap: 346,
        drawnHeightPx: 283
    },
    brachiosaurus: {
        image: '/images/cyber/brachiosaurus_battle.webp',
        contentHeightPx: 512,
        bottomGap: 254,
        drawnHeightPx: 514
    },
    ankylosaurus: {
        image: '/images/cyber/ankylosaurus_battle.webp',
        contentHeightPx: 239,
        bottomGap: 328,
        drawnHeightPx: 333
    },
    mosasaurus: {
        image: '/images/cyber/mosasaurus_battle.webp',
        contentHeightPx: 202,
        bottomGap: 413,
        drawnHeightPx: 199
    },
    pteranodon: {
        image: '/images/cyber/pteranodon_battle.webp',
        contentHeightPx: 583,
        bottomGap: 221,
        drawnHeightPx: 583
    },
    pachycephalosaurus: {
        image: '/images/cyber/pachycephalosaurus_battle.webp',
        contentHeightPx: 392,
        bottomGap: 315,
        drawnHeightPx: 394
    },
    stegosaurus: {
        image: '/images/cyber/stegosaurus_battle.webp',
        contentHeightPx: 447,
        bottomGap: 289,
        drawnHeightPx: 447
    },
    parasaurolophus: {
        image: '/images/cyber/parasaurolophus_battle.webp',
        contentHeightPx: 413,
        bottomGap: 280,
        drawnHeightPx: 465
    },
    quetzalcoatlus: {
        image: '/images/cyber/quetzalcoatlus_battle.webp',
        contentHeightPx: 799,
        bottomGap: 113,
        drawnHeightPx: 799
    },
    elasmosaurus: {
        image: '/images/cyber/elasmosaurus_battle.webp',
        contentHeightPx: 245,
        bottomGap: 388,
        drawnHeightPx: 248
    },
    velociraptor: {
        image: '/images/cyber/velociraptor_battle.webp',
        contentHeightPx: 294,
        bottomGap: 302,
        drawnHeightPx: 421
    },
    allosaurus: {
        image: '/images/cyber/allosaurus_battle.webp',
        contentHeightPx: 404,
        bottomGap: 328,
        drawnHeightPx: 368
    },
    styracosaurus: {
        image: '/images/cyber/styracosaurus_battle.webp',
        contentHeightPx: 410,
        bottomGap: 285,
        drawnHeightPx: 454
    },
    argentinosaurus: {
        image: '/images/cyber/argentinosaurus_battle.webp',
        contentHeightPx: 252,
        bottomGap: 321,
        drawnHeightPx: 383
    },
    iguanodon: {
        image: '/images/cyber/iguanodon_battle.webp',
        contentHeightPx: 363,
        bottomGap: 273,
        drawnHeightPx: 479
    },
    protoceratops: {
        image: '/images/cyber/protoceratops_battle.webp',
        contentHeightPx: 561,
        bottomGap: 237,
        drawnHeightPx: 550
    },
    carnotaurus: {
        image: '/images/cyber/carnotaurus_battle.webp',
        // Bull horns, agile hunter, realHeight 2.8m, Length 7.5m (2.8 * 980 / 7.5 = 366px)
        contentHeightPx: 366,
        bottomGap: 297,
        drawnHeightPx: 430
    },
    therizinosaurus: {
        image: '/images/cyber/therizinosaurus_battle.webp',
        // Giant scythe claws upright stance, realHeight 5.0m, Length 10.0m (5.0 * 980 / 10.0 = 490px)
        contentHeightPx: 490,
        bottomGap: 148,
        drawnHeightPx: 729
    },
    dilophosaurus: {
        image: '/images/cyber/dilophosaurus_battle.webp',
        // Paired skull crests, realHeight 2.2m, Length 7.0m (2.2 * 980 / 7.0 = 308px)
        contentHeightPx: 308,
        bottomGap: 288,
        drawnHeightPx: 449
    },
    fukuiraptor: {
        image: '/images/cyber/fukuiraptor_battle.webp',
        // Japanese megaraptoran, realHeight 1.6m, Length 4.2m (1.6 * 980 / 4.2 = 373px)
        contentHeightPx: 373,
        bottomGap: 275,
        drawnHeightPx: 475
    },
    futabasaurus: {
        image: '/images/cyber/futabasaurus_battle.webp',
        // Japanese elasmosaurid plesiosaur, realHeight 2.9m, Length 7.0m (2.9 * 980 / 7.0 = 406px)
        contentHeightPx: 406,
        bottomGap: 401,
        drawnHeightPx: 223
    },
    amargasaurus: {
        image: '/images/cyber/amargasaurus_battle.webp',
        // Dicraeosaurid sauropod with double row of tall neck spines, realHeight 3.0m, Length 10.0m (3.0 * 980 / 10.0 = 294px)
        contentHeightPx: 294,
        bottomGap: 312,
        drawnHeightPx: 400
    },
    ceratosaurus: {
        image: '/images/cyber/ceratosaurus_battle.webp',
        // Late Jurassic horned theropod, realHeight 2.2m, Length 6.0m (2.2 * 980 / 6.0 = 359px)
        contentHeightPx: 359,
        bottomGap: 314,
        drawnHeightPx: 396
    },
    megalosaurus: {
        image: '/images/cyber/megalosaurus_battle.webp',
        // First named dinosaur (1824), Middle Jurassic apex theropod, realHeight 3.0m, Length 9.0m (3.0 * 980 / 9.0 = 327px)
        contentHeightPx: 327,
        bottomGap: 298,
        drawnHeightPx: 428
    },
    archaeopteryx: {
        image: '/images/cyber/archaeopteryx_battle.webp',
        // Iconic feathered Urvogel, realHeight 0.5m, Length 0.5m (0.5 * 980 / 0.5 = 980px)
        contentHeightPx: 980,
        bottomGap: 242,
        drawnHeightPx: 540
    },
    fukuisaurus: {
        image: '/images/cyber/fukuisaurus_battle.webp',
        // Japanese iguanodontian ornithopod, realHeight 2.27m, Length 4.7m (2.27 * 980 / 4.7 = 473px)
        contentHeightPx: 473,
        bottomGap: 331,
        drawnHeightPx: 362
    },
    deinonychus: {
        image: '/images/cyber/deinonychus_battle.webp',
        // Feathered dromaeosaurid with sickle claws, realHeight 1.4m, Length 3.4m (1.4 * 980 / 3.4 = 404px)
        contentHeightPx: 404,
        bottomGap: 320,
        drawnHeightPx: 385
    },
    diplodocus: {
        image: '/images/cyber/diplodocus_battle.webp',
        // Ultra-long whip-tailed sauropod, realHeight 4.5m, Length 27.0m (4.5 * 980 / 27.0 = 163px)
        contentHeightPx: 163,
        bottomGap: 392,
        drawnHeightPx: 240
    },
    supersaurus: {
        image: '/images/cyber/supersaurus_battle.webp',
        // World's longest dinosaur candidate, realHeight 6.5m, Length 39.0m (6.5 * 980 / 39.0 = 163px)
        contentHeightPx: 163,
        bottomGap: 375,
        drawnHeightPx: 274
    },
    utahraptor: {
        image: '/images/cyber/utahraptor_battle.webp',
        // Largest known dromaeosaurid, heavy-boned feathered apex raptor, realHeight 2.6m, Length 7.0m (2.6 * 980 / 7.0 = 364px)
        contentHeightPx: 364,
        bottomGap: 303,
        drawnHeightPx: 419
    },
    deinocheirus: {
        image: '/images/cyber/deinocheirus_battle.webp',
        // Giant humped duck-billed ornithomimosaur with 2.4m clawed arms, realHeight 4.5m, Length 11.0m (4.5 * 980 / 11.0 = 401px)
        contentHeightPx: 401,
        bottomGap: 306,
        drawnHeightPx: 413
    },
    kentrosaurus: {
        image: '/images/cyber/kentrosaurus_battle.webp',
        // African stegosaur with sharp plates, shoulder & tail spikes, realHeight 2.0m, Length 4.5m (2.0 * 980 / 4.5 = 436px)
        contentHeightPx: 436,
        bottomGap: 308,
        drawnHeightPx: 409
    },
    apatosaurus: {
        image: '/images/cyber/apatosaurus_battle.webp',
        // Heavy-built bull-necked diplodocid sauropod, realHeight 8.0m, Length 23.0m (8.0 * 980 / 23.0 = 341px)
        contentHeightPx: 341,
        bottomGap: 348,
        drawnHeightPx: 329
    },
    plesiosaurus: {
        image: '/images/cyber/plesiosaurus_battle.webp',
        // Classic Early Jurassic long-necked marine reptile (smooth tapering tail), realHeight 1.7m, Length 3.5m (1.7 * 980 / 3.5 = 476px)
        contentHeightPx: 476,
        bottomGap: 367,
        drawnHeightPx: 291
    },
    fukuivenator: {
        image: '/images/cyber/fukuivenator_battle.webp',
        // Japanese feathered basal coelurosaur, realHeight 1.0m, Length 2.5m (1.0 * 980 / 2.5 = 392px)
        contentHeightPx: 392,
        bottomGap: 289,
        drawnHeightPx: 447
    },
    kamuysaurus: {
        image: '/images/cyber/kamuysaurus_battle.webp',
        // Mukawa-ryu, Japan's largest complete hadrosaurid, realHeight 3.0m, Length 8.0m (3.0 * 980 / 8.0 = 368px)
        contentHeightPx: 368,
        bottomGap: 329,
        drawnHeightPx: 366
    },
    fukuititan: {
        image: '/images/cyber/fukuititan_battle.webp',
        // Japanese titanosauriform sauropod, realHeight 4.0m, Length 10.0m (4.0 * 980 / 10.0 = 392px)
        contentHeightPx: 392,
        bottomGap: 285,
        drawnHeightPx: 454
    },
    oviraptor: {
        image: '/images/cyber/oviraptor_battle.webp',
        // Crested feathered oviraptorid, realHeight 1.5m, Length 2.0m (1.5 * 980 / 2.0 = 735px)
        contentHeightPx: 735,
        bottomGap: 241,
        drawnHeightPx: 542
    },
    compsognathus: {
        image: '/images/cyber/compsognathus_battle.webp',
        // Tiny agile Late Jurassic theropod, realHeight 0.56m, Length 1.0m (0.56 * 980 / 1.0 = 549px)
        contentHeightPx: 549,
        bottomGap: 286,
        drawnHeightPx: 452
    },
    coelophysis: {
        image: '/images/cyber/coelophysis_battle.webp',
        // Slender Late Triassic early theropod (long S-curved neck), realHeight 1.46m, Length 3.0m (1.46 * 980 / 3.0 = 477px)
        contentHeightPx: 477,
        bottomGap: 310,
        drawnHeightPx: 405
    },
    gallimimus: {
        image: '/images/cyber/gallimimus_battle.webp',
        // Giant ostrich-like ornithomimid, realHeight 3.5m, Length 7.0m (3.5 * 980 / 7.0 = 490px)
        contentHeightPx: 490,
        bottomGap: 245,
        drawnHeightPx: 534
    },
    suchomimus: {
        image: '/images/cyber/suchomimus_battle.webp',
        // Crocodile-snouted spinosaurid with low sail & giant thumb claw, realHeight 3.7m, Length 11.0m (3.7 * 980 / 11.0 = 330px)
        contentHeightPx: 330,
        bottomGap: 344,
        drawnHeightPx: 337
    },
    tarbosaurus: {
        image: '/images/cyber/tarbosaurus_battle.webp',
        // Asian apex tyrannosaurid, realHeight 3.8m, Length 11.0m (3.8 * 980 / 11.0 = 339px)
        contentHeightPx: 339,
        bottomGap: 291,
        drawnHeightPx: 442
    },
    dimorphodon: {
        image: '/images/cyber/dimorphodon_battle.webp',
        // Puffin-skulled Early Jurassic long-tailed pterosaur, realHeight 0.6m, Length 1.4m (0.6 * 980 / 1.4 = 420px)
        contentHeightPx: 420,
        bottomGap: 292,
        drawnHeightPx: 441
    },
    psittacosaurus: {
        image: '/images/cyber/psittacosaurus_battle.webp',
        // Basal ceratopsian with Senckenberg countershading & tail bristles, realHeight 0.8m, Length 2.0m (0.8 * 980 / 2.0 = 392px)
        contentHeightPx: 392,
        bottomGap: 291,
        drawnHeightPx: 443
    },
    baryonyx: {
        image: '/images/cyber/baryonyx_battle.webp',
        // Sail-less European spinosaurid with Heavy Claw, realHeight 3.0m, Length 9.5m (3.0 * 980 / 9.5 = 309px)
        contentHeightPx: 309,
        bottomGap: 348,
        drawnHeightPx: 329
    },
    edmontosaurus: {
        image: '/images/cyber/edmontosaurus_battle.webp',
        // Giant North American hadrosaurid with fleshy head comb, realHeight 5.8m, Length 12.0m (5.8 * 980 / 12.0 = 474px)
        contentHeightPx: 474,
        bottomGap: 346,
        drawnHeightPx: 333
    },
    ichthyosaurus: {
        image: '/images/cyber/ichthyosaurus_battle.webp',
        // Dolphin-like Early Jurassic marine reptile, realHeight 1.5m, Length 3.3m (1.5 * 980 / 3.3 = 445px)
        contentHeightPx: 445,
        bottomGap: 341,
        drawnHeightPx: 343
    },
    bajadasaurus: {
        image: '/images/cyber/bajadasaurus_battle.webp',
        // Forward-curving double-row neck-spined dicraeosaurid sauropod, realHeight 3.5m, Length 10.0m (3.5 * 980 / 10.0 = 343px)
        contentHeightPx: 343,
        bottomGap: 297,
        drawnHeightPx: 431
    },
    carcharodontosaurus: {
        image: '/images/cyber/carcharodontosaurus_battle.webp',
        // North African shark-toothed giant theropod, realHeight 4.0m, Length 13.0m (4.0 * 980 / 13.0 = 302px)
        contentHeightPx: 302,
        bottomGap: 330,
        drawnHeightPx: 364
    },
    ouranosaurus: {
        image: '/images/cyber/ouranosaurus_battle.webp',
        // Early Cretaceous African sail-backed iguanodontian, realHeight 3.0m, Length 7.0m (3.0 * 980 / 7.0 = 420px)
        contentHeightPx: 420,
        bottomGap: 293,
        drawnHeightPx: 438
    },
    lambeosaurus: {
        image: '/images/cyber/lambeosaurus_battle.webp',
        // Hatchet-crested Late Cretaceous hadrosaurid, realHeight 4.0m, Length 9.0m (4.0 * 980 / 9.0 = 436px)
        contentHeightPx: 436,
        bottomGap: 302,
        drawnHeightPx: 421
    },
    mamenchisaurus: {
        image: '/images/cyber/mamenchisaurus_battle.webp',
        // Asia's legendary ultra-long-necked sauropod (1:1 skeleton-matched 15.3m tall), realHeight 15.5m, Length 22.0m (15.5 * 980 / 22.0 = 690px)
        contentHeightPx: 690,
        bottomGap: 172,
        drawnHeightPx: 680
    },
    dreadnoughtus: {
        image: '/images/cyber/dreadnoughtus_battle.webp',
        // Heavy-built Patagonian super-titanosaur, realHeight 9.0m, Length 26.0m (9.0 * 980 / 26.0 = 339px)
        contentHeightPx: 339,
        bottomGap: 292,
        drawnHeightPx: 440
    },
    bruhathkayosaurus: {
        image: '/images/cyber/bruhathkayosaurus_battle.webp',
        // Colossal Indian mega-titanosaur, realHeight 11.0m, Length 38.0m (11.0 * 980 / 38.0 = 284px)
        contentHeightPx: 284,
        bottomGap: 315,
        drawnHeightPx: 395
    },
    human: {
        image: '/images/cyber/dino_papa_real.webp',
        // Photorealistic DINO Papa (1.7m) for real battle mode
        contentHeightPx: 936,
        bottomGap: 44,
        drawnHeightPx: 936
    },
    car: {
        image: '/images/cyber/car_real.webp',
        // Photorealistic passenger SUV, realHeight 1.5m, realLength 4.5m
        contentHeightPx: 327,
        bottomGap: 325,
        drawnHeightPx: 373
    },
    elephant: {
        image: '/images/cyber/elephant_real.webp',
        // Photorealistic African Elephant, realHeight 3.2m
        contentHeightPx: 817,
        bottomGap: 103,
        drawnHeightPx: 817
    },
    whale: {
        image: '/images/cyber/whale_real.webp',
        // Photorealistic Blue Whale, realHeight 5.0m, realLength 30.0m (calibrated to exact 30.0m)
        contentHeightPx: 163,
        bottomGap: 409,
        drawnHeightPx: 206
    },
    airplane: {
        image: '/images/cyber/airplane_real.webp',
        // Photorealistic Commercial Jet Airliner, realHeight 19.0m, realLength 70.0m
        contentHeightPx: 260,
        bottomGap: 382,
        drawnHeightPx: 260
    }
};
