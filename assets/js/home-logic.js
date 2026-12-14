/**
 * Pure domain logic & authentic Asritha Fashion Mall (Guntur) catalog dataset.
 * UMD-compatible (works in browser via window.AsrithaLogic / window.NoolamLogic AND in Node tests).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    var api = factory();
    root.AsrithaLogic = api;
    root.NoolamLogic = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  var HERO_FRAME_COUNT = 90;

  var HERO_BEATS = [
    {
      id: 'beat-1',
      start: 0.0,
      end: 0.21,
      align: 'bottom-left',
      pill: 'LAKSHMIPURAM MAIN ROAD · GUNTUR · FAMILY FASHION',
      title: 'Dressed for\nEvery Moment.',
      sub: 'Trendy, quality, budget-friendly sarees, lehengas, kurtis & kids wear curated for ladies, girls, and families in Guntur.',
      hasActions: true,
    },
    {
      id: 'beat-2',
      start: 0.22,
      end: 0.41,
      align: 'bottom-right',
      title: 'Step inside\nAsritha Mall.',
      sub: 'Racks of fresh festive arrivals, bridal drapes, and everyday kurtis under one roof.',
      hasActions: false,
    },
    {
      id: 'beat-3',
      start: 0.42,
      end: 0.61,
      align: 'top-left',
      title: 'Crafted zari,\nhonest prices.',
      sub: 'Boutique embroidery and rich fabrics from ₹799 to ₹4,999 — zero showroom markup.',
      hasActions: false,
    },
    {
      id: 'beat-4',
      start: 0.62,
      end: 0.80,
      align: 'bottom-right',
      title: 'For ladies, girls\n& little royals.',
      sub: 'From wedding mandap lehengas to breathable daily cottons and kids party gowns.',
      hasActions: false,
    },
    {
      id: 'beat-5',
      start: 0.81,
      end: 1.0,
      align: 'top-left',
      title: 'Loved across\nGuntur every day.',
      sub: 'Opp. Hollywood–Bollywood Theatres · Open daily 10:00 AM to 9:30 PM.',
      hasActions: false,
    },
  ];

  // Six distinct showroom mood photos directly from Asritha Fashion Mall shop.html
  var SIX_MOODS = [
    {
      id: 'wedding-edit',
      label: 'WEDDING EDIT',
      filter: 'lehengas-sarees',
      target: '#bridal',
      img: 'assets/img/asritha-shop/wedding.webp',
    },
    {
      id: 'festive-radiance',
      label: 'FESTIVE WEAR',
      filter: 'kurta-suits',
      target: '#the-rack',
      img: 'assets/img/asritha-shop/festive.webp',
    },
    {
      id: 'party-glam',
      label: 'PARTY & GOWNS',
      filter: 'anarkalis-gowns',
      target: '#the-rack',
      img: 'assets/img/asritha-shop/party.webp',
    },
    {
      id: 'everyday-grace',
      label: 'EVERYDAY KURTIS',
      filter: 'kurta-suits',
      target: '#pick-a-silk',
      img: 'assets/img/asritha-shop/everyday.webp',
    },
    {
      id: 'little-ones',
      label: 'LITTLE ONES',
      filter: 'kids-girls',
      target: '#the-rack',
      img: 'assets/img/asritha-shop/little-ones.webp',
    },
    {
      id: 'bridal-elan',
      label: 'BRIDAL LEHENGAS',
      filter: 'lehengas-sarees',
      target: '#bridal',
      img: 'assets/img/asritha-shop/designer-lehenga-sarees.webp',
    },
  ];

  // Six completely distinct, background-free studio model looks (zero duplicate poses or recolors)
  var TRY_LOOKS = [
    {
      id: 'look-1',
      name: 'Emerald Kali Anarkali',
      catalogSlug: 'anarkali-suits',
      img: 'assets/img/asritha-cutouts/emerald-anarkali.webp',
      pieces: [
        { id: 'l1-p1', num: 1, tag: 'ASRITHA · ANARKALI', name: 'Emerald Kali Anarkali Gown', price: 2899, slug: 'anarkali-suits', img: 'assets/img/asritha-shop/anarkalis-gowns.webp' },
        { id: 'l1-p2', num: 2, tag: 'ASRITHA · DUPATTA', name: 'Gold-Bordered Organza Dupatta', price: 599, slug: 'anarkali-suits', img: 'assets/img/asritha-shop/anarkali-suits.webp' },
        { id: 'l1-p3', num: 3, tag: 'ASRITHA · CHOKER', name: 'Antique Pearl & Kundan Choker', price: 649, slug: 'anarkali-suits', img: 'assets/img/asritha-shop/wedding.webp' },
        { id: 'l1-p4', num: 4, tag: 'ASRITHA · JHUMKAS', name: 'Temple Gold Bell Jhumkas', price: 349, slug: 'anarkali-suits', img: 'assets/img/asritha-shop/festive.webp' },
        { id: 'l1-p5', num: 5, tag: 'ASRITHA · POTLI', name: 'Zari Embroidered Velvet Potli', price: 449, slug: 'anarkali-suits', img: 'assets/img/asritha-shop/party.webp' },
        { id: 'l1-p6', num: 6, tag: 'ASRITHA · BANGLES', name: 'Gold & Pearl Kada Set (6 pcs)', price: 399, slug: 'anarkali-suits', img: 'assets/img/asritha-shop/salwar-suits.webp' },
      ],
    },
    {
      id: 'look-2',
      name: 'Rani Pink Kurta Set',
      catalogSlug: 'rani-pink-kurta-set',
      img: 'assets/img/asritha-cutouts/ranipink-kurta.webp',
      pieces: [
        { id: 'l2-p1', num: 1, tag: 'ASRITHA · KURTA SET', name: 'Rani Pink Chanderi Kurta Set', price: 1899, slug: 'rani-pink-kurta-set', img: 'assets/img/asritha-shop/embroidered-kurta-sets.webp' },
        { id: 'l2-p2', num: 2, tag: 'ASRITHA · DUPATTA', name: 'Sheer Silver-Border Organza Dupatta', price: 499, slug: 'rani-pink-kurta-set', img: 'assets/img/asritha-shop/festive.webp' },
        { id: 'l2-p3', num: 3, tag: 'ASRITHA · NECKLACE', name: 'Silver Filigree Collar Chain', price: 449, slug: 'rani-pink-kurta-set', img: 'assets/img/asritha-shop/blush-pink-embroidered-suit.webp' },
        { id: 'l2-p4', num: 4, tag: 'ASRITHA · JHUMKAS', name: 'Oxidised Silver Mirror Jhumkas', price: 299, slug: 'rani-pink-kurta-set', img: 'assets/img/asritha-shop/salwar-suits.webp' },
        { id: 'l2-p5', num: 5, tag: 'ASRITHA · JUTTIS', name: 'Hand-Beaded Silver Mojaris', price: 549, slug: 'rani-pink-kurta-set', img: 'assets/img/asritha-shop/pastel-kurta-sets.webp' },
        { id: 'l2-p6', num: 6, tag: 'ASRITHA · BANGLES', name: 'Rani & Silver Bangle Stack', price: 299, slug: 'rani-pink-kurta-set', img: 'assets/img/asritha-shop/sharara-sets.webp' },
      ],
    },
    {
      id: 'look-3',
      name: 'Blush Pink Suit Set',
      catalogSlug: 'blush-pink-embroidered-suit',
      img: 'assets/img/asritha-cutouts/blush-suit.webp',
      pieces: [
        { id: 'l3-p1', num: 1, tag: 'ASRITHA · SALWAR SUIT', name: 'Blush Pink Embroidered Suit', price: 2199, slug: 'blush-pink-embroidered-suit', img: 'assets/img/asritha-shop/blush-pink-embroidered-suit.webp' },
        { id: 'l3-p2', num: 2, tag: 'ASRITHA · DUPATTA', name: 'Scalloped Resham Georgette Dupatta', price: 549, slug: 'blush-pink-embroidered-suit', img: 'assets/img/asritha-shop/pastel-kurta-sets.webp' },
        { id: 'l3-p3', num: 3, tag: 'ASRITHA · EARRINGS', name: 'Clustered Pearl Floral Studs', price: 279, slug: 'blush-pink-embroidered-suit', img: 'assets/img/asritha-shop/party.webp' },
        { id: 'l3-p4', num: 4, tag: 'ASRITHA · BRACELET', name: 'Rose-Gold Pearl Cuff Kada', price: 329, slug: 'blush-pink-embroidered-suit', img: 'assets/img/asritha-shop/everyday.webp' },
        { id: 'l3-p5', num: 5, tag: 'ASRITHA · CLUTCH', name: 'Blush Satin Embroidered Clutch', price: 499, slug: 'blush-pink-embroidered-suit', img: 'assets/img/asritha-shop/wedding.webp' },
        { id: 'l3-p6', num: 6, tag: 'ASRITHA · JUTTIS', name: 'Ivory Gold Zari Juttis', price: 549, slug: 'blush-pink-embroidered-suit', img: 'assets/img/asritha-shop/salwar-suits.webp' },
      ],
    },
    {
      id: 'look-4',
      name: 'Crimson Festive Sharara',
      catalogSlug: 'sharara-sets',
      img: 'assets/img/asritha-cutouts/crimson-sharara.webp',
      pieces: [
        { id: 'l4-p1', num: 1, tag: 'ASRITHA · SHARARA SET', name: 'Crimson Zari Crushed Sharara Set', price: 2499, slug: 'sharara-sets', img: 'assets/img/asritha-shop/sharara-sets.webp' },
        { id: 'l4-p2', num: 2, tag: 'ASRITHA · DUPATTA', name: 'Gold-Tassel Net Festive Dupatta', price: 499, slug: 'sharara-sets', img: 'assets/img/asritha-shop/festive.webp' },
        { id: 'l4-p3', num: 3, tag: 'ASRITHA · CHOKER', name: 'Sangeet Gold Bead Choker', price: 599, slug: 'sharara-sets', img: 'assets/img/asritha-shop/wedding.webp' },
        { id: 'l4-p4', num: 4, tag: 'ASRITHA · JHUMKAS', name: 'Antique Dome Gold Jhumkas', price: 329, slug: 'sharara-sets', img: 'assets/img/asritha-shop/anarkalis-gowns.webp' },
        { id: 'l4-p5', num: 5, tag: 'ASRITHA · BANGLES', name: 'Festive Maroon & Gold Bangles', price: 349, slug: 'sharara-sets', img: 'assets/img/asritha-shop/anarkali-suits.webp' },
        { id: 'l4-p6', num: 6, tag: 'ASRITHA · FOOTWEAR', name: 'Gota-Work Gold Juttis', price: 529, slug: 'sharara-sets', img: 'assets/img/asritha-shop/designer-lehenga-sarees.webp' },
      ],
    },
    {
      id: 'look-5',
      name: 'Sage Pastel Kurta Set',
      catalogSlug: 'pastel-kurta-sets',
      img: 'assets/img/asritha-cutouts/pastel-coord.webp',
      pieces: [
        { id: 'l5-p1', num: 1, tag: 'ASRITHA · KURTA SET', name: 'Sage Chanderi Pastel Kurta Set', price: 1399, slug: 'pastel-kurta-sets', img: 'assets/img/asritha-shop/pastel-kurta-sets.webp' },
        { id: 'l5-p2', num: 2, tag: 'ASRITHA · DUPATTA', name: 'Gota-Patti Mulmul Airy Dupatta', price: 399, slug: 'pastel-kurta-sets', img: 'assets/img/asritha-shop/everyday.webp' },
        { id: 'l5-p3', num: 3, tag: 'ASRITHA · EARRINGS', name: 'Dainty Pearl Drop Jhumkas', price: 249, slug: 'pastel-kurta-sets', img: 'assets/img/asritha-shop/salwar-suits.webp' },
        { id: 'l5-p4', num: 4, tag: 'ASRITHA · BANGLES', name: 'Ivory Thread & Gold Bangles', price: 279, slug: 'pastel-kurta-sets', img: 'assets/img/asritha-shop/blush-pink-embroidered-suit.webp' },
        { id: 'l5-p5', num: 5, tag: 'ASRITHA · TOTE', name: 'Handwoven Cotton Potli Bag', price: 399, slug: 'pastel-kurta-sets', img: 'assets/img/asritha-shop/party.webp' },
        { id: 'l5-p6', num: 6, tag: 'ASRITHA · JUTTIS', name: 'Cream Thread-Work Flats', price: 499, slug: 'pastel-kurta-sets', img: 'assets/img/asritha-shop/festive.webp' },
      ],
    },
    {
      id: 'look-6',
      name: 'Rose-Gold Lehenga Saree',
      catalogSlug: 'rose-gold-lehenga-saree',
      img: 'assets/img/asritha-cutouts/rosegold-lehenga.webp',
      pieces: [
        { id: 'l6-p1', num: 1, tag: 'ASRITHA · LEHENGA SAREE', name: 'Rose-Gold Sequin Lehenga Saree', price: 4499, slug: 'rose-gold-lehenga-saree', img: 'assets/img/asritha-shop/designer-lehenga-sarees.webp' },
        { id: 'l6-p2', num: 2, tag: 'ASRITHA · BLOUSE', name: 'Zari-Worked Rose-Gold Choli', price: 899, slug: 'rose-gold-lehenga-saree', img: 'assets/img/asritha-shop/wedding.webp' },
        { id: 'l6-p3', num: 3, tag: 'ASRITHA · CHOKER', name: 'Bridal Kundan & Pearl Choker', price: 799, slug: 'rose-gold-lehenga-saree', img: 'assets/img/asritha-shop/blush-pink-embroidered-suit.webp' },
        { id: 'l6-p4', num: 4, tag: 'ASRITHA · JHUMKAS', name: 'Temple Gold Pearl Jhumkas', price: 399, slug: 'rose-gold-lehenga-saree', img: 'assets/img/asritha-shop/anarkalis-gowns.webp' },
        { id: 'l6-p5', num: 5, tag: 'ASRITHA · BANGLES', name: 'Rose-Gold Bridal Bangle Set (6 pcs)', price: 449, slug: 'rose-gold-lehenga-saree', img: 'assets/img/asritha-shop/embroidered-kurta-sets.webp' },
        { id: 'l6-p6', num: 6, tag: 'ASRITHA · CLUTCH', name: 'Shimmer Champagne Bridal Potli', price: 555, slug: 'rose-gold-lehenga-saree', img: 'assets/img/asritha-shop/pastel-kurta-sets.webp' },
      ],
    },
  ];

  // Six completely unique full-length studio cutouts on the fanned Pick a Style arc (zero duplicate models)
  var PICK_SILKS = [
    { id: 'silk-1', slug: 'sharara-sets', lines: ['CRIMSON', 'SHARARA'], name: 'Crimson Festive Sharara', price: 2499, bg: '#9B1525', img: 'assets/img/asritha-cutouts/crimson-sharara.webp' },
    { id: 'silk-2', slug: 'anarkali-suits', lines: ['EMERALD', 'ANARKALI'], name: 'Emerald Kali Anarkali', price: 2899, bg: '#D68928', img: 'assets/img/asritha-cutouts/emerald-anarkali.webp' },
    { id: 'silk-3', slug: 'rose-gold-lehenga-saree', lines: ['ROSE GOLD', 'LEHENGA'], name: 'Rose-Gold Lehenga Saree', price: 4499, bg: '#8C1D56', img: 'assets/img/asritha-cutouts/rosegold-lehenga.webp' },
    { id: 'silk-4', slug: 'rani-pink-kurta-set', lines: ['RANI PINK', 'KURTA SET'], name: 'Rani Pink Kurta Set', price: 1899, bg: '#1F6D5C', img: 'assets/img/asritha-cutouts/ranipink-kurta.webp' },
    { id: 'silk-5', slug: 'pastel-kurta-sets', lines: ['SAGE', 'MULMUL'], name: 'Sage Pastel Kurta Set', price: 1399, bg: '#A6462A', img: 'assets/img/asritha-cutouts/pastel-coord.webp' },
    { id: 'silk-6', slug: 'blush-pink-embroidered-suit', lines: ['BLUSH', 'GEORGETTE'], name: 'Blush Pink Embroidered Suit', price: 2199, bg: '#4A2C6B', img: 'assets/img/asritha-cutouts/blush-suit.webp' },
  ];

  var RACK_CATEGORIES = [
    { id: 'all', label: 'All pieces' },
    { id: 'lehengas-sarees', label: 'Lehengas' },
    { id: 'anarkalis-gowns', label: 'Anarkalis' },
    { id: 'kurta-suits', label: 'Kurta & Suit Sets' },
    { id: 'shararas-coords', label: 'Shararas' },
    { id: 'kids-girls', label: 'Kids & Girls' },
  ];

  // Nine 100% unique real Asritha garments on wooden hangers:
  // sideImg is displayed BY DEFAULT on the rail; frontImg (original dress) is revealed smoothly ON HOVER and in Rack Detail.
  var RACK_ITEMS = [
    {
      id: 'rk-01',
      slug: 'rose-gold-lehenga-saree',
      name: 'ASRITHA ROSE-GOLD LEHENGA SAREE',
      price: 4499,
      categories: ['lehengas-sarees'],
      sideImg: 'assets/img/rail-real/rose-pink-lehenga-side.webp',
      frontImg: 'assets/img/rail-real/rose-pink-lehenga-front.webp',
      img: 'assets/img/rail-real/rose-pink-lehenga-front.webp',
      backImg: 'assets/img/rail-real/rose-pink-lehenga-side.webp',
      note: 'Bridal sequin & zari lehenga saree · pre-draped blush dupatta',
    },
    {
      id: 'rk-02',
      slug: 'designer-lehenga-sarees',
      name: 'ASRITHA LILAC CAPE LEHENGA SET',
      price: 3899,
      categories: ['lehengas-sarees'],
      sideImg: 'assets/img/rail-real/lilac-cape-lehenga-side.webp',
      frontImg: 'assets/img/rail-real/lilac-cape-lehenga-front.webp',
      img: 'assets/img/rail-real/lilac-cape-lehenga-front.webp',
      backImg: 'assets/img/rail-real/lilac-cape-lehenga-side.webp',
      note: 'Designer pastel lilac lehenga with hand-worked sheer cape drape',
    },
    {
      id: 'rk-03',
      slug: 'anarkali-suits',
      name: 'ASRITHA CRIMSON ZARI ANARKALI',
      price: 2899,
      categories: ['anarkalis-gowns'],
      sideImg: 'assets/img/rail-real/anarkali-crimson-side.webp',
      frontImg: 'assets/img/rail-real/anarkali-crimson.webp',
      img: 'assets/img/rail-real/anarkali-crimson.webp',
      backImg: 'assets/img/rail-real/anarkali-crimson-side.webp',
      note: 'Floor-length crimson georgette anarkali · antique gold zari hem',
    },
    {
      id: 'rk-04',
      slug: 'anarkalis-gowns',
      name: 'ASRITHA JAMUN PURPLE ANARKALI',
      price: 2799,
      categories: ['anarkalis-gowns'],
      sideImg: 'assets/img/rail-real/purple-anarkali-side.webp',
      frontImg: 'assets/img/rail-real/purple-anarkali-front.webp',
      img: 'assets/img/rail-real/purple-anarkali-front.webp',
      backImg: 'assets/img/rail-real/purple-anarkali-side.webp',
      note: 'Royal jamun purple silver-embroidered anarkali · fluid flare',
    },
    {
      id: 'rk-05',
      slug: 'embroidered-kurta-sets',
      name: 'ASRITHA CHAMPAGNE ZARI KURTA SET',
      price: 1699,
      categories: ['kurta-suits'],
      sideImg: 'assets/img/rail-real/champagne-zari-kurta-side.webp',
      frontImg: 'assets/img/rail-real/champagne-zari-kurta-front.webp',
      img: 'assets/img/rail-real/champagne-zari-kurta-front.webp',
      backImg: 'assets/img/rail-real/champagne-zari-kurta-side.webp',
      note: 'Champagne silk-blend kurta set · intricate zari yoke & dupatta',
    },
    {
      id: 'rk-06',
      slug: 'blush-pink-embroidered-suit',
      name: 'ASRITHA PASTEL BLUSH SUIT SET',
      price: 2199,
      categories: ['kurta-suits'],
      sideImg: 'assets/img/rail-real/pastel-blush-side.webp',
      frontImg: 'assets/img/rail-real/pastel-blush.webp',
      img: 'assets/img/rail-real/pastel-blush.webp',
      backImg: 'assets/img/rail-real/pastel-blush-side.webp',
      note: 'Soft blush embroidered 3-piece suit · scalloped festive dupatta',
    },
    {
      id: 'rk-07',
      slug: 'sharara-sets',
      name: 'ASRITHA RANI ZARI SHARARA SET',
      price: 2499,
      categories: ['shararas-coords'],
      sideImg: 'assets/img/rail-real/rani-zari-sharara-side.webp',
      frontImg: 'assets/img/rail-real/rani-zari-sharara-front.webp',
      img: 'assets/img/rail-real/rani-zari-sharara-front.webp',
      backImg: 'assets/img/rail-real/rani-zari-sharara-side.webp',
      note: 'Flared festive rani pink sharara with zari-worked short kurti',
    },
    {
      id: 'rk-08',
      slug: 'kids-lehenga-choli',
      name: 'ASRITHA KIDS RANI LEHENGA CHOLI',
      price: 1199,
      categories: ['kids-girls'],
      sideImg: 'assets/img/rail-real/kids-rani-lehenga-side.webp',
      frontImg: 'assets/img/rail-real/kids-rani-lehenga.webp',
      img: 'assets/img/rail-real/kids-rani-lehenga.webp',
      backImg: 'assets/img/rail-real/kids-rani-lehenga-side.webp',
      note: 'Festive girls rose-pink lehenga choli · soft cotton inner lining',
    },
    {
      id: 'rk-09',
      slug: 'floral-party-frock',
      name: 'ASRITHA KIDS MINT PARTY GOWN',
      price: 899,
      categories: ['kids-girls'],
      sideImg: 'assets/img/rail-real/kids-mint-gown-side.webp',
      frontImg: 'assets/img/rail-real/kids-mint-gown.webp',
      img: 'assets/img/rail-real/kids-mint-gown.webp',
      backImg: 'assets/img/rail-real/kids-mint-gown-side.webp',
      note: 'Twirl-ready pastel mint sequined party gown with satin bow',
    },
  ];

  // Ten completely distinct real products directly from asritha-fashion-mall.vercel.app/shop.html
  var MUSE_EDIT_CARDS = [
    { id: 'me-1', slug: 'designer-lehenga-sarees', kicker: 'BRIDAL · LAKSHMIPURAM', name: 'Rose-Gold Lehenga Saree', price: 4499, img: 'assets/img/asritha-shop/designer-lehenga-sarees.webp' },
    { id: 'me-2', slug: 'anarkalis-gowns', kicker: 'RECEPTION · KALI GOWN', name: 'Crimson & Jamun Anarkalis', price: 2799, img: 'assets/img/asritha-shop/anarkalis-gowns.webp' },
    { id: 'me-3', slug: 'embroidered-kurta-sets', kicker: 'FESTIVE · CHANDERI SILK', name: 'Rani Pink Kurta Set', price: 1899, img: 'assets/img/asritha-shop/embroidered-kurta-sets.webp' },
    { id: 'me-4', slug: 'sharara-sets', kicker: 'SANGEET · PARTY WEAR', name: 'Zari Party Sharara Sets', price: 2499, img: 'assets/img/asritha-shop/sharara-sets.webp' },
    { id: 'me-5', slug: 'anarkali-suits', kicker: 'ENGAGEMENT · ANTIQUE ZARI', name: 'Flared Anarkali Suits', price: 2899, img: 'assets/img/asritha-shop/anarkali-suits.webp' },
    { id: 'me-6', slug: 'salwar-suits', kicker: 'FAMILY · COTTON SILK', name: 'Peacock & Rose Salwar Suits', price: 1199, img: 'assets/img/asritha-shop/salwar-suits.webp' },
    { id: 'me-7', slug: 'pastel-kurta-sets', kicker: 'PASTEL · MULMUL EDIT', name: 'Champagne & Blush Kurtas', price: 1399, img: 'assets/img/asritha-shop/pastel-kurta-sets.webp' },
    { id: 'me-8', slug: 'kids-lehenga-choli', kicker: 'KIDS · FESTIVE WEAR', name: 'Kids Lehenga Choli', price: 1199, img: 'assets/img/asritha-shop/kids-lehenga-choli.webp' },
    { id: 'me-9', slug: 'pink-tulle-party-gown', kicker: 'LITTLE ONES · BESTSELLER', name: 'Pink Tulle Party Gown', price: 1499, img: 'assets/img/asritha-shop/pink-tulle-party-gown.webp' },
    { id: 'me-10', slug: 'little-royals', kicker: 'KIDS · CELEBRATION', name: 'Little Royals Ethnic Set', price: 1299, img: 'assets/img/asritha-shop/little-royals.webp' },
  ];

  var MUSE_FILM_LEFT = [
    'assets/img/asritha-shop/wedding.webp',
    'assets/img/asritha-shop/embroidered-kurta-sets.webp',
    'assets/img/asritha-shop/anarkalis-gowns.webp',
    'assets/img/asritha-shop/blush-pink-embroidered-suit.webp',
    'assets/img/asritha-shop/little-ones.webp',
  ];

  var MUSE_FILM_RIGHT = [
    'assets/img/asritha-shop/sharara-sets.webp',
    'assets/img/asritha-shop/party.webp',
    'assets/img/asritha-shop/pastel-kurta-sets.webp',
    'assets/img/asritha-shop/salwar-suits.webp',
    'assets/img/asritha-shop/pink-tulle-party-gown.webp',
  ];

  // Five real official Instagram Reels directly from @asrithafashionmallguntur
  var MUSE_REELS = [
    {
      id: 'reel-01',
      slug: 'little-royals',
      shortcode: 'Dg2gl2BxOec',
      instagramUrl: 'https://www.instagram.com/reel/Dg2gl2BxOec/',
      embedUrl: 'https://www.instagram.com/reel/Dg2gl2BxOec/embed/',
      handle: '@asrithafashionmallguntur',
      num: 'REEL 01',
      duration: 'IG REEL',
      fabric: 'KIDS & BOYS · JODHPURI EDIT',
      title: 'Trendy Jodhpuri Collection',
      location: '@asrithafashionmallguntur · Guntur',
      caption: 'Fresh festive Jodhpuri & celebration sets straight from our Lakshmipuram Main Road showroom.',
      price: 1299,
      img: 'assets/img/asritha-reels/reel-01.webp',
    },
    {
      id: 'reel-02',
      slug: '3-piece-suit-sets',
      shortcode: 'Dg1uqAXxcw3',
      instagramUrl: 'https://www.instagram.com/reel/Dg1uqAXxcw3/',
      embedUrl: 'https://www.instagram.com/reel/Dg1uqAXxcw3/embed/',
      handle: '@asrithafashionmallguntur',
      num: 'REEL 02',
      duration: 'IG REEL',
      fabric: 'FESTIVE OFFER · 20% OFF',
      title: 'Festive 3-Piece Suit Edit',
      location: '@asrithafashionmallguntur · Guntur',
      caption: 'Flat 20% festive offer on embroidered plum & mustard 3-piece suit sets at Asritha Fashion Mall.',
      price: 1499,
      img: 'assets/img/asritha-reels/reel-02.webp',
    },
    {
      id: 'reel-03',
      slug: 'designer-lehenga-sarees',
      shortcode: 'DgwuxOGMW_j',
      instagramUrl: 'https://www.instagram.com/reel/DgwuxOGMW_j/',
      embedUrl: 'https://www.instagram.com/reel/DgwuxOGMW_j/embed/',
      handle: '@asrithafashionmallguntur',
      num: 'REEL 03',
      duration: 'IG REEL',
      fabric: 'BRIDAL & PARTY · 10K SPECIAL',
      title: 'Bridal & Lavender Lehengas',
      location: '@asrithafashionmallguntur · Guntur',
      caption: 'Celebrating 10K+ Instagram family with our latest bridal lehengas, lavender drapes & mirror gowns.',
      price: 3899,
      img: 'assets/img/asritha-reels/reel-03.webp',
    },
    {
      id: 'reel-04',
      slug: 'embroidered-kurta-sets',
      shortcode: 'DguddtMMBbR',
      instagramUrl: 'https://www.instagram.com/reel/DguddtMMBbR/',
      embedUrl: 'https://www.instagram.com/reel/DguddtMMBbR/embed/',
      handle: '@asrithafashionmallguntur',
      num: 'REEL 04',
      duration: 'IG REEL',
      fabric: 'PREMIUM GLASS TISSUE · ZARI',
      title: 'Wine Shade Glass Tissue',
      location: '@asrithafashionmallguntur · Guntur',
      caption: 'Luminous wine-shade glass tissue zari suit set with woven metallic border — new Guntur arrival.',
      price: 1899,
      img: 'assets/img/asritha-reels/reel-04.webp',
    },
    {
      id: 'reel-05',
      slug: 'rose-gold-lehenga-saree',
      shortcode: 'DgqMV4Doe79',
      instagramUrl: 'https://www.instagram.com/reel/DgqMV4Doe79/',
      embedUrl: 'https://www.instagram.com/reel/DgqMV4Doe79/embed/',
      handle: '@asrithafashionmallguntur',
      num: 'REEL 05',
      duration: 'IG REEL',
      fabric: 'ASRITHA MALL · LAKSHMIPURAM',
      title: '10K Family Celebration',
      location: '@asrithafashionmallguntur · Guntur',
      caption: 'Thank you Guntur for 10K+ followers on Instagram — visit us opposite Hollywood–Bollywood Theatres.',
      price: 4499,
      img: 'assets/img/asritha-reels/reel-05.webp',
    },
  ];

  // Seven distinct bridal & festive celebration looks from shop.html (zero duplicate cards)
  var BRIDAL_ITEMS = [
    {
      id: 'br-1',
      slug: 'sharara-sets',
      name: 'Sangeet Party Sharara Set',
      note: 'Royal purple & rani crushed georgette · gold gota hem',
      price: 2499,
      discount: '-10%',
      img: 'assets/img/asritha-shop/sharara-sets.webp',
    },
    {
      id: 'br-2',
      slug: 'party',
      name: 'Twin Pastel Cape Lehengas',
      note: 'Rose pink & lilac net lehengas · sheer hand-worked cape',
      price: 3899,
      discount: '-8%',
      img: 'assets/img/asritha-shop/party.webp',
    },
    {
      id: 'br-3',
      slug: 'wedding',
      name: 'Teal & Peach Wedding Edit',
      note: 'Bridal reception drapes · delicate metallic zari borders',
      price: 4999,
      discount: '',
      img: 'assets/img/asritha-shop/wedding.webp',
    },
    {
      id: 'br-4',
      slug: 'rose-gold-lehenga-saree',
      name: 'Rose-Gold Bridal Lehenga',
      note: 'Heavy sequin & antique zari · signature Guntur bridal pick',
      price: 4499,
      discount: '-12%',
      img: 'assets/img/asritha-shop/designer-lehenga-sarees.webp',
    },
    {
      id: 'br-5',
      slug: 'anarkali-suits',
      name: 'Engagement Flared Anarkali',
      note: 'Floor-sweeping silk georgette · antique resham & zari yoke',
      price: 2899,
      discount: '',
      img: 'assets/img/asritha-shop/anarkali-suits.webp',
    },
    {
      id: 'br-6',
      slug: 'festive',
      name: 'Royal Navy Festive Suit',
      note: 'Silver threadwork silk kurta · festive family celebration',
      price: 1899,
      discount: '-8%',
      img: 'assets/img/asritha-shop/festive.webp',
    },
    {
      id: 'br-7',
      slug: 'salwar-suits',
      name: 'Peacock Teal Salwar Suit',
      note: 'Rich cotton-silk wedding guest suit · contrast dupatta',
      price: 1199,
      discount: '',
      img: 'assets/img/asritha-shop/salwar-suits.webp',
    },
  ];

  var WEAVE_SWATCHES = [
    { id: 'sw-1', slug: 'rose-gold-lehenga-saree', name: 'Rose-Gold Bridal', weave: 'Lehenga Saree', price: 4499, body: '#8C1D56', bodyLight: '#B83476', zari: '#F4D9A0' },
    { id: 'sw-2', slug: 'rani-pink-kurta-set', name: 'Rani Chanderi', weave: 'Kurta Set', price: 1899, body: '#B51763', bodyLight: '#DE3485', zari: '#F2D49B' },
    { id: 'sw-3', slug: 'anarkali-suits', name: 'Emerald Anarkali', weave: 'Kali Gown', price: 2899, body: '#145A3A', bodyLight: '#217E54', zari: '#E7C074' },
    { id: 'sw-4', slug: 'sharara-sets', name: 'Crimson Sharara', weave: 'Festive Set', price: 2499, body: '#8B1424', bodyLight: '#B42438', zari: '#EFC980' },
    { id: 'sw-5', slug: 'blush-pink-embroidered-suit', name: 'Blush Georgette', weave: 'Salwar Suit', price: 2199, body: '#C2747B', bodyLight: '#DE969D', zari: '#F6DFB0' },
    { id: 'sw-6', slug: 'anarkalis-gowns', name: 'Orchid Plum Gown', weave: 'Reception Wear', price: 2799, body: '#5D1B63', bodyLight: '#852D8E', zari: '#E8C276' },
    { id: 'sw-7', slug: 'pastel-kurta-sets', name: 'Sage Mulmul', weave: 'Everyday Kurta', price: 1399, body: '#497A6A', bodyLight: '#689C8B', zari: '#F2D69B' },
    { id: 'sw-8', slug: 'printed-cotton-sarees', name: 'Guntur Cotton', weave: 'Printed Saree', price: 899, body: '#C8792C', bodyLight: '#E39A4D', zari: '#F7E1B0' },
  ];

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function formatINR(amount, withDecimals) {
    var n = Number(amount || 0);
    if (withDecimals) {
      return '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return '₹' + Math.round(n).toLocaleString('en-IN');
  }

  /**
   * Computes normalized scroll progress [0, 1] through a pinned scroll track.
   * Strictly reverses smoothly when scrollY moves back upward.
   */
  function computeScrollProgress(scrollY, trackTop, trackHeight, viewportHeight) {
    var scrollable = Math.max(1, (trackHeight || 0) - (viewportHeight || 0));
    return clamp(((scrollY || 0) - (trackTop || 0)) / scrollable, 0, 1);
  }

  /**
   * Maps normalized progress [0, 1] to discrete hero frame index [0, totalFrames - 1].
   */
  function computeHeroFrameIndex(progress, totalFrames) {
    var n = Math.max(1, totalFrames || HERO_FRAME_COUNT);
    var p = clamp(Number(progress || 0), 0, 1);
    return Math.min(n - 1, Math.floor(p * n));
  }

  /**
   * Resolves active story beat & smooth entrance/exit opacity for any scroll progress [0, 1].
   * Identical behavior whether scrubbing forward or reversing backward.
   */
  function getActiveHeroBeat(progress, beats) {
    var list = beats || HERO_BEATS;
    var p = clamp(Number(progress || 0), 0, 1);
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (p >= b.start && p <= b.end) {
        var span = Math.max(0.001, b.end - b.start);
        var local = (p - b.start) / span;
        var fadeIn = i === 0 ? 1 : clamp(local / 0.22, 0, 1);
        var fadeOut = i === list.length - 1 ? 1 : clamp((1 - local) / 0.22, 0, 1);
        var opacity = Math.min(fadeIn, fadeOut);
        var translateY = i === 0 ? (1 - fadeOut) * -18 : (1 - fadeIn) * 20 - (1 - fadeOut) * 14;
        return { index: i, beat: b, opacity: Number(opacity.toFixed(3)), translateY: Number(translateY.toFixed(2)) };
      }
    }
    var lastIdx = list.length - 1;
    return { index: lastIdx, beat: list[lastIdx], opacity: 0, translateY: 0 };
  }

  /**
   * Computes neighbor-parting transforms for The Rack clothes rail.
   * Garments hang naturally in true side-profile by default; hovering parts neighbors
   * generously left & right while the hovered garment swings open into its original front view.
   */
  function computeRailHangerOffsets(count, hoveredIndex) {
    var out = [];
    for (var i = 0; i < count; i++) {
      if (hoveredIndex === null || hoveredIndex === undefined || hoveredIndex < 0) {
        out.push({ shiftX: 0, rotateY: 0, scale: 1, zIndex: 10 + i, isHovered: false });
      } else if (i === hoveredIndex) {
        out.push({ shiftX: 0, rotateY: 0, scale: 1.15, zIndex: 90, isHovered: true });
      } else {
        var dist = i - hoveredIndex;
        var dir = dist < 0 ? -1 : 1;
        var absDist = Math.abs(dist);
        var shift = dir * Math.max(30, 92 - (absDist - 1) * 14);
        out.push({
          shiftX: shift,
          rotateY: dir < 0 ? -10 : 10,
          scale: 0.95,
          zIndex: 40 - Math.min(30, absDist),
          isHovered: false,
        });
      }
    }
    return out;
  }

  /**
   * Wraps an item index to the shortest signed continuous offset around centerFloat in a ring of length total.
   */
  function wrapContinuousOffset(index, centerFloat, total) {
    var n = Math.max(1, total || 1);
    var d = ((index - centerFloat) % n + n) % n;
    if (d > n / 2) d -= n;
    return d;
  }

  /**
   * Computes inertia snap target index on pointer release given current continuous position and velocity (cards/sec).
   */
  function computeDragSnapTarget(position, velocity) {
    var throwCards = clamp((velocity || 0) * 0.26, -2.4, 2.4);
    return Math.round((position || 0) + throwCards);
  }

  /**
   * Computes continuous full-width fanned 3D arc transforms for Pick a Style cards
   * so cards fill 100% edge-to-edge symmetrically with zero empty side gap.
   */
  function computePickArcTransform(offset, dragVelocity, stageWidth) {
    var v = clamp(Number(dragVelocity || 0), -4.5, 4.5);
    var spread = clamp((stageWidth || 1440) / 1440, 0.78, 1.32);
    var abs = Math.abs(offset);
    var x = offset * 252 * spread;
    var y = abs * abs * 15;
    var z = -abs * 24;
    var rotate = offset * 5.2;
    var rotateY = -offset * 4.5 + clamp(-v * 4.2, -14, 14);
    var scale = Math.max(0.84, 1 - abs * 0.028);
    var opacity = abs > 4.6 ? Math.max(0, 1 - (abs - 4.6) * 2.5) : 1;
    return {
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      z: Number(z.toFixed(1)),
      rotate: Number(rotate.toFixed(2)),
      rotateY: Number(rotateY.toFixed(2)),
      scale: Number(scale.toFixed(3)),
      opacity: Number(opacity.toFixed(3)),
      zIndex: Math.round(30 - abs * 4),
    };
  }

  /**
   * Computes continuous full-width 3D sweeping rainbow arch transforms for The Bridal Collection.
   * Spans 100% edge-to-edge across the viewport with 7 crisp arches and 3D drag banking.
   */
  function computeBridalArcTransform(offset, dragVelocity, stageWidth) {
    var v = clamp(Number(dragVelocity || 0), -4.5, 4.5);
    var spread = clamp((stageWidth || 1440) / 1440, 0.72, 1.32);
    var abs = Math.abs(offset);
    var sign = offset < 0 ? -1 : 1;
    var x = sign * (274 * abs - 13 * abs * abs) * spread;
    var y = 24 * abs + 8.5 * abs * abs;
    var z = -abs * 40 - abs * abs * 10;
    var rotate = offset * 9.5;
    var rotateY = -offset * 8.5 + clamp(-v * 5.0, -16, 16);
    var rotateX = clamp(Math.abs(v) * 1.5, 0, 4.8);
    var scale = Math.max(0.66, 1 - abs * 0.098);
    var opacity = abs > 3.05
      ? Math.max(0, (1 - (abs - 3.05) * 3.2) * 0.56)
      : Math.max(0.56, 1 - abs * 0.145);
    var brightness = Math.max(0.88, 1 - abs * 0.036);
    return {
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      z: Number(z.toFixed(1)),
      rotate: Number(rotate.toFixed(2)),
      rotateY: Number(rotateY.toFixed(2)),
      rotateX: Number(rotateX.toFixed(2)),
      scale: Number(scale.toFixed(3)),
      opacity: Number(opacity.toFixed(3)),
      brightness: Number(brightness.toFixed(3)),
      zIndex: Math.round(50 - abs * 10),
    };
  }

  /**
   * Computes continuous full-width 3D drum ribbon transforms for Style, in motion.
   * Uses perspective-compensated spacing so every adjacent card has clean white air
   * (zero overlap) and sweeps 100% edge-to-edge across 1440px and 1920px+ viewports.
   */
  function computeReelCylinderTransform(offset, dragVelocity, stageWidth) {
    var P = 1380;
    var v = clamp(Number(dragVelocity || 0), -4.5, 4.5);
    var spread = clamp((stageWidth || 1440) / 1440, 0.76, 1.24);
    var abs = Math.abs(offset);
    var sign = offset < 0 ? -1 : 1;
    var z = -38 * abs - 14 * abs * abs;
    var baseScreenX = abs <= 5
      ? (264 * abs - 20.5 * abs * abs)
      : (807.5 + (abs - 5) * 68);
    var xScreen = baseScreenX * spread;
    var x = sign * xScreen * ((P - z) / P);
    var rotateY = clamp(offset * 15.5, -64, 64) + clamp(-v * 4.5, -14, 14);
    var rotateX = clamp(Math.abs(v) * 1.4, 0, 4.5);
    var scale = Math.max(0.64, 1.04 - abs * 0.068);
    var opacity = abs > 5.4
      ? Math.max(0, 1 - (abs - 5.4) * 1.6)
      : 1;
    var brightness = Math.max(0.86, 1 - abs * 0.028);
    return {
      x: Number(x.toFixed(1)),
      z: Number(z.toFixed(1)),
      rotateY: Number(rotateY.toFixed(2)),
      rotateX: Number(rotateX.toFixed(2)),
      angleDeg: Number((offset * 15.5).toFixed(1)),
      scale: Number(scale.toFixed(3)),
      opacity: Number(opacity.toFixed(3)),
      brightness: Number(brightness.toFixed(3)),
      zIndex: Math.round(60 - abs * 8),
    };
  }

  /**
   * Computes cursor-driven 3D tilt for Pick a Style cards.
   */
  function computeCardTilt(relX, relY, maxDeg) {
    var m = maxDeg || 13;
    var cx = clamp(relX, -1, 1);
    var cy = clamp(relY, -1, 1);
    return {
      rotateY: Number((cx * m).toFixed(2)),
      rotateX: Number((-cy * m).toFixed(2)),
    };
  }

  /**
   * Computes bundle pricing with percentage discount (e.g. 10% off full look / trio weave).
   */
  function calcBundlePricing(prices, discountPct) {
    var original = (prices || []).reduce(function (acc, p) {
      return acc + Math.max(0, Number(p || 0));
    }, 0);
    var pct = clamp(Number(discountPct || 0), 0, 90);
    var savings = Math.round(original * (pct / 100));
    var finalPrice = Math.max(0, original - savings);
    return { original: original, savings: savings, finalPrice: finalPrice, discountPct: pct };
  }

  function filterRackItems(items, categoryId) {
    var list = items || RACK_ITEMS;
    if (!categoryId || categoryId === 'all') return list.slice();
    return list.filter(function (it) {
      return Array.isArray(it.categories) && it.categories.indexOf(categoryId) !== -1;
    });
  }

  function getRackCategoryCounts(items, categories) {
    var list = items || RACK_ITEMS;
    var cats = categories || RACK_CATEGORIES;
    var counts = {};
    cats.forEach(function (c) {
      counts[c.id] = c.id === 'all' ? list.length : filterRackItems(list, c.id).length;
    });
    return counts;
  }

  /**
   * Toggles a fabric/style swatch inside a 3-strand weave selection (max 3).
   */
  function updateTrioSelection(selectedIds, swatchId, maxSlots) {
    var max = maxSlots || 3;
    var arr = Array.isArray(selectedIds) ? selectedIds.slice() : [];
    var idx = arr.indexOf(swatchId);
    if (idx !== -1) {
      arr.splice(idx, 1);
      return arr;
    }
    if (arr.length >= max) {
      arr.shift();
    }
    arr.push(swatchId);
    return arr;
  }

  return {
    HERO_FRAME_COUNT: HERO_FRAME_COUNT,
    HERO_BEATS: HERO_BEATS,
    SIX_MOODS: SIX_MOODS,
    TRY_LOOKS: TRY_LOOKS,
    PICK_SILKS: PICK_SILKS,
    RACK_CATEGORIES: RACK_CATEGORIES,
    RACK_ITEMS: RACK_ITEMS,
    MUSE_EDIT_CARDS: MUSE_EDIT_CARDS,
    MUSE_FILM_LEFT: MUSE_FILM_LEFT,
    MUSE_FILM_RIGHT: MUSE_FILM_RIGHT,
    MUSE_REELS: MUSE_REELS,
    BRIDAL_ITEMS: BRIDAL_ITEMS,
    WEAVE_SWATCHES: WEAVE_SWATCHES,
    clamp: clamp,
    formatINR: formatINR,
    computeScrollProgress: computeScrollProgress,
    computeHeroFrameIndex: computeHeroFrameIndex,
    getActiveHeroBeat: getActiveHeroBeat,
    computeRailHangerOffsets: computeRailHangerOffsets,
    wrapContinuousOffset: wrapContinuousOffset,
    computeDragSnapTarget: computeDragSnapTarget,
    computePickArcTransform: computePickArcTransform,
    computeBridalArcTransform: computeBridalArcTransform,
    computeReelCylinderTransform: computeReelCylinderTransform,
    computeCardTilt: computeCardTilt,
    calcBundlePricing: calcBundlePricing,
    filterRackItems: filterRackItems,
    getRackCategoryCounts: getRackCategoryCounts,
    updateTrioSelection: updateTrioSelection,
  };
});
