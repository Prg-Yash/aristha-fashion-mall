(function(w){
  'use strict';

  var WA = 'https://wa.me/919866755488';
  var PHONE = '+91 98667 55488';
  var EMAIL = 'asrithafashionmall@gmail.com';
  var ADDRESS = 'Opp. Hollywood–Bollywood Theatres, Lakshmipuram Main Road, Guntur, Andhra Pradesh 522007';
  var INSTA = 'https://www.instagram.com/asrithafashionmallguntur/';
  var MAPS = 'https://www.google.com/maps/search/?api=1&query=Asritha+Fashion+Mall+Lakshmipuram+Main+Road+Guntur';

  var P = [
    ['#a62f95','#f4978a'],
    ['#383e8f','#a62f95'],
    ['#fde68a','#f4978a'],
    ['#f4978a','#383e8f'],
    ['#383e8f','#fde68a'],
    ['#a62f95','#fde68a']
  ];

  function slugify(s){
    return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  }

  var IMG = {
    'wedding':'assets/img/wedding.jpg',
    'festive':'assets/img/festive.jpg',
    'party':'assets/img/party.jpg',
    'everyday':'assets/img/everyday.jpg',
    'little-ones':'assets/img/little-ones.jpg',
    'gents':'assets/img/gents.jpg',
    'designer-lehenga-sarees':'assets/img/designer-lehenga-sarees.jpg',
    'anarkalis-gowns':'assets/img/anarkalis-gowns.jpg',
    'co-ord-sets':'assets/img/co-ord-sets.jpg',
    'embroidered-kurta-sets':'assets/img/embroidered-kurta-sets.jpg',
    'kurtas-sherwanis':'assets/img/kurtas-sherwanis.jpg',
    'little-royals':'assets/img/little-royals.jpg',
    'kids-lehenga-choli':'assets/img/kids-lehenga-choli.jpg',
    'floral-party-frock':'assets/img/floral-party-frock.jpg',
    'pink-tulle-party-gown':'assets/img/pink-tulle-party-gown.jpg',
    'boys-casual-sets':'assets/img/boys-casual-sets.jpg',
    'girls-co-ord-set':'assets/img/girls-co-ord-set.jpg',
    'embroidered-dress-materials':'assets/img/embroidered-dress-materials.jpg',
    '3-piece-suit-sets':'assets/img/3-piece-suit-sets.jpg',
    'cream-thread-work-kurtis':'assets/img/cream-thread-work-kurtis.jpg',
    'pastel-kurta-sets':'assets/img/pastel-kurta-sets.jpg',
    'men-s-kurta-sets':'assets/img/men-s-kurta-sets.jpg',
    'men-s-printed-shirts':'assets/img/men-s-printed-shirts.jpg',
    'printed-cotton-sarees':'assets/img/printed-cotton-sarees.jpg',
    'sharara-sets':'assets/img/sharara-sets.jpg',
    'lehenga-gowns':'assets/img/wedding.jpg',
    'anarkali-suits':'assets/img/anarkali-suits.jpg',
    'salwar-suits':'assets/img/salwar-suits.jpg',
    'rose-gold-lehenga-saree':'assets/img/designer-lehenga-sarees.jpg',
    'rani-pink-kurta-set':'assets/img/embroidered-kurta-sets.jpg',
    'blush-pink-embroidered-suit':'assets/img/blush-pink-embroidered-suit.jpg'
  };

  var MOODS = [
    { name:'Wedding', subtitle:'Pattu & Bridal', img:'assets/img/wedding.jpg' },
    { name:'Festive', subtitle:'Pooja & Pandaga', img:'assets/img/festive.jpg' },
    { name:'Party', subtitle:'Gowns & Lehengas', img:'assets/img/party.jpg' },
    { name:'Everyday', subtitle:'Kurtis & Cottons', img:'assets/img/everyday.jpg' },
    { name:'Little Ones', subtitle:'Kids Wear', img:'assets/img/little-ones.jpg' },
    { name:'Gents', subtitle:'Kurtas & Sherwanis', img:'assets/img/gents.jpg' }
  ];

  var CATALOG = [
    {
      slug:'rose-gold-lehenga-saree',
      name:'Rose-Gold Lehenga Saree',
      category:'ladies',
      mood:'Wedding',
      collection:'Signature Bridal',
      subtitle:'Ladies · Bridal & Reception',
      price:4499,
      oldPrice:5999,
      badge:'SPOTLIGHT',
      img:'assets/img/designer-lehenga-sarees.jpg',
      gallery:['assets/img/designer-lehenga-sarees.jpg','assets/img/wedding.jpg','assets/img/anarkali-suits.jpg'],
      sizes:['Free Size (Stitched Waist 28–38)','M','L','XL','2XL'],
      colors:[{name:'Rose Gold',hex:'#c98a7c'},{name:'Champagne Gold',hex:'#d4af37'},{name:'Wine Maroon',hex:'#6d1a36'}],
      fabric:'Net & Silk Blend with Sequin + Zari Thread Embroidery',
      description:'Heavy sequin and thread embroidery with a pre-draped dupatta — an effortless showstopper for engagements, receptions, and sangeet nights.',
      highlights:['Pre-draped lehenga saree silhouette for 2-minute wear','Includes matching embroidered unstitched/tailorable blouse piece','Available in custom bridal sizing at our Lakshmipuram store'],
      bestseller:true,
      isNew:true
    },
    {
      slug:'rani-pink-kurta-set',
      name:'Rani Pink Kurta Set',
      category:'ladies',
      mood:'Festive',
      collection:'Festive Classics',
      subtitle:'Ladies · Festive Wear',
      price:1899,
      oldPrice:2499,
      badge:'TRENDING',
      img:'assets/img/embroidered-kurta-sets.jpg',
      gallery:['assets/img/embroidered-kurta-sets.jpg','assets/img/festive.jpg','assets/img/blush-pink-embroidered-suit.jpg'],
      sizes:['S','M','L','XL','2XL','3XL'],
      colors:[{name:'Rani Pink',hex:'#c8176f'},{name:'Powder Blue',hex:'#8cb9d8'},{name:'Deep Indigo',hex:'#383e8f'}],
      fabric:'Silk-Blend Chanderi with Mirror & Silver Thread Work',
      description:'Rich rani pink with silver thread and mirror work on the neckline, paired with matching straight trousers and a sheer organza-bordered dupatta.',
      highlights:['Breathable soft cotton lining inside kurta','Plus sizes up to 3XL stocked in store','Ideal for poojas, pandagas and family gatherings'],
      bestseller:true,
      isNew:false
    },
    {
      slug:'blush-pink-embroidered-suit',
      name:'Blush Pink Embroidered Suit',
      category:'ladies',
      mood:'Party',
      collection:'Party Edit',
      subtitle:'Ladies · Party Wear',
      price:2199,
      oldPrice:2799,
      badge:'PARTY',
      img:'assets/img/blush-pink-embroidered-suit.jpg',
      gallery:['assets/img/blush-pink-embroidered-suit.jpg','assets/img/party.jpg','assets/img/sharara-sets.jpg'],
      sizes:['S','M','L','XL','2XL'],
      colors:[{name:'Blush Pink',hex:'#f0bcc0'},{name:'Ivory Cream',hex:'#efe5dc'},{name:'Dusty Rose',hex:'#c98a92'}],
      fabric:'Georgette with Tonal Resham & Pearl Embroidery',
      description:'Soft blush pink with delicate tonal embroidery on the yoke and scalloped dupatta — graceful evening wear crafted for receptions and celebrations.',
      highlights:['Lightweight flowy georgette drape','Scallop-edged embroidered dupatta included','Colorfast finish with easy dry-clean care'],
      bestseller:false,
      isNew:true
    },
    {
      slug:'lehenga-gowns',
      name:'Lehenga & Gowns',
      category:'ladies',
      mood:'Wedding',
      collection:'The Bridal Collection',
      subtitle:'Ladies · Reception & Bridal',
      price:4999,
      oldPrice:6499,
      badge:'BRIDAL',
      img:'assets/img/wedding.jpg',
      gallery:['assets/img/wedding.jpg','assets/img/designer-lehenga-sarees.jpg','assets/img/anarkalis-gowns.jpg'],
      sizes:['S','M','L','XL','2XL'],
      colors:[{name:'Teal & Rose',hex:'#6fa4b8'},{name:'Bridal Crimson',hex:'#a62f95'},{name:'Gold Ivory',hex:'#fde68a'}],
      fabric:'Art Silk & Embroidered Net with Can-Can Volume',
      description:'Muhurtham and reception-ready bridal lehengas and flowing floor-length gowns finished with intricate zari borders and flattering flared silhouettes.',
      highlights:['Full can-can skirt volume with drawstring waist','Complimentary basic waist & hem alteration in store','Coordinated bridal dupatta with tassel edging'],
      bestseller:true,
      isNew:false
    },
    {
      slug:'designer-lehenga-sarees',
      name:'Designer Lehenga Sarees',
      category:'ladies',
      mood:'Wedding',
      collection:'Signature Collections',
      subtitle:'Ladies · Signature Wedding',
      price:3899,
      oldPrice:4999,
      badge:'SIGNATURE',
      img:'assets/img/designer-lehenga-sarees.jpg',
      gallery:['assets/img/designer-lehenga-sarees.jpg','assets/img/wedding.jpg','assets/img/festive.jpg'],
      sizes:['Free Size (5.5m + Blouse)','M','L','XL'],
      colors:[{name:'Rose Metallic',hex:'#b97a73'},{name:'Royal Plum',hex:'#a62f95'}],
      fabric:'Tissue Organza & Sequin Mesh',
      description:'Fusion saree-lehenga pleats engineered for effortless draping at weddings, haldi ceremonies, and cocktail receptions.',
      highlights:['Ready-to-pleat fall & pico finishing','Shimmer zari pallu with hand-tacked tassels','Matching designer blouse fabric included'],
      bestseller:true,
      isNew:false
    },
    {
      slug:'anarkalis-gowns',
      name:'Anarkalis & Gowns',
      category:'ladies',
      mood:'Party',
      collection:'Signature Collections',
      subtitle:'Ladies · Party & Reception',
      price:2799,
      oldPrice:3499,
      badge:'',
      img:'assets/img/anarkalis-gowns.jpg',
      gallery:['assets/img/anarkalis-gowns.jpg','assets/img/anarkali-suits.jpg','assets/img/party.jpg'],
      sizes:['S','M','L','XL','2XL','3XL'],
      colors:[{name:'Emerald',hex:'#1f6b3a'},{name:'Magenta',hex:'#a62f95'},{name:'Midnight Navy',hex:'#18163d'}],
      fabric:'Flowing Georgette with Zari Yoke',
      description:'Regal kali-cut anarkalis and Indo-western evening gowns tailored for movement, comfort, and festive sparkle.',
      highlights:['16-kali full flare skirt','Soft crepe inner lining','Extended sizes up to 3XL'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'co-ord-sets',
      name:'Co-ord Sets',
      category:'ladies',
      mood:'Everyday',
      collection:'Signature Collections',
      subtitle:'Ladies · Casual & Festive',
      price:1299,
      oldPrice:1699,
      badge:'NEW',
      img:'assets/img/co-ord-sets.jpg',
      gallery:['assets/img/co-ord-sets.jpg','assets/img/everyday.jpg','assets/img/pastel-kurta-sets.jpg'],
      sizes:['S','M','L','XL','2XL'],
      colors:[{name:'Coral Peach',hex:'#f4978a'},{name:'Sage Mint',hex:'#88b39a'},{name:'Lilac',hex:'#b89ad4'}],
      fabric:'Pure Cotton Slub & Linen Blend',
      description:'Trendy matched tunic-and-pant co-ord sets with subtle embroidery and pocketed comfort for workdays, brunches, and casual outings.',
      highlights:['Breathable all-day cotton fabric','Side pockets on trousers','Wrinkle-resistant easy wash'],
      bestseller:false,
      isNew:true
    },
    {
      slug:'embroidered-kurta-sets',
      name:'Embroidered Kurta Sets',
      category:'ladies',
      mood:'Festive',
      collection:'Signature Collections',
      subtitle:'Ladies · Festive Classics',
      price:1699,
      oldPrice:2199,
      badge:'',
      img:'assets/img/embroidered-kurta-sets.jpg',
      gallery:['assets/img/embroidered-kurta-sets.jpg','assets/img/festive.jpg','assets/img/3-piece-suit-sets.jpg'],
      sizes:['S','M','L','XL','2XL','3XL'],
      colors:[{name:'Fuchsia',hex:'#c8176f'},{name:'Mustard Gold',hex:'#d49b2a'}],
      fabric:'Viscose Chanderi Silk',
      description:'Three-piece embroidered kurta sets with intricate neckline motifs, comfortable ankle pants, and coordinated dupattas.',
      highlights:['3-piece complete festive set','Soft elasticated back waistband','Available in S to 3XL'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'embroidered-dress-materials',
      name:'Embroidered Dress Materials',
      category:'ladies',
      mood:'Everyday',
      collection:'New Arrivals',
      subtitle:'Ladies · Offer in store',
      price:999,
      oldPrice:1399,
      badge:'OFFER',
      img:'assets/img/embroidered-dress-materials.jpg',
      gallery:['assets/img/embroidered-dress-materials.jpg','assets/img/salwar-suits.jpg','assets/img/3-piece-suit-sets.jpg'],
      sizes:['Unstitched (Top 2.5m · Bottom 2.5m · Dupatta 2.25m)'],
      colors:[{name:'Plum Wine',hex:'#7a1f5c'},{name:'Teal',hex:'#1e6b6b'},{name:'Marigold',hex:'#e09a2b'}],
      fabric:'Cotton Silk Unstitched Suit Set',
      description:'Unstitched 3-piece dress materials featuring rich thread embroidery on the front panel — tailor it to your exact fit and style.',
      highlights:['Generous 2.5m top & bottom length for any size','Includes full-length embroidered dupatta','Special in-store bundle pricing available'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'3-piece-suit-sets',
      name:'3-Piece Suit Sets',
      category:'ladies',
      mood:'Festive',
      collection:'New Arrivals',
      subtitle:'Ladies · Offer in store',
      price:1499,
      oldPrice:1999,
      badge:'BESTSELLER',
      img:'assets/img/3-piece-suit-sets.jpg',
      gallery:['assets/img/3-piece-suit-sets.jpg','assets/img/embroidered-kurta-sets.jpg','assets/img/festive.jpg'],
      sizes:['S','M','L','XL','2XL','3XL'],
      colors:[{name:'Royal Teal',hex:'#0f5f5c'},{name:'Berry Plum',hex:'#a62f95'}],
      fabric:'Modal Silk with Zari Piping',
      description:'Guntur’s favourite value-packed 3-piece ready-to-wear suit sets — effortless elegance for family dinners, office celebrations, and poojas.',
      highlights:['Ready-to-wear kurta, trouser & dupatta','Inclusive sizing up to 3XL','Best-selling budget-friendly favourite'],
      bestseller:true,
      isNew:false
    },
    {
      slug:'cream-thread-work-kurtis',
      name:'Cream Thread-work Kurtis',
      category:'ladies',
      mood:'Everyday',
      collection:'New Arrivals',
      subtitle:'Ladies · New',
      price:799,
      oldPrice:1099,
      badge:'NEW',
      img:'assets/img/cream-thread-work-kurtis.jpg',
      gallery:['assets/img/cream-thread-work-kurtis.jpg','assets/img/everyday.jpg','assets/img/pastel-kurta-sets.jpg'],
      sizes:['S','M','L','XL','2XL','3XL'],
      colors:[{name:'Ivory Cream',hex:'#f5efe6'},{name:'Soft Peach',hex:'#f4978a'}],
      fabric:'Pure Cambric Cotton with Chikankari-Style Thread Work',
      description:'Breezy ivory cotton kurtis elevated with delicate pastel thread embroidery — cool, comfortable, and timeless for everyday wear.',
      highlights:['100% breathable cotton for AP summers','Delicate floral placket embroidery','Pairs cleanly with leggings, palazzos, or denim'],
      bestseller:false,
      isNew:true
    },
    {
      slug:'pastel-kurta-sets',
      name:'Pastel Kurta Sets',
      category:'ladies',
      mood:'Everyday',
      collection:'New Arrivals',
      subtitle:'Ladies · Trending',
      price:1399,
      oldPrice:1799,
      badge:'',
      img:'assets/img/pastel-kurta-sets.jpg',
      gallery:['assets/img/pastel-kurta-sets.jpg','assets/img/co-ord-sets.jpg','assets/img/cream-thread-work-kurtis.jpg'],
      sizes:['S','M','L','XL','2XL'],
      colors:[{name:'Powder Mint',hex:'#a9d1c2'},{name:'Blush Lavender',hex:'#d4bee6'}],
      fabric:'Soft Mulmul & Organza Dupatta',
      description:'Soothing pastel hues with delicate gota-patti accents and airy printed dupattas — fresh, minimal, and endlessly wearable.',
      highlights:['Featherlight mulmul cotton comfort','Subtle gota border detailing','Easy machine wash gentle care'],
      bestseller:false,
      isNew:true
    },
    {
      slug:'printed-cotton-sarees',
      name:'Printed Cotton Sarees',
      category:'ladies',
      mood:'Festive',
      collection:'The Bridal Collection',
      subtitle:'Ladies · Festive Sarees',
      price:899,
      oldPrice:1250,
      badge:'',
      img:'assets/img/printed-cotton-sarees.jpg',
      gallery:['assets/img/printed-cotton-sarees.jpg','assets/img/everyday.jpg','assets/img/festive.jpg'],
      sizes:['Free Size (6.3m incl. Blouse Piece)'],
      colors:[{name:'Saffron Red',hex:'#b33b2d'},{name:'Indigo Blue',hex:'#383e8f'}],
      fabric:'Mercerized Handloom-Feel Cotton',
      description:'Crisp, breathable printed cotton sarees with contrast zari borders — ideal for daily wear, gifting, and morning poojas.',
      highlights:['5.5m saree + 0.8m running blouse piece','Soft starch finish that softens with every wash','Great value for family & wedding return gifting'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'sharara-sets',
      name:'Sharara Sets',
      category:'ladies',
      mood:'Party',
      collection:'The Bridal Collection',
      subtitle:'Ladies · Party Wear',
      price:2499,
      oldPrice:3199,
      badge:'',
      img:'assets/img/sharara-sets.jpg',
      gallery:['assets/img/sharara-sets.jpg','assets/img/party.jpg','assets/img/blush-pink-embroidered-suit.jpg'],
      sizes:['S','M','L','XL','2XL'],
      colors:[{name:'Crimson Plum',hex:'#a62f95'},{name:'Mustard',hex:'#e0a82e'}],
      fabric:'Crushed Georgette & Zari Work',
      description:'Playful flared sharara bottoms paired with short peplum/straight kurtis and foil-mirror dupattas for sangeet & mehendi celebrations.',
      highlights:['Wide flared tiered sharara legs','Fully lined peplum/kurta top','Lightweight party silhouette'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'anarkali-suits',
      name:'Anarkali Suits',
      category:'ladies',
      mood:'Wedding',
      collection:'The Bridal Collection',
      subtitle:'Ladies · Engagement',
      price:2899,
      oldPrice:3699,
      badge:'',
      img:'assets/img/anarkali-suits.jpg',
      gallery:['assets/img/anarkali-suits.jpg','assets/img/anarkalis-gowns.jpg','assets/img/wedding.jpg'],
      sizes:['S','M','L','XL','2XL','3XL'],
      colors:[{name:'Ivory Gold',hex:'#f5e8c8'},{name:'Wine Berry',hex:'#7a1b4b'}],
      fabric:'Silk Georgette with Antique Zari',
      description:'Floor-sweeping engagement anarkali suits featuring rich yoke embroidery and dramatic swirling flares.',
      highlights:['Complete 3-piece suit with churidar & dupatta','Flattering princess-seam tailoring','Plus sizes available in store'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'salwar-suits',
      name:'Salwar Suits',
      category:'ladies',
      mood:'Festive',
      collection:'The Bridal Collection',
      subtitle:'Ladies · Family Functions',
      price:1199,
      oldPrice:1599,
      badge:'',
      img:'assets/img/salwar-suits.jpg',
      gallery:['assets/img/salwar-suits.jpg','assets/img/festive.jpg','assets/img/3-piece-suit-sets.jpg'],
      sizes:['M','L','XL','2XL','3XL'],
      colors:[{name:'Teal Peacock',hex:'#1d6b6e'},{name:'Coral',hex:'#f4978a'}],
      fabric:'Cotton Silk Blend',
      description:'Classic Patiala and straight salwar suits crafted for effortless comfort through long family wedding functions.',
      highlights:['Relaxed traditional salwar drape','Bright festive contrast dupatta','Durable embroidery & stitching'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'men-s-kurta-sets',
      name:'Men’s Kurta Sets',
      category:'gents',
      mood:'Gents',
      collection:'The Bridal Collection',
      subtitle:'Gents · Wedding & Festive',
      price:1799,
      oldPrice:2399,
      badge:'',
      img:'assets/img/men-s-kurta-sets.jpg',
      gallery:['assets/img/men-s-kurta-sets.jpg','assets/img/kurtas-sherwanis.jpg','assets/img/gents.jpg'],
      sizes:['S (36)','M (38)','L (40)','XL (42)','2XL (44)','3XL (46)'],
      colors:[{name:'Champagne Gold',hex:'#d6c297'},{name:'Royal Purple',hex:'#482463'},{name:'Ivory',hex:'#f4efe6'}],
      fabric:'Jacquard Art Silk & Cotton-Silk Pyjama',
      description:'Crisp mandarin-collar kurtas with subtle placket embroidery paired with tailored churidar/straight pyjamas for weddings and pandagas.',
      highlights:['Available from size 36 to 46 (plus sizes included)','Breathable cotton-blend pyjama','Optional matching Nehru jacket in store'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'kurtas-sherwanis',
      name:'Kurtas & Sherwanis',
      category:'gents',
      mood:'Gents',
      collection:'Signature Collections',
      subtitle:'Gents · Wedding Couture',
      price:3499,
      oldPrice:4499,
      badge:'SIGNATURE',
      img:'assets/img/kurtas-sherwanis.jpg',
      gallery:['assets/img/kurtas-sherwanis.jpg','assets/img/gents.jpg','assets/img/men-s-kurta-sets.jpg'],
      sizes:['36','38','40','42','44','46'],
      colors:[{name:'Cream & Gold',hex:'#e6d6b5'},{name:'Indigo',hex:'#383e8f'}],
      fabric:'Raw Silk Finish with Zari Collar & Buttons',
      description:'Regal wedding sherwanis, dhoti-kurta ensembles, and tailored Indo-western bandhgalas designed for groomsmen and family celebrations.',
      highlights:['Structured shoulder tailoring','Antique metallic buttons & pocket square','Coordinated stole/dupatta options in store'],
      bestseller:true,
      isNew:false
    },
    {
      slug:'men-s-printed-shirts',
      name:'Men’s Printed Shirts',
      category:'gents',
      mood:'Gents',
      collection:'New Arrivals',
      subtitle:'Gents · Shirts from ₹299',
      price:499,
      oldPrice:799,
      badge:'BESTSELLER',
      img:'assets/img/men-s-printed-shirts.jpg',
      gallery:['assets/img/men-s-printed-shirts.jpg','assets/img/gents.jpg','assets/img/men-s-kurta-sets.jpg'],
      sizes:['S','M','L','XL','2XL','3XL'],
      colors:[{name:'Navy Print',hex:'#222c56'},{name:'Olive Leaf',hex:'#4f6344'},{name:'Crisp White',hex:'#f3f2ee'}],
      fabric:'100% Soft-Wash Cotton Poplin',
      description:'Everyday and weekend printed casual shirts starting from ₹299 in store — tailored regular & slim fits in vibrant prints and solids.',
      highlights:['Value range starting at ₹299 in store','Pre-shrunk breathable cotton','Plus sizes up to 3XL available'],
      bestseller:true,
      isNew:true
    },
    {
      slug:'kids-lehenga-choli',
      name:'Kids Lehenga Choli',
      category:'kids',
      mood:'Little Ones',
      collection:'New Arrivals',
      subtitle:'Kids · Festive',
      price:1199,
      oldPrice:1599,
      badge:'NEW',
      img:'assets/img/kids-lehenga-choli.jpg',
      gallery:['assets/img/kids-lehenga-choli.jpg','assets/img/little-royals.jpg','assets/img/pink-tulle-party-gown.jpg'],
      sizes:['2-3Y','4-5Y','6-7Y','8-9Y','10-12Y'],
      colors:[{name:'Olive & Gold',hex:'#9aa146'},{name:'Rose Pink',hex:'#d86c8c'}],
      fabric:'Soft Tissue Silk with Cotton Lining',
      description:'Adorable festive lehenga cholis crafted with zero-itch soft cotton lining so little girls can dance comfortably all evening.',
      highlights:['100% soft cotton inner lining for sensitive skin','Elasticated drawstring skirt waist','Matching netted dupatta included'],
      bestseller:false,
      isNew:true
    },
    {
      slug:'floral-party-frock',
      name:'Floral Party Frock',
      category:'kids',
      mood:'Little Ones',
      collection:'New Arrivals',
      subtitle:'Kids · Party',
      price:899,
      oldPrice:1199,
      badge:'',
      img:'assets/img/floral-party-frock.jpg',
      gallery:['assets/img/floral-party-frock.jpg','assets/img/pink-tulle-party-gown.jpg','assets/img/little-ones.jpg'],
      sizes:['1-2Y','2-3Y','4-5Y','6-7Y','8-9Y'],
      colors:[{name:'Peach Floral',hex:'#f4978a'},{name:'Buttercream',hex:'#fde68a'}],
      fabric:'Satin Organza with Cotton Inner',
      description:'Cheerful floral party frocks with satin waist bows and gentle flared skirts for birthdays and family celebrations.',
      highlights:['Smooth concealed back zip','Soft cotton lining underneath','Easy-care party wear'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'pink-tulle-party-gown',
      name:'Pink Tulle Party Gown',
      category:'kids',
      mood:'Little Ones',
      collection:'New Arrivals',
      subtitle:'Kids · Party',
      price:1499,
      oldPrice:1999,
      badge:'BESTSELLER',
      img:'assets/img/pink-tulle-party-gown.jpg',
      gallery:['assets/img/pink-tulle-party-gown.jpg','assets/img/floral-party-frock.jpg','assets/img/kids-lehenga-choli.jpg'],
      sizes:['2-3Y','4-5Y','6-7Y','8-9Y','10-12Y'],
      colors:[{name:'Fairy Pink',hex:'#f29ab8'},{name:'Lavender',hex:'#c7a8e0'}],
      fabric:'Multi-Layer Soft Tulle & Sequined Bodice',
      description:'Princess-style tiered tulle birthday gown with gentle shimmer accents and a fluffy cloud-like silhouette.',
      highlights:['Soft-touch non-scratchy tulle layers','Adjustable back satin tie bow','Kids section #1 bestseller'],
      bestseller:true,
      isNew:false
    },
    {
      slug:'boys-casual-sets',
      name:'Boys’ Casual Sets',
      category:'kids',
      mood:'Little Ones',
      collection:'New Arrivals',
      subtitle:'Kids · Festive & Casual',
      price:749,
      oldPrice:999,
      badge:'',
      img:'assets/img/boys-casual-sets.jpg',
      gallery:['assets/img/boys-casual-sets.jpg','assets/img/little-royals.jpg','assets/img/little-ones.jpg'],
      sizes:['2-3Y','4-5Y','6-7Y','8-9Y','10-12Y'],
      colors:[{name:'Sky & Navy',hex:'#456299'},{name:'Mint & Beige',hex:'#8db8a2'}],
      fabric:'Combed Cotton Twill & Knit',
      description:'Smart shirt-and-pant / kurta-style combo sets for boys — durable, airy, and ready for birthdays, school events, and outings.',
      highlights:['2-piece coordinated outfit','Soft elastic waist trousers','Machine washable durability'],
      bestseller:false,
      isNew:false
    },
    {
      slug:'girls-co-ord-set',
      name:'Girls’ Co-ord Set',
      category:'kids',
      mood:'Little Ones',
      collection:'New Arrivals',
      subtitle:'Kids · Casual',
      price:799,
      oldPrice:1049,
      badge:'NEW',
      img:'assets/img/girls-co-ord-set.jpg',
      gallery:['assets/img/girls-co-ord-set.jpg','assets/img/little-ones.jpg','assets/img/floral-party-frock.jpg'],
      sizes:['4-5Y','6-7Y','8-9Y','10-12Y','12-14Y'],
      colors:[{name:'Coral Blush',hex:'#f4978a'},{name:'Sun Yellow',hex:'#fde68a'}],
      fabric:'Soft Cotton Linen Blend',
      description:'Playful matched top-and-culotte co-ord sets for girls — stylish, light, and great for weekend outings and holidays.',
      highlights:['Breathable summer-friendly weave','Comfortable relaxed fit','Easy mix-and-match pieces'],
      bestseller:false,
      isNew:true
    },
    {
      slug:'little-royals',
      name:'Little Royals Ethnic Set',
      category:'kids',
      mood:'Little Ones',
      collection:'Signature Collections',
      subtitle:'Kids · Ethnic Celebration',
      price:1299,
      oldPrice:1699,
      badge:'SIGNATURE',
      img:'assets/img/little-royals.jpg',
      gallery:['assets/img/little-royals.jpg','assets/img/kids-lehenga-choli.jpg','assets/img/boys-casual-sets.jpg'],
      sizes:['1-2Y','2-3Y','4-5Y','6-7Y','8-9Y','10-12Y'],
      colors:[{name:'Festive Gold',hex:'#e0b145'},{name:'Plum',hex:'#a62f95'}],
      fabric:'Silk-Cotton Blend with Zari Trim',
      description:'Festive pattu pavadai, ethnic kurta-waistcoat sets, and celebration outfits tailored specifically for children.',
      highlights:['Kid-safe soft inner lining','Vibrant festive colourways','Matching sibling looks available in store'],
      bestseller:true,
      isNew:false
    }
  ];

  function getProduct(slug){
    return CATALOG.find(function(p){ return p.slug === slug; }) || CATALOG[0];
  }

  function formatINR(n){
    return '₹' + Number(n || 0).toLocaleString('en-IN');
  }

  function phHtml(imgPath, label, idx){
    var c = P[(idx || 0) % P.length];
    return '<div class="ph ' + (imgPath ? 'has' : '') + '" data-l="' + (label || '') + '" style="--a:' + c[0] + ';--b:' + c[1] + ';' + (imgPath ? '--img:url(' + imgPath + ')' : '') + '">' +
      (imgPath ? '<img src="' + imgPath + '" alt="' + (label || 'Asritha Fashion Mall') + '" loading="lazy">' : '') +
    '</div>';
  }

  /* ---- CART ---- */
  var CART_KEY = 'asritha_cart_v1';
  var PROMO_KEY = 'asritha_promo_v1';
  var ORDER_KEY = 'asritha_last_order_v1';

  function readStorage(k, fallback){
    try {
      var raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch(e){
      return fallback;
    }
  }
  function writeStorage(k, val){
    try { localStorage.setItem(k, JSON.stringify(val)); } catch(e){}
  }

  var Cart = {
    get: function(){ return readStorage(CART_KEY, []); },
    save: function(items){
      writeStorage(CART_KEY, items);
      Cart.syncUI();
    },
    add: function(slug, opts){
      opts = opts || {};
      var p = getProduct(slug);
      var size = opts.size || (p.sizes && p.sizes[0]) || 'Standard';
      var color = opts.color || (p.colors && p.colors[0] && p.colors[0].name) || 'Default';
      var qty = Math.max(1, parseInt(opts.qty || 1, 10));
      var key = p.slug + '::' + size + '::' + color;
      var items = Cart.get();
      var found = items.find(function(x){ return x.key === key; });
      if(found){ found.qty += qty; }
      else {
        items.push({
          key: key,
          slug: p.slug,
          name: p.name,
          price: p.price,
          oldPrice: p.oldPrice || p.price,
          img: p.img,
          size: size,
          color: color,
          qty: qty
        });
      }
      Cart.save(items);
      showToast('Added "' + p.name + '" to bag');
      return items;
    },
    updateQty: function(key, qty){
      var items = Cart.get();
      if(qty <= 0){
        items = items.filter(function(x){ return x.key !== key; });
      } else {
        items.forEach(function(x){ if(x.key === key) x.qty = qty; });
      }
      Cart.save(items);
      return items;
    },
    remove: function(key){
      var items = Cart.get().filter(function(x){ return x.key !== key; });
      Cart.save(items);
      return items;
    },
    clear: function(){
      Cart.save([]);
      Cart.setPromo('');
    },
    count: function(){
      return Cart.get().reduce(function(s, x){ return s + (x.qty || 0); }, 0);
    },
    subtotal: function(){
      return Cart.get().reduce(function(s, x){ return s + (x.price * x.qty); }, 0);
    },
    getPromo: function(){ return readStorage(PROMO_KEY, ''); },
    setPromo: function(code){ writeStorage(PROMO_KEY, (code || '').trim().toUpperCase()); },
    discount: function(subtotal){
      var code = Cart.getPromo();
      if(code === 'ASRITHA10' || code === 'FESTIVE10') return Math.round(subtotal * 0.10);
      if(code === 'GUNTUR200' && subtotal >= 1500) return 200;
      return 0;
    },
    syncUI: function(){
      var n = Cart.count();
      document.querySelectorAll('.bag-cnt').forEach(function(el){
        el.textContent = n;
      });
    },
    whatsappText: function(){
      var items = Cart.get();
      if(!items.length) return WA + '?text=' + encodeURIComponent("Hi Asritha Fashion Mall, I'd like to enquire about your collection.");
      var lines = ['Hi Asritha Fashion Mall, I would like to order / enquire about:'];
      items.forEach(function(x, i){
        lines.push((i+1) + '. ' + x.name + ' (' + x.size + ', ' + x.color + ') x ' + x.qty + ' — ' + formatINR(x.price * x.qty));
      });
      var sub = Cart.subtotal();
      var disc = Cart.discount(sub);
      lines.push('Total: ' + formatINR(Math.max(0, sub - disc)));
      return WA + '?text=' + encodeURIComponent(lines.join('\n'));
    }
  };

  /* ---- TOAST ---- */
  var toastTimer;
  function showToast(msg){
    var el = document.getElementById('toast');
    if(!el){
      el = document.createElement('div');
      el.id = 'toast';
      el.innerHTML = '<span></span><a href="cart.html">View Bag →</a>';
      document.body.appendChild(el);
    }
    el.querySelector('span').textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ el.classList.remove('show'); }, 3200);
  }

  /* ---- SHARED CHROME (Nav, Mobile Drawer, Footer, Animations) ---- */
  function renderNav(active){
    var links = [
      { id:'home', label:'Home', href:'index.html' },
      { id:'about', label:'About', href:'about.html' },
      { id:'shop', label:'Shop', href:'shop.html' },
      { id:'contact', label:'Contact', href:'contact.html' }
    ];
    var nav = document.querySelector('nav.site-nav');
    if(nav){
      nav.innerHTML =
        '<a href="index.html" class="nl"><img alt="Asritha Fashion Mall"></a>' +
        '<div class="nav-links">' + links.map(function(l){
          return '<a href="' + l.href + '" class="' + (active === l.id ? 'on' : '') + '">' + l.label + '</a>';
        }).join('') + '</div>' +
        '<div class="nav-acts">' +
          '<a href="cart.html" class="bag-btn ' + (active === 'cart' ? 'on' : '') + '">Bag <span class="bag-cnt">0</span></a>' +
          '<button class="burger" aria-label="Menu">☰</button>' +
        '</div>';
    }
    if(!document.getElementById('mobNav')){
      var d = document.createElement('div');
      d.id = 'mobNav';
      d.innerHTML =
        '<div class="mn-top"><a href="index.html"><img alt="Asritha Fashion Mall"></a><button class="mn-close" aria-label="Close">✕</button></div>' +
        '<div class="mn-links">' +
          '<a href="index.html" class="' + (active==='home'?'on':'') + '">Home</a>' +
          '<a href="about.html" class="' + (active==='about'?'on':'') + '">About</a>' +
          '<a href="shop.html" class="' + (active==='shop'?'on':'') + '">Shop</a>' +
          '<a href="contact.html" class="' + (active==='contact'?'on':'') + '">Contact</a>' +
          '<a href="cart.html" class="' + (active==='cart'?'on':'') + '">Bag (<span class="bag-cnt">0</span>)</a>' +
        '</div>' +
        '<div class="mn-foot"><a class="btn" href="tel:+919866755488">Call +91 98667 55488</a><a class="btn g" href="' + WA + '" target="_blank" rel="noopener">WhatsApp Store</a></div>';
      document.body.appendChild(d);
    }
    var mob = document.getElementById('mobNav');
    var burger = document.querySelector('.burger');
    var closer = mob.querySelector('.mn-close');
    if(burger) burger.onclick = function(){ mob.classList.add('open'); };
    if(closer) closer.onclick = function(){ mob.classList.remove('open'); };
    mob.querySelectorAll('a').forEach(function(a){ a.onclick = function(){ mob.classList.remove('open'); }; });
  }

  function renderFooter(){
    var ft = document.querySelector('footer.site-footer');
    if(!ft) return;
    ft.innerHTML =
      '<div class="top">' +
        '<div><img class="fl-logo" alt="Asritha Fashion Mall logo"><p>Trendy, quality and budget-friendly fashion for ladies, gents and kids — plus home essentials — on Lakshmipuram Main Road, Guntur.</p><a class="btn" href="' + WA + '" target="_blank" rel="noopener">WhatsApp Store</a></div>' +
        '<div class="cols">' +
          '<div><h5>Shop</h5><ul>' +
            '<li><a href="shop.html">All Collections</a></li>' +
            '<li><a href="shop.html?cat=ladies">Ladies &amp; Sarees</a></li>' +
            '<li><a href="shop.html?cat=gents">Gents Ethnic</a></li>' +
            '<li><a href="shop.html?cat=kids">Kids Wear</a></li>' +
            '<li><a href="shop.html?mood=Wedding">Bridal Wear</a></li>' +
          '</ul></div>' +
          '<div><h5>Explore</h5><ul>' +
            '<li><a href="index.html">Home</a></li>' +
            '<li><a href="about.html">About Us</a></li>' +
            '<li><a href="cart.html">Shopping Bag</a></li>' +
            '<li><a href="checkout.html">Checkout</a></li>' +
            '<li><a href="contact.html">Contact &amp; Visit</a></li>' +
          '</ul></div>' +
          '<div><h5>Store</h5><ul>' +
            '<li>Lakshmipuram Main Road</li>' +
            '<li>Guntur 522007</li>' +
            '<li><a href="tel:+919866755488">+91 98667 55488</a></li>' +
            '<li><a href="' + INSTA + '" target="_blank" rel="noopener">Instagram</a></li>' +
          '</ul></div>' +
        '</div>' +
      '</div>' +
      '<div class="bar"><span>© 2026 Asritha Fashion Mall, Guntur</span><a href="#top">Back to top ↑</a></div>' +
      '<div class="big">Asritha</div>';
  }

  function bindLogos(){
    var logoSrc = (typeof LOGO !== 'undefined' ? LOGO : w.LOGO);
    var logolSrc = (typeof LOGOL !== 'undefined' ? LOGOL : w.LOGOL);
    if(logoSrc){
      document.querySelectorAll('img[alt="Asritha Fashion Mall"]').forEach(function(i){ i.src = logoSrc; });
    }
    if(logolSrc){
      document.querySelectorAll('.fl-logo').forEach(function(i){ i.src = logolSrc; });
    }
  }

  function splitWords(n){
    [].slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType === 3){
        var f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function(t){
          if(!t.trim()){ f.appendChild(document.createTextNode(t)); return; }
          var o = document.createElement('span'), i = document.createElement('span');
          o.className = 'o'; i.className = 'i'; i.textContent = t;
          o.appendChild(i); f.appendChild(o);
        });
        c.replaceWith(f);
      } else {
        splitWords(c);
      }
    });
  }

  function initMotion(){
    if(typeof w.gsap === 'undefined') return;
    if(typeof w.ScrollTrigger !== 'undefined') w.gsap.registerPlugin(w.ScrollTrigger);

    if(typeof w.Lenis !== 'undefined'){
      var L = new w.Lenis({ lerp: 0.085 });
      if(typeof w.ScrollTrigger !== 'undefined') L.on('scroll', w.ScrollTrigger.update);
      w.gsap.ticker.add(function(t){ L.raf(t * 1000); });
      w.gsap.ticker.lagSmoothing(0);
      document.querySelectorAll('a[href^="#"]').forEach(function(a){
        a.addEventListener('click', function(e){
          var id = a.getAttribute('href');
          if(id.length > 1){
            var t = document.querySelector(id);
            if(t){ e.preventDefault(); L.scrollTo(t); }
          }
        });
      });
    }

    var sb = document.getElementById('sb');
    if(sb && typeof w.ScrollTrigger !== 'undefined'){
      w.gsap.to(sb, { scaleX:1, ease:'none', scrollTrigger:{ scrub:0.3, start:0, end:'max' } });
    }

    document.querySelectorAll('.sp').forEach(function(e){
      splitWords(e);
      var inner = e.querySelectorAll('.i');
      if(e.classList.contains('hi')){
        w.gsap.from(inner, { yPercent:115, stagger:0.06, duration:1.05, ease:'expo.out', delay:0.06, clearProps:'transform' });
      } else if(typeof w.ScrollTrigger !== 'undefined'){
        w.gsap.set(inner, { yPercent:115 });
        w.ScrollTrigger.create({
          trigger:e, start:'top 90%', once:true,
          onEnter:function(){ w.gsap.to(inner, { yPercent:0, stagger:0.06, duration:1.05, ease:'expo.out', clearProps:'transform' }); }
        });
      }
    });

    if(typeof w.ScrollTrigger !== 'undefined'){
      w.ScrollTrigger.batch('.fu', {
        start:'top 92%', once:true,
        onEnter:function(b){ w.gsap.from(b, { y:42, opacity:0, stagger:0.09, duration:0.85, ease:'power3.out', clearProps:'transform,opacity' }); }
      });
      document.querySelectorAll('[data-s]').forEach(function(e){
        var s = +e.dataset.s || 1;
        w.gsap.fromTo(e, { y:s*45 }, { y:-s*45, ease:'none', scrollTrigger:{ trigger:e, start:'top bottom', end:'bottom top', scrub:true } });
      });
      var big = document.querySelector('footer.site-footer .big');
      if(big){
        w.gsap.fromTo(big, { yPercent:50 }, { yPercent:0, ease:'none', scrollTrigger:{ trigger:'footer.site-footer', start:'top bottom', end:'bottom bottom', scrub:true } });
      }
    }

    var fl2 = document.querySelector('.fl2');
    if(fl2){
      w.gsap.set(fl2, { scale:.7 });
      var fx = w.gsap.quickTo(fl2,'x',{duration:.45,ease:'power3'}), fy = w.gsap.quickTo(fl2,'y',{duration:.45,ease:'power3'});
      document.querySelectorAll('.rw[data-img]').forEach(function(r, idx){
        r.addEventListener('mouseenter', function(){
          var c = P[idx % P.length];
          fl2.style.setProperty('--a', c[0]);
          fl2.style.setProperty('--b', c[1]);
          fl2.style.setProperty('--img', 'url(' + r.dataset.img + ')');
          fl2.classList.add('has');
          w.gsap.to(fl2, { opacity:1, scale:1, duration:.35 });
        });
        r.addEventListener('mouseleave', function(){
          w.gsap.to(fl2, { opacity:0, scale:.7, duration:.35 });
        });
        r.addEventListener('mousemove', function(e){
          fx(e.clientX + 36);
          fy(e.clientY - 150);
        });
      });
    }

    if(w.matchMedia && w.matchMedia('(pointer:fine)').matches){
      var c = document.querySelector('.cu');
      if(c){
        var qx = w.gsap.quickTo(c,'x',{duration:.25}), qy = w.gsap.quickTo(c,'y',{duration:.25});
        w.addEventListener('mousemove', function(e){ qx(e.clientX); qy(e.clientY); });
        document.addEventListener('mouseover', function(e){ c.classList.toggle('h', !!e.target.closest('a,button')); });
      }
    }

    document.querySelectorAll('.btn').forEach(function(b){
      b.addEventListener('mousemove', function(e){
        var r = b.getBoundingClientRect();
        w.gsap.to(b, { x:(e.clientX-r.left-r.width/2)*.25, y:(e.clientY-r.top-r.height/2)*.35, duration:.35 });
      });
      b.addEventListener('mouseleave', function(){
        w.gsap.to(b, { x:0, y:0, duration:.6, ease:'elastic.out(1,.4)' });
      });
    });
  }

  function productCardHTML(p, idx){
    return '<article class="pc fu">' +
      '<a class="pw" href="product.html?slug=' + encodeURIComponent(p.slug) + '">' +
        phHtml(p.img, p.name, idx) +
        (p.badge ? '<b class="bd">' + p.badge + '</b>' : '') +
      '</a>' +
      '<h4><a href="product.html?slug=' + encodeURIComponent(p.slug) + '">' + p.name + '</a></h4>' +
      '<p class="sub">' + p.subtitle + '</p>' +
      '<div class="pr-row"><span class="price">' + formatINR(p.price) + '</span>' +
        (p.oldPrice && p.oldPrice > p.price ? '<span class="old">' + formatINR(p.oldPrice) + '</span>' : '') +
      '</div>' +
      '<div class="act-row">' +
        '<button class="btn sm dk js-add" data-slug="' + p.slug + '">Add to Bag</button>' +
        '<a class="link-a" href="product.html?slug=' + encodeURIComponent(p.slug) + '">Details</a>' +
      '</div>' +
    '</article>';
  }

  document.addEventListener('click', function(e){
    var btn = e.target.closest('.js-add');
    if(btn){
      e.preventDefault();
      Cart.add(btn.dataset.slug);
    }
  });

  w.Asritha = {
    WA: WA, PHONE: PHONE, EMAIL: EMAIL, ADDRESS: ADDRESS, INSTA: INSTA, MAPS: MAPS,
    P: P, IMG: IMG, MOODS: MOODS, CATALOG: CATALOG,
    slugify: slugify,
    getProduct: getProduct,
    formatINR: formatINR,
    phHtml: phHtml,
    productCardHTML: productCardHTML,
    Cart: Cart,
    toast: showToast,
    ORDER_KEY: ORDER_KEY,
    readStorage: readStorage,
    writeStorage: writeStorage,
    initSubpage: function(active){
      renderNav(active);
      renderFooter();
      bindLogos();
      Cart.syncUI();
      initMotion();
    },
    initChromeOnly: function(active){
      renderNav(active);
      renderFooter();
      bindLogos();
      Cart.syncUI();
    }
  };
})(window);
