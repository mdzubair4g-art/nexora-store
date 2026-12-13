const CATALOG_PRODUCTS = [
  // ================= 1. MOBILES & TABLETS (9 items) =================
  {
    sku: 'NX-MOB-001',
    title: 'OnePlus Nord CE 4 Lite 5G (8GB RAM, 128GB, Super Silver)',
    brand: 'OnePlus',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Everyday Carry'],
    price: 19999,
    mrp: 22999,
    flashDeal: false,
    isTrending: true,
    isFeatured: true,
    variants: ['128GB • Super Silver', '256GB • Mega Blue'],
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=80',
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700&q=80'
    ],
    shortDescription: '120Hz AMOLED 5G smartphone with 80W fast charging and 50MP OIS camera.',
    detailedDescription: 'Designed for all-day streaming and social photography, the Nord CE 4 Lite 5G pairs a 5500 mAh battery with rapid 80W SUPERVOOC charging and an ultra-bright 120Hz AMOLED display.',
    specifications: {
      Display: '6.67-inch FHD+ 120Hz AMOLED',
      Camera: '50MP Sony LYT-600 OIS + 16MP Front',
      Battery: '5500 mAh, 80W Fast Charge',
      Connectivity: 'Dual 5G, Wi-Fi, Bluetooth 5.1'
    },
    highlights: ['5500 mAh battery with 80W SUPERVOOC fast charging', '50MP Sony LYT-600 OIS main camera', '120Hz AMOLED display with Aqua Touch'],
    tags: ['smartphone', '5g', 'oneplus', 'amoled', 'android'],
    stock: 42
  },
  {
    sku: 'NX-MOB-002',
    title: 'Samsung Galaxy Tab S9 FE 10.9-inch WQXGA Wi-Fi Tablet (6GB/128GB)',
    brand: 'Samsung',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Laptop & Creator Setup', 'Study & Desk Essentials'],
    price: 34999,
    mrp: 44999,
    flashDeal: false,
    isFeatured: true,
    variants: ['128GB • Gray', '128GB • Mint', '256GB • Lavender'],
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&q=80',
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=700&q=80'
    ],
    shortDescription: '10.9-inch 90Hz tablet with S Pen included and IP68 water resistance.',
    detailedDescription: 'Built for digital note-taking, sketching, and split-screen study sessions, the Galaxy Tab S9 FE features a vivid WQXGA display, metal chassis, and an IP68-rated S Pen right in the box.',
    specifications: {
      Display: '10.9-inch WQXGA (2304x1440) 90Hz',
      Memory: '6GB RAM / 128GB Expandable Storage',
      Protection: 'IP68 Water & Dust Resistant',
      Accessories: 'S Pen Included in Box'
    },
    highlights: ['Includes S Pen in the box', 'IP68 water & dust resistant metal design', '90Hz vivid display with Vision Booster'],
    tags: ['tablet', 'samsung', 's-pen', 'study', 'android'],
    stock: 28
  },
  {
    sku: 'NX-MOB-003',
    title: 'Nothing Phone (2a) Plus 5G (Metallic Grey, 8GB/256GB)',
    brand: 'Nothing',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Streetwear & Sneakers'],
    price: 25999,
    mrp: 29999,
    flashDeal: false,
    isTrending: true,
    variants: ['8GB/256GB • Metallic Grey', '12GB/256GB • Black'],
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=700&q=80'
    ],
    shortDescription: 'Distinctive transparent Glyph LED phone with dual 50MP cameras.',
    detailedDescription: 'Engineered with a clean minimalist aesthetic, the Phone (2a) Plus combines customizable Glyph Interface LED lighting with bloat-free Nothing OS and crisp 50MP imaging front and back.',
    specifications: {
      Display: '6.7-inch Flexible AMOLED 120Hz',
      Camera: '50MP + 50MP Rear, 50MP Front',
      Storage: '256GB UFS Storage',
      OS: 'Nothing OS (Android)'
    },
    highlights: ['Signature Glyph Interface LED notifications', 'Dual 50MP rear cameras + 50MP front camera', 'Clean, ad-free Nothing OS experience'],
    tags: ['nothing', '5g', 'glyph', 'smartphone', 'camera'],
    stock: 30
  },
  {
    sku: 'NX-MOB-004',
    title: 'Apple iPhone 15 (128GB, Midnight Black)',
    brand: 'Apple',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Laptop & Creator Setup'],
    price: 68990,
    mrp: 79900,
    flashDeal: false,
    isFeatured: true,
    isTrending: true,
    variants: ['128GB • Midnight Black', '128GB • Blue', '256GB • Natural'],
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700&q=80',
      'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=700&q=80'
    ],
    shortDescription: 'Dynamic Island Super Retina XDR display with A16 Bionic and USB-C.',
    detailedDescription: 'Featuring color-infused glass and aerospace-grade aluminum, iPhone 15 delivers 48MP high-resolution photography, 2x optical-quality Telephoto framing, and universal USB-C connectivity.',
    specifications: {
      Display: '6.1-inch Super Retina XDR OLED',
      Chip: 'A16 Bionic 5-Core GPU',
      Camera: '48MP Main + 12MP Ultra Wide',
      Port: 'USB-C'
    },
    highlights: ['Dynamic Island alerts & live activities', '48MP main camera with 2x Telephoto', 'Ceramic Shield front & IP68 durability'],
    tags: ['iphone', 'apple', 'ios', '5g', 'creator'],
    stock: 18
  },
  {
    sku: 'NX-MOB-005',
    title: 'Anker Nano II 65W 3-Port GaN Fast Charger (USB-C + USB-A)',
    brand: 'Anker',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Travel Essentials', 'Everyday Carry'],
    price: 3499,
    mrp: 4999,
    flashDeal: true,
    variants: ['65W 3-Port • Black', '65W 3-Port • White'],
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=700&q=80',
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=700&q=80'
    ],
    shortDescription: 'Ultra-compact Gallium Nitride 65W charger for phones, tablets, and laptops.',
    detailedDescription: 'Replace bulky laptop bricks with one pocket-sized GaN II adapter capable of charging a MacBook Air, smartphone, and earbuds simultaneously via intelligent power allocation.',
    specifications: {
      Output: '65W Max Power Delivery',
      Ports: '2x USB-C + 1x USB-A',
      Technology: 'GaN II ActiveShield Thermal Guard',
      Weight: '112 grams'
    },
    highlights: ['Powers laptops, tablets, and phones together', 'Up to 50% smaller than standard 65W adapters', 'Foldable India-plug friendly compact body'],
    tags: ['charger', 'gan', 'usb-c', 'travel', 'fast-charge'],
    stock: 60
  },
  {
    sku: 'NX-MOB-006',
    title: 'Belkin BoostCharge 10,000mAh Magnetic Wireless Power Bank',
    brand: 'Belkin',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Travel Essentials', 'Everyday Carry'],
    price: 3999,
    mrp: 5499,
    flashDeal: true,
    isNewArrival: true,
    variants: ['10,000mAh • Obsidian', '10,000mAh • Frost White'],
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=700&q=80',
      'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=700&q=80'
    ],
    shortDescription: 'Snap-on magnetic 15W wireless power bank with fold-out kickstand.',
    detailedDescription: 'Snap securely onto MagSafe-compatible phones for cable-free top-ups on commutes or flights, complete with an integrated metal kickstand and pass-through USB-C charging.',
    specifications: {
      Capacity: '10,000 mAh Li-Polymer',
      Wireless: 'Up to 15W Magnetic Alignment',
      Wired: '20W USB-C PD Output',
      Extras: 'Integrated Metal Kickstand'
    },
    highlights: ['Strong magnetic snap alignment', 'Built-in kickstand for hands-free viewing', 'Flight-safe 37Wh capacity'],
    tags: ['powerbank', 'magsafe', 'wireless', 'travel', 'mobile'],
    stock: 35
  },
  {
    sku: 'NX-MOB-007',
    title: 'Spigen Ultra Hybrid MagFit Protective Case with Camera Guard',
    brand: 'Spigen',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Everyday Carry'],
    price: 1299,
    mrp: 1999,
    flashDeal: false,
    variants: ['Clear Frost', 'Zero One Matte Black'],
    image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=700&q=80',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=700&q=80'
    ],
    shortDescription: 'Military-grade Air Cushion drop protection with integrated magnetic ring.',
    detailedDescription: 'Combines a shock-absorbing TPU bumper with a crystal-clear polycarbonate back infused with blue resin to resist yellowing while preserving magnetic charger grip.',
    specifications: {
      Material: 'Polycarbonate + TPU Bumper',
      Protection: 'Air Cushion Corner Drop Protection',
      Compatibility: 'Magnetic Wireless Charging Ready',
      Thickness: 'Slim 1.8mm Profile'
    },
    highlights: ['Raised bezels shield screen and camera lenses', 'Built-in magnetic ring for accessories', 'Tactile clicky button covers'],
    tags: ['case', 'spigen', 'cover', 'mobile', 'protection'],
    stock: 80
  },
  {
    sku: 'NX-MOB-008',
    title: 'Xiaomi Pad 6 11-inch 2.8K 144Hz Snapdragon Tablet (8GB/256GB)',
    brand: 'Xiaomi',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Study & Desk Essentials', 'Gaming Zone'],
    price: 26999,
    mrp: 31999,
    flashDeal: false,
    isNewArrival: true,
    variants: ['8GB/256GB • Graphite Gray', '8GB/256GB • Mist Blue'],
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=700&q=80',
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&q=80'
    ],
    shortDescription: '144Hz 2.8K display metal unibody tablet with quad Dolby Atmos speakers.',
    detailedDescription: 'Crafted from sleek aluminum alloy, Xiaomi Pad 6 delivers buttery-smooth 144Hz visuals and Snapdragon 870 performance for study notes, cloud gaming, and media streaming.',
    specifications: {
      Display: '11-inch 2.8K (2880x1800) 144Hz',
      Processor: 'Snapdragon 870 Octa-Core',
      Audio: 'Quad Speakers with Dolby Atmos',
      Battery: '8840 mAh with 33W Charging'
    },
    highlights: ['144Hz 7-stage adaptive refresh rate', 'All-metal slim 6.51mm unibody', 'Quad speakers for immersive cinema audio'],
    tags: ['tablet', 'xiaomi', '144hz', 'study', 'entertainment'],
    stock: 22
  },
  {
    sku: 'NX-MOB-009',
    title: 'Google Pixel 8a 5G (128GB, Aloe Green)',
    brand: 'Google',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Laptop & Creator Setup'],
    price: 44999,
    mrp: 52999,
    flashDeal: false,
    isNewArrival: true,
    variants: ['128GB • Aloe Green', '128GB • Obsidian', '256GB • Bay Blue'],
    image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=700&q=80',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=700&q=80'
    ],
    shortDescription: 'Tensor G3 smartphone with 64MP AI computational photography and 120Hz Actua display.',
    detailedDescription: 'Capture sharp low-light portraits, erase distractions with Magic Editor, and enjoy clean Android experiences backed by Tensor G3 performance and IP67 water protection.',
    specifications: {
      Display: '6.1-inch Actua OLED 120Hz',
      Chip: 'Google Tensor G3 + Titan M2',
      Camera: '64MP Main + 13MP Ultra Wide',
      Rating: 'IP67 Water & Dust Resistance'
    },
    highlights: ['Best Take & Audio Magic Eraser AI camera tools', 'Bright 120Hz Actua OLED display', 'Wireless charging + IP67 protection'],
    tags: ['pixel', 'google', '5g', 'camera', 'android'],
    stock: 16
  },

  // ================= 2. COMPUTERS & ACCESSORIES (9 items) =================
  {
    sku: 'NX-CMP-001',
    title: 'ASUS Vivobook 15 Intel Core i5 13th Gen (16GB RAM/512GB SSD)',
    brand: 'ASUS',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Study & Desk Essentials'],
    price: 48990,
    mrp: 64990,
    flashDeal: false,
    isFeatured: true,
    variants: ['16GB / 512GB • Cool Silver', '16GB / 1TB • Quiet Blue'],
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=700&q=80'
    ],
    shortDescription: 'Thin-and-light 15.6-inch FHD productivity laptop with 16GB RAM and backlit keyboard.',
    detailedDescription: 'Built for coding, spreadsheets, and everyday multitasking, the Vivobook 15 pairs a 13th Gen Intel Core i5 processor with rapid PCIe 4.0 SSD storage and a 180-degree lay-flat hinge.',
    specifications: {
      Processor: 'Intel Core i5-1335U (13th Gen)',
      Memory: '16GB DDR4 RAM / 512GB NVMe SSD',
      Display: '15.6-inch FHD Anti-Glare 60Hz',
      Weight: '1.7 kg with 180° Hinge'
    },
    highlights: ['13th Gen Intel Core i5 processor', '15.6-inch FHD Anti-Glare display', 'Backlit chiclet keyboard with webcam privacy shield'],
    tags: ['laptop', 'asus', 'windows', 'coding', 'office'],
    stock: 24
  },
  {
    sku: 'NX-CMP-002',
    title: 'Apple MacBook Air 13-inch M3 Chip (8GB Unified/256GB SSD)',
    brand: 'Apple',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Travel Essentials'],
    price: 99900,
    mrp: 114900,
    flashDeal: false,
    isTrending: true,
    isFeatured: true,
    variants: ['256GB • Midnight', '256GB • Starlight', '512GB • Space Gray'],
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&q=80',
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80'
    ],
    shortDescription: 'Fanless M3 ultrabook with Liquid Retina display and up to 18-hour battery.',
    detailedDescription: 'Supercharged by the M3 chip, MacBook Air packs silent fanless performance, MagSafe 3 charging, dual Thunderbolt ports, and a 1080p FaceTime HD camera into an 11.3mm aluminum frame.',
    specifications: {
      Chip: 'Apple M3 8-Core CPU / 8-Core GPU',
      Display: '13.6-inch Liquid Retina (500 nits)',
      Ports: 'MagSafe 3, 2x Thunderbolt / USB 4',
      Weight: '1.24 kg'
    },
    highlights: ['Silent fanless thermal architecture', 'Supports up to two external displays with lid closed', 'Backlit Magic Keyboard with Touch ID'],
    tags: ['macbook', 'apple', 'm3', 'ultrabook', 'creator'],
    stock: 14
  },
  {
    sku: 'NX-CMP-003',
    title: 'Dell UltraSharp 27-inch QHD USB-C Hub Monitor (U2724D)',
    brand: 'Dell',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Study & Desk Essentials'],
    price: 36990,
    mrp: 45990,
    flashDeal: false,
    variants: ['27-inch QHD 120Hz • Platinum Silver'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700&q=80',
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80'
    ],
    shortDescription: '120Hz IPS Black QHD display with ComfortView Plus and ergonomic stand.',
    detailedDescription: 'Delivering deeper blacks and vibrant color accuracy, this 27-inch QHD monitor reduces eye fatigue with hardware low-blue-light filtering and built-in USB-C downstream hubs.',
    specifications: {
      Panel: '27-inch IPS Black (2560x1440)',
      RefreshRate: '120Hz Variable',
      Color: '100% sRGB, 98% DCI-P3',
      Adjustability: 'Height, Tilt, Swivel, Pivot'
    },
    highlights: ['120Hz smooth scrolling and cursor response', '98% DCI-P3 creator-grade color coverage', 'Pop-out quick-access front USB-C ports'],
    tags: ['monitor', 'dell', 'qhd', '120hz', 'desk'],
    stock: 15
  },
  {
    sku: 'NX-CMP-004',
    title: 'KeyForge K2 Wireless Mechanical Keyboard (75% Layout, RGB Backlit)',
    brand: 'KeyForge',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Study & Desk Essentials', 'Gaming Zone'],
    price: 5499,
    mrp: 7999,
    flashDeal: false,
    isTrending: true,
    variants: ['Brown Tactile Switch', 'Red Linear Switch'],
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=80',
      'https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=700&q=80'
    ],
    shortDescription: 'Hot-swappable 75% wireless mechanical keyboard for macOS and Windows.',
    detailedDescription: 'Designed for programmers and writers, the KeyForge K2 connects to up to 3 devices via Bluetooth 5.1 or braided USB-C and includes both Mac and Windows modifier keycaps.',
    specifications: {
      Layout: '75% Compact (84 Keys)',
      Switches: 'Hot-Swappable Mechanical',
      Connectivity: 'Bluetooth 5.1 + USB-C Wired',
      Battery: '4000 mAh Rechargeable'
    },
    highlights: ['Hot-swappable mechanical switches', 'Connects up to 3 devices seamlessly', 'PBT double-shot keycaps included'],
    tags: ['keyboard', 'mechanical', 'wireless', 'rgb', 'desk'],
    stock: 38
  },
  {
    sku: 'NX-CMP-005',
    title: 'Logitech MX Master 3S Wireless Performance Mouse (8000 DPI, Quiet Click)',
    brand: 'Logitech',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Everyday Carry'],
    price: 8995,
    mrp: 10995,
    flashDeal: false,
    isFeatured: true,
    variants: ['Graphite', 'Pale Gray'],
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=700&q=80',
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=700&q=80'
    ],
    shortDescription: 'MagSpeed electromagnetic scroll mouse that tracks even on glass surfaces.',
    detailedDescription: 'Engineered with quiet tactile switches and an ergonomic sculpted thumb wheel, the MX Master 3S pairs across 3 computers and scrolls 1,000 lines per second with MagSpeed.',
    specifications: {
      Sensor: '8000 DPI Darkfield (Tracks on Glass)',
      Scroll: 'MagSpeed Electromagnetic Wheel',
      Connectivity: 'Bluetooth + Logi Bolt USB Receiver',
      Battery: 'Up to 70 Days per Charge (USB-C)'
    },
    highlights: ['90% quieter clicks with crisp tactile feel', 'Side thumb wheel for horizontal timeline scrolling', 'Multi-device Flow copy-paste across OS'],
    tags: ['mouse', 'logitech', 'ergonomic', 'wireless', 'creator'],
    stock: 33
  },
  {
    sku: 'NX-CMP-006',
    title: 'SanDisk Extreme 1TB Portable NVMe SSD (1050MB/s, IP65 Rugged)',
    brand: 'SanDisk',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Travel Essentials', 'Everyday Carry'],
    price: 8799,
    mrp: 12999,
    flashDeal: true,
    variants: ['1TB • Monterey', '2TB • Black'],
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=700&q=80',
      'https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=700&q=80'
    ],
    shortDescription: 'Pocket-sized 1050MB/s external SSD with drop and water resistance.',
    detailedDescription: 'Edit 4K footage directly off the drive or back up field photos safely with IP65 water-and-dust sealing, 3-meter drop protection, and a handy carabiner loop.',
    specifications: {
      Capacity: '1TB NVMe Solid State',
      Speed: 'Up to 1050MB/s Read / 1000MB/s Write',
      Interface: 'USB 3.2 Gen 2 Type-C',
      Durability: 'IP65 Water & Dust Resistant'
    },
    highlights: ['Carabiner loop clips easily to camera bags', '256-bit AES hardware encryption support', 'Includes USB-C to C cable & Type-A adapter'],
    tags: ['ssd', 'storage', 'sandisk', 'usb-c', 'creator'],
    stock: 41
  },
  {
    sku: 'NX-CMP-007',
    title: 'Anker 8-in-1 USB-C Hub with 4K 60Hz HDMI, Ethernet & 100W PD',
    brand: 'Anker',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Travel Essentials'],
    price: 3999,
    mrp: 5999,
    flashDeal: false,
    variants: ['Space Gray Aluminum'],
    image: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=700&q=80',
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80'
    ],
    shortDescription: 'Single-cable aluminum dock adding HDMI, SD/microSD, Gigabit LAN, and 10Gbps USB.',
    detailedDescription: 'Turn a single laptop USB-C port into a complete workstation hub with crisp 4K 60Hz HDMI output, 1Gbps wired Ethernet, and high-speed SD card transfer.',
    specifications: {
      DisplayOut: 'HDMI up to 4K @ 60Hz',
      PowerDelivery: '100W Pass-Through Input',
      Ports: '2x USB-A 10Gbps, RJ45, SD/TF, USB-C Data',
      Enclosure: 'Anodized Aluminum'
    },
    highlights: ['4K 60Hz HDMI output for ultra-sharp monitors', 'Dual SD + microSD slots for photographers', 'Braided nylon host cable'],
    tags: ['usb-c', 'hub', 'dongle', 'hdmi', 'dock'],
    stock: 50
  },
  {
    sku: 'NX-CMP-008',
    title: 'Lenovo IdeaPad Slim 3 AMD Ryzen 5 7520U (16GB/512GB SSD, 15.6" FHD)',
    brand: 'Lenovo',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Study & Desk Essentials'],
    price: 42990,
    mrp: 58990,
    flashDeal: true,
    isNewArrival: true,
    variants: ['16GB / 512GB • Arctic Grey'],
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=700&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80'
    ],
    shortDescription: 'Value-packed student laptop with LPDDR5 memory and Rapid Charge Boost.',
    detailedDescription: 'Ideal for college coursework and remote work, the IdeaPad Slim 3 delivers snappy Ryzen 5 responsiveness, Dolby Audio stereo speakers, and Rapid Charge providing 2 hours in 15 minutes.',
    specifications: {
      Processor: 'AMD Ryzen 5 7520U',
      Memory: '16GB LPDDR5 RAM / 512GB SSD',
      Display: '15.6-inch FHD TÜV Low Blue Light',
      Weight: '1.62 kg'
    },
    highlights: ['16GB fast LPDDR5 memory', '1080p webcam with physical privacy shutter', 'MIL-STD-810H tested durability'],
    tags: ['laptop', 'lenovo', 'ryzen', 'student', 'study'],
    stock: 20
  },
  {
    sku: 'NX-CMP-009',
    title: 'Portronics My Buddy Pro Ergonomic Aluminum Laptop Stand',
    brand: 'Portronics',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Study & Desk Essentials'],
    price: 1299,
    mrp: 2499,
    flashDeal: false,
    variants: ['Silver Alloy', 'Space Grey'],
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80'
    ],
    shortDescription: 'Foldable 7-angle ventilated aluminum riser for laptops up to 17 inches.',
    detailedDescription: 'Elevate your laptop screen to eye level to reduce neck strain during long study or coding blocks, with non-slip silicone pads and an open ventilated frame for cooler airflow.',
    specifications: {
      Material: 'CNC Anodized Aluminum Alloy',
      Angles: '7 Adjustable Height Levels',
      Compatibility: '10-inch to 17-inch Laptops & Tablets',
      Weight: '260g with Carrying Pouch'
    },
    highlights: ['Folds flat to slip into any backpack sleeve', 'Anti-skid silicone padding', 'Improves laptop passive cooling'],
    tags: ['stand', 'ergonomic', 'laptop', 'desk', 'wfh'],
    stock: 70
  },

  // ================= 3. AUDIO & WEARABLES (9 items) =================
  {
    sku: 'NX-AUD-001',
    title: 'Sony WH-CH720N Wireless Active Noise Cancelling Headphones',
    brand: 'Sony',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Laptop & Creator Setup', 'Travel Essentials'],
    price: 8990,
    mrp: 14990,
    flashDeal: false,
    isFeatured: true,
    isTrending: true,
    variants: ['Black', 'Navy Blue', 'White'],
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700&q=80'
    ],
    shortDescription: 'Ultralight 192g over-ear ANC headphones with 35-hour battery and multipoint.',
    detailedDescription: 'Powered by Sony’s Integrated Processor V1, the WH-CH720N blocks out commuter and office chatter while keeping long calls crisp via Precise Voice Pickup technology.',
    specifications: {
      ANC: 'Dual Noise Sensor + V1 Processor',
      Battery: 'Up to 35 Hours (ANC On)',
      Weight: '192 grams',
      Connectivity: 'Bluetooth 5.2 Multipoint'
    },
    highlights: ['Ultra-lightweight 192g ergonomic fit', '35 hours battery with 3-min quick charge', 'Simultaneous 2-device multipoint pairing'],
    tags: ['headphones', 'sony', 'anc', 'wireless', 'audio'],
    stock: 36
  },
  {
    sku: 'NX-AUD-002',
    title: 'Noise ColorFit Pro 5 AMOLED Bluetooth Calling Smartwatch',
    brand: 'Noise',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Fitness & Outdoors'],
    price: 3499,
    mrp: 6999,
    flashDeal: true,
    isTrending: true,
    variants: ['Jet Black', 'Champagne Gold', 'Olive Green'],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=700&q=80'
    ],
    shortDescription: '1.85-inch Always-On AMOLED smartwatch with Bluetooth calling and 100+ sports modes.',
    detailedDescription: 'Stay connected from workouts to meetings with Tru Sync single-chip Bluetooth calling, SpO2 & heart-rate monitoring, and customizable 22mm quick-release straps.',
    specifications: {
      Display: '1.85-inch AMOLED (390x450)',
      Battery: 'Up to 7 Days Typical Use',
      WaterRating: 'IP68 Water & Dust Resistant',
      Health: 'HR, SpO2, Sleep & Stress Tracking'
    },
    highlights: ['1.85-inch Always-On AMOLED Display', '100+ sports modes & auto-detection', 'IP68 water resistance'],
    tags: ['smartwatch', 'noise', 'amoled', 'fitness', 'calling'],
    stock: 48
  },
  {
    sku: 'NX-AUD-003',
    title: 'boAt Nirvana Ion ANC Pro True Wireless Earbuds (120H Playback)',
    brand: 'boAt',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Everyday Carry', 'Fitness & Outdoors'],
    price: 2499,
    mrp: 5990,
    flashDeal: true,
    isNewArrival: true,
    variants: ['Charcoal Black', 'Glacier White'],
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=700&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80'
    ],
    shortDescription: '32dB hybrid ANC TWS earbuds with LDAC hi-res audio and quad ENx mics.',
    detailedDescription: 'Built for marathon playlists and subway commutes, these earbuds offer up to 120 hours combined case battery, crystal-clear ENx call noise cancellation, and 60ms low-latency BEAST mode.',
    specifications: {
      ANC: 'Up to 32dB Active Noise Cancellation',
      Playback: 'Up to 120 Hours Total with Case',
      Codec: 'LDAC Hi-Res Wireless Audio',
      WaterRating: 'IPX4 Sweat & Splash Resistant'
    },
    highlights: ['32dB Hybrid ANC + Ambient transparency mode', 'In-ear wear detection auto play/pause', 'ASAP fast charge: 10 mins = 120 mins'],
    tags: ['earbuds', 'tws', 'boat', 'anc', 'wireless'],
    stock: 65
  },
  {
    sku: 'NX-AUD-004',
    title: 'JBL Flip 6 Portable Waterproof Bluetooth Speaker (30W RMS)',
    brand: 'JBL',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Travel Essentials', 'Fitness & Outdoors'],
    price: 9999,
    mrp: 13999,
    flashDeal: false,
    isFeatured: true,
    variants: ['Midnight Black', 'Ocean Blue', 'Squad Camo'],
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=80',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=700&q=80'
    ],
    shortDescription: 'IP67 waterproof & dustproof 2-way speaker system with PartyBoost.',
    detailedDescription: 'Take bold JBL Original Pro Sound to beaches, balconies, or road trips with a dedicated woofer, separate tweeter, dual passive radiators, and 12-hour USB-C battery life.',
    specifications: {
      Output: '30W RMS (20W Woofer + 10W Tweeter)',
      Durability: 'IP67 Waterproof & Dustproof',
      Battery: 'Up to 12 Hours Playback',
      Features: 'PartyBoost Stereo Pairing'
    },
    highlights: ['Dedicated 2-way speaker architecture', 'IP67 pool and trail ready chassis', 'USB-C charging protection alert'],
    tags: ['speaker', 'jbl', 'bluetooth', 'waterproof', 'outdoor'],
    stock: 25
  },
  {
    sku: 'NX-AUD-005',
    title: 'Amazfit GTR 4 GPS Smartwatch (Dual-Band GPS, 14-Day Battery)',
    brand: 'Amazfit',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Fitness & Outdoors', "Men's Everyday Style"],
    price: 15999,
    mrp: 19999,
    flashDeal: false,
    variants: ['Superspeed Black', 'Racetrack Grey'],
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=700&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700&q=80'
    ],
    shortDescription: 'Classic aluminum alloy fitness watch with dual-band GPS route import.',
    detailedDescription: 'Featuring industry-leading circularly polarized dual-band GPS antenna technology, GTR 4 tracks runs accurately even in dense city canyons while lasting up to 14 days per charge.',
    specifications: {
      Display: '1.43-inch AMOLED Anti-Glare',
      Navigation: 'Dual-Band 6-Satellite GPS',
      Battery: 'Up to 14 Days Typical Use',
      Sports: '150+ Sports Modes, 5 ATM Waterproof'
    },
    highlights: ['Precision dual-band GPS with route navigation', 'Offline music storage + Bluetooth calling', '5 ATM swim-proof anodized frame'],
    tags: ['smartwatch', 'gps', 'amazfit', 'running', 'fitness'],
    stock: 19
  },
  {
    sku: 'NX-AUD-006',
    title: 'Sennheiser Accentum Wireless Headphones (50-Hour Battery, Hybrid ANC)',
    brand: 'Sennheiser',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Laptop & Creator Setup'],
    price: 11990,
    mrp: 15990,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Matte Black', 'White Sand'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=700&q=80'
    ],
    shortDescription: 'Audiophile 37mm dynamic drivers with marathon 50-hour battery life.',
    detailedDescription: 'Crafted in Germany-engineered acoustic tradition, Accentum Wireless delivers balanced studio vocals, punchy low-end, and five-band EQ customization via the Smart Control App.',
    specifications: {
      Drivers: '37mm Dynamic Transducers',
      Battery: 'Up to 50 Hours Playback',
      Codec: 'aptX HD, AAC, SBC',
      ANC: 'Hybrid Active Noise Cancellation'
    },
    highlights: ['50-hour battery lasts an entire work week', '5-band built-in EQ & Sound Personalization', 'Soft-touch silicone headband comfort'],
    tags: ['headphones', 'sennheiser', 'audiophile', 'anc', 'wireless'],
    stock: 21
  },
  {
    sku: 'NX-AUD-007',
    title: 'Marshall Acton III Bluetooth Home Speaker (Cream Vintage Edition)',
    brand: 'Marshall',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Home Décor & Living', 'Smart Home Upgrades'],
    price: 29999,
    mrp: 34999,
    flashDeal: false,
    isFeatured: true,
    variants: ['Cream', 'Classic Black', 'Burgundy'],
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=700&q=80',
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=80'
    ],
    shortDescription: 'Iconic rock-inspired room-filling speaker with tactile brass control knobs.',
    detailedDescription: 'Re-engineered with outward-angled tweeters and Dynamic Loudness, Acton III delivers wide stereo presence for living rooms while doubling as a timeless retro centerpiece.',
    specifications: {
      Amplifiers: '30W Woofer + Dual 15W Tweeters',
      Inputs: 'Bluetooth 5.2 + 3.5mm Aux',
      Controls: 'Analog Bass, Treble & Volume Knobs',
      Dimensions: '260 x 170 x 150 mm'
    },
    highlights: ['Wide soundstage angled tweeters', 'Signature textured vinyl & brass toggle switch', 'Built-in room Placement Compensation'],
    tags: ['marshall', 'speaker', 'home', 'decor', 'bluetooth'],
    stock: 12
  },
  {
    sku: 'NX-AUD-008',
    title: 'Apple Watch SE (2nd Gen, 44mm GPS, Midnight Aluminum)',
    brand: 'Apple',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Fitness & Outdoors', "Women's Style"],
    price: 29900,
    mrp: 32900,
    flashDeal: false,
    variants: ['44mm • Midnight', '40mm • Starlight'],
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80'
    ],
    shortDescription: 'Swimproof Retina smartwatch with Crash Detection and Heart Rate Zones.',
    detailedDescription: 'Track daily activity rings, swimming laps up to 50 meters, and sleep stages effortlessly with Apple Watch SE powered by the dual-core S8 SiP chip.',
    specifications: {
      CaseSize: '44mm Aluminum Case',
      Chip: 'S8 SiP Dual-Core Processor',
      WaterResistance: '50 Meters Swimproof',
      Safety: 'Crash & Fall Detection'
    },
    highlights: ['Retina OLED display up to 1000 nits', 'Heart rate zone & workout metrics', 'Seamless Apple Pay & Siri integration'],
    tags: ['apple-watch', 'smartwatch', 'fitness', 'wearable', 'ios'],
    stock: 17
  },
  {
    sku: 'NX-AUD-009',
    title: 'Audio-Technica ATH-M50x Studio Monitor Wired Headphones',
    brand: 'Audio-Technica',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Laptop & Creator Setup'],
    price: 12499,
    mrp: 15999,
    flashDeal: false,
    variants: ['Studio Black', 'Ice Blue Limited'],
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=700&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700&q=80'
    ],
    shortDescription: 'Critically acclaimed 45mm large-aperture studio monitoring headphones.',
    detailedDescription: 'The industry standard for podcast editing, beat-making, and critical mixing, featuring 90-degree swiveling earcups, collapsible portability, and three detachable studio cables.',
    specifications: {
      Drivers: '45mm Rare-Earth Magnet',
      Frequency: '15 – 28,000 Hz',
      Impedance: '38 Ohms',
      Cables: '3 Detachable Cables (Coiled & Straight)'
    },
    highlights: ['Exceptional clarity across extended frequency range', '90° swiveling earcups for single-ear monitoring', 'Professional-grade earpad sound isolation'],
    tags: ['studio', 'headphones', 'creator', 'mixing', 'wired'],
    stock: 23
  },

  // ================= 4. FASHION & FOOTWEAR (9 items) =================
  {
    sku: 'NX-FSH-001',
    title: "Nike Revolution 7 Men's Lightweight Road Running Sneakers",
    brand: 'Nike',
    category: 'Fashion & Footwear',
    collections: ['Streetwear & Sneakers', 'Fitness & Outdoors', "Men's Everyday Style"],
    price: 3195,
    mrp: 3695,
    flashDeal: true,
    isTrending: true,
    variants: ['UK 8 • Crimson/Black', 'UK 9 • Crimson/Black', 'UK 10 • Obsidian'],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80'
    ],
    shortDescription: 'Cushioned everyday road running shoes with breathable engineered mesh.',
    detailedDescription: 'Loaded with softer foam cushioning and extra forefoot room, the Nike Revolution 7 delivers smooth transitions for morning 5Ks, gym intervals, and all-day urban walking.',
    specifications: {
      Upper: 'Breathable Engineered Mesh',
      Midsole: 'Soft Responsive Foam',
      Outsole: 'Generative Rubber Traction Pattern',
      Closure: 'Lace-Up'
    },
    highlights: ['Soft foam cushioned midsole', 'Breathable engineered mesh upper', 'Padded heel touchpoints for easy slip-on'],
    tags: ['sneakers', 'nike', 'running', 'shoes', 'streetwear'],
    stock: 44
  },
  {
    sku: 'NX-FSH-002',
    title: 'Urban Edge Polarized Aviator UV400 Metal Sunglasses',
    brand: 'Urban Edge',
    category: 'Fashion & Footwear',
    collections: ['Streetwear & Sneakers', "Men's Everyday Style", "Women's Style"],
    price: 1499,
    mrp: 3299,
    flashDeal: true,
    variants: ['Matte Black / Smoke', 'Gold / Classic Green'],
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=700&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&q=80'
    ],
    shortDescription: 'Lightweight stainless steel UV400 polarized aviators with hard case.',
    detailedDescription: 'Cut out harsh road glare and eye strain during daytime drives or weekend getaways with optical-grade TAC polarized lenses mounted in a corrosion-resistant steel frame.',
    specifications: {
      Lens: 'TAC Polarized 100% UV400',
      Frame: 'Lightweight Stainless Steel',
      Fit: 'Medium / Universal Nose Pads',
      Included: 'Hard Case & Microfiber Cloth'
    },
    highlights: ['100% UV400 polarized glare protection', 'Lightweight stainless steel frame', 'Spring hinges for comfortable grip'],
    tags: ['sunglasses', 'aviator', 'eyewear', 'polarized', 'travel'],
    stock: 55
  },
  {
    sku: 'NX-FSH-003',
    title: 'Vanguard 30L Water-Resistant Laptop & Everyday Backpack',
    brand: 'Vanguard',
    category: 'Fashion & Footwear',
    collections: ['Everyday Carry', 'Streetwear & Sneakers', 'Travel Essentials'],
    price: 1899,
    mrp: 3999,
    flashDeal: false,
    isFeatured: true,
    variants: ['Charcoal Grey', 'Midnight Navy'],
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=700&q=80'
    ],
    shortDescription: 'Weather-resistant 30L commuter backpack with 16-inch padded laptop sleeve.',
    detailedDescription: 'Crafted from 900D water-repellent ballistic nylon, this multi-compartment pack organizes laptops, chargers, gym gear, and water bottles cleanly for daily commutes.',
    specifications: {
      Capacity: '30 Liters',
      LaptopFit: 'Up to 16-inch Padded Compartment',
      Material: '900D Water-Repellent Polyester',
      Extras: 'Luggage Pass-Through & Bottle Pocket'
    },
    highlights: ['Padded 16-inch laptop compartment', 'Ergonomic breathable mesh shoulder straps', 'Hidden anti-theft back passport pocket'],
    tags: ['backpack', 'bag', 'edc', 'laptop-bag', 'commute'],
    stock: 60
  },
  {
    sku: 'NX-FSH-004',
    title: "KnitCraft Men's Supima Cotton Crew Neck T-Shirt (220 GSM)",
    brand: 'KnitCraft',
    category: 'Fashion & Footwear',
    collections: ["Men's Everyday Style", 'Streetwear & Sneakers'],
    price: 899,
    mrp: 1499,
    flashDeal: false,
    variants: ['M • Charcoal', 'L • Ivory White', 'XL • Sage Olive'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&q=80',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=700&q=80'
    ],
    shortDescription: 'Breathable extra-long staple Supima cotton tee with pre-shrunk enzyme wash.',
    detailedDescription: 'Tailored in a clean regular fit with zero-torque ribbed necklines, this heavyweight 220 GSM Supima tee resists pilling and holds its crisp silhouette wash after wash.',
    specifications: {
      Fabric: '100% Extra-Long Staple Supima Cotton',
      Weight: '220 GSM Bio-Washed Jersey',
      Fit: 'Regular Everyday Fit',
      Care: 'Machine Wash Cold'
    },
    highlights: ['Soft breathable 220 GSM drape', 'Pre-shrunk & color-fast enzyme finish', 'Tagless neck label comfort'],
    tags: ['tshirt', 'menswear', 'cotton', 'basics', 'apparel'],
    stock: 90
  },
  {
    sku: 'NX-FSH-005',
    title: "Aura Atelier Women's Structured Faux-Leather Tote Bag",
    brand: 'Aura Atelier',
    category: 'Fashion & Footwear',
    collections: ["Women's Style", 'Everyday Carry'],
    price: 2499,
    mrp: 4299,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Tan Cognac', 'Classic Espresso', 'Warm Taupe'],
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80'
    ],
    shortDescription: 'Spacious zip-top work tote with padded 14-inch laptop divider and brass feet.',
    detailedDescription: 'Designed for workdays and weekend brunches alike, this structured vegan pebble-grain tote stands upright on protective metal feet and houses a dedicated zippered tech sleeve.',
    specifications: {
      Material: 'Pebble-Grain Vegan Leather',
      Dimensions: '40 x 29 x 13 cm',
      Closure: 'Top YKK Metal Zipper',
      Compartments: '3 Interior Pockets + 14" Sleeve'
    },
    highlights: ['Fits 14-inch laptops, notebooks & daily makeup pouch', 'Reinforced shoulder straps with soft edge paint', 'Protective metal base studs'],
    tags: ['tote', 'handbag', 'womens', 'work-bag', 'fashion'],
    stock: 34
  },
  {
    sku: 'NX-FSH-006',
    title: 'ThreadMill Unisex Heavyweight Fleece Oversized Hoodie (380 GSM)',
    brand: 'ThreadMill',
    category: 'Fashion & Footwear',
    collections: ['Streetwear & Sneakers', "Men's Everyday Style", "Women's Style"],
    price: 1999,
    mrp: 3299,
    flashDeal: true,
    isTrending: true,
    variants: ['S • Onyx Black', 'M • Heather Ash', 'L • Forest Pine'],
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=700&q=80',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&q=80'
    ],
    shortDescription: 'Drop-shoulder 380 GSM brushed cotton fleece hoodie with double-lined hood.',
    detailedDescription: 'Crafted for chilly evenings and airport lounges, this boxy drop-shoulder hoodie blends plush brushed interior fleece with wide ribbed cuffs and a drawstring-free minimalist hood.',
    specifications: {
      Fabric: '80% Combed Cotton, 20% Recycled Poly',
      Weight: '380 GSM Brushed Fleece',
      Fit: 'Relaxed Drop-Shoulder',
      Features: 'Kangaroo Pocket & Double-Lined Hood'
    },
    highlights: ['Rich 380 GSM structure without bulk', 'Minimalist modern streetwear silhouette', 'Fade-resistant reactive dye'],
    tags: ['hoodie', 'streetwear', 'fleece', 'unisex', 'winter'],
    stock: 46
  },
  {
    sku: 'NX-FSH-007',
    title: 'StrideLab Classic White Court Leather-Look Sneakers',
    brand: 'StrideLab',
    category: 'Fashion & Footwear',
    collections: ['Streetwear & Sneakers', "Women's Style", "Men's Everyday Style"],
    price: 2799,
    mrp: 4499,
    flashDeal: false,
    isNewArrival: true,
    variants: ['UK 6 • White/Gum', 'UK 8 • White/Navy', 'UK 9 • Triple White'],
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80'
    ],
    shortDescription: 'Minimalist court trainers with memory foam insoles and stitched cupsole.',
    detailedDescription: 'Pairs effortlessly with chinos, denim, or relaxed linen dresses—featuring a wipe-clean upper, breathable textile collar, and cushioned Ortho-comfort footbed.',
    specifications: {
      Upper: 'Wipe-Clean Microfiber Synthetic',
      Insole: 'Memory Foam Cushioning',
      Outsole: 'Stitched Rubber Cupsole',
      Weight: '340g per Shoe'
    },
    highlights: ['Timeless clean silhouette for work or weekend', 'Memory foam arch comfort', 'Abrasion-resistant stitched rubber sole'],
    tags: ['sneakers', 'white-shoes', 'casual', 'footwear', 'court'],
    stock: 40
  },
  {
    sku: 'NX-FSH-008',
    title: 'ChronoCraft Minimalist Stainless Steel Mesh Analog Watch (40mm)',
    brand: 'ChronoCraft',
    category: 'Fashion & Footwear',
    collections: ["Men's Everyday Style", "Women's Style", 'Everyday Carry'],
    price: 3499,
    mrp: 5999,
    flashDeal: false,
    variants: ['40mm • Silver / Sunburst Blue', '38mm • Rose Gold / Pearl'],
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80'
    ],
    shortDescription: 'Ultra-thin 7mm quartz dress watch with tool-free quick-release Milanese strap.',
    detailedDescription: 'Built with a hardened mineral crystal and Japanese quartz movement, ChronoCraft brings understated elegance to office formals and evening outfits with 3 ATM splash resistance.',
    specifications: {
      CaseDiameter: '40mm / 38mm Stainless Steel',
      Movement: 'Japanese Miyota Quartz',
      Strap: 'Quick-Release Milanese Mesh',
      WaterResistance: '3 ATM Everyday Splash Proof'
    },
    highlights: ['Slim 7mm profile slides cleanly under cuffs', 'Tool-free adjustable magnetic/hook clasp', 'Hardened scratch-resistant mineral glass'],
    tags: ['watch', 'analog', 'minimalist', 'fashion', 'accessories'],
    stock: 29
  },
  {
    sku: 'NX-FSH-009',
    title: 'NomadTailor Relaxed Fit Olive Utility Overshirt Jacket',
    brand: 'NomadTailor',
    category: 'Fashion & Footwear',
    collections: ["Men's Everyday Style", 'Streetwear & Sneakers'],
    price: 2299,
    mrp: 3699,
    flashDeal: false,
    variants: ['M • Olive Twill', 'L • Sand Khaki', 'XL • Charcoal'],
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=80',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&q=80'
    ],
    shortDescription: 'Brushed cotton twill shacket with dual flap chest pockets and matte snaps.',
    detailedDescription: 'Layer effortlessly over tees or knitwear with this breathable midweight twill overshirt featuring reinforced side welt pockets and horn-finish buttons.',
    specifications: {
      Fabric: '100% Brushed Cotton Twill (280 GSM)',
      Fit: 'Relaxed Layering Cut',
      Pockets: '2 Chest Flap + 2 Side Welt',
      Season: 'All-Season Layering'
    },
    highlights: ['Structured 280 GSM brushed cotton twill', 'Works open as a jacket or buttoned as a shirt', '4 practical utility pockets'],
    tags: ['jacket', 'overshirt', 'menswear', 'streetwear', 'twill'],
    stock: 37
  },

  // ================= 5. HOME & KITCHEN (9 items) =================
  {
    sku: 'NX-HOM-001',
    title: 'Pigeon Healthifry Digital Air Fryer 4.2L (1200W, 360° Air Crisp)',
    brand: 'Pigeon',
    category: 'Home & Kitchen',
    collections: ['Kitchen Essentials', 'Smart Home Upgrades'],
    price: 2799,
    mrp: 5995,
    flashDeal: true,
    isTrending: true,
    variants: ['4.2 Litres • Matte Black'],
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700&q=80',
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=700&q=80'
    ],
    shortDescription: 'Touch-screen 4.2L air fryer with 8 Indian & global cooking presets.',
    detailedDescription: 'Prepare crispy samosas, roasted veggies, and grilled paneer using up to 85% less oil thanks to rapid 360-degree hot air circulation and a non-stick detachable basket.',
    specifications: {
      Capacity: '4.2 Litres Non-Stick Basket',
      Power: '1200 Watts',
      Controls: 'Digital LED Touch + 8 Presets',
      Timer: 'Up to 60 Min Auto Shut-Off'
    },
    highlights: ['Uses up to 85% less oil than deep frying', 'Digital LED touch screen with 8 presets', 'Dishwasher-safe non-stick food basket'],
    tags: ['air-fryer', 'kitchen', 'pigeon', 'appliance', 'healthy'],
    stock: 38
  },
  {
    sku: 'NX-HOM-002',
    title: 'Prestige Iris Plus 750W Mixer Grinder with 4 Jars',
    brand: 'Prestige',
    category: 'Home & Kitchen',
    collections: ['Kitchen Essentials'],
    price: 3299,
    mrp: 5495,
    flashDeal: false,
    variants: ['750W • Black & Steel (4 Jars)'],
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=700&q=80',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80'
    ],
    shortDescription: 'Heavy-duty 750W Indian mixer grinder with 3 stainless jars plus juicer jar.',
    detailedDescription: 'Engineered for tough turmeric, dosa batters, chutneys, and fruit smoothies, featuring super-efficient stainless blades and overload motor protection.',
    specifications: {
      Motor: '750W Heavy-Duty Copper Motor',
      Jars: '1.5L Wet, 1L Dry, 300ml Chutney, 1.5L Juicer',
      Safety: 'Overload Protector Switch',
      Speed: '3-Speed Rotary + Pulse'
    },
    highlights: ['750W heavy-duty motor handles dry spices effortlessly', '3 stainless steel jars + 1 transparent juicer jar', 'Sturdy ergonomic handles with leak-proof lids'],
    tags: ['mixer', 'grinder', 'prestige', 'kitchen', 'juicer'],
    stock: 45
  },
  {
    sku: 'NX-HOM-003',
    title: 'BaristaBrew 15-Bar Espresso & Cappuccino Coffee Maker',
    brand: 'BaristaBrew',
    category: 'Home & Kitchen',
    collections: ['Kitchen Essentials', 'Smart Home Upgrades'],
    price: 7499,
    mrp: 11999,
    flashDeal: false,
    isFeatured: true,
    variants: ['Brushed Steel • 1.2L Tank'],
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=700&q=80',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80'
    ],
    shortDescription: 'Café-style 15-bar pressure espresso machine with swivel milk frother wand.',
    detailedDescription: 'Pull velvety crema-rich espresso shots and steam silky microfoam for lattes and cappuccinos at home using a 15-bar pump, thermoblock heating, and warming cup tray.',
    specifications: {
      Pressure: '15-Bar Italian Pump',
      WaterTank: '1.2L Removable Transparent Tank',
      Frother: '360° Swivel Stainless Steam Wand',
      Portafilter: '51mm Dual-Shot Filter Basket'
    },
    highlights: ['15-bar high-pressure extraction for rich crema', 'Built-in milk frother steam wand', 'Top stainless cup-warming plate'],
    tags: ['coffee', 'espresso', 'cappuccino', 'kitchen', 'barista'],
    stock: 21
  },
  {
    sku: 'NX-HOM-004',
    title: 'PureAir H13 True HEPA Smart Room Air Purifier (Up to 450 sq.ft)',
    brand: 'PureAir',
    category: 'Home & Kitchen',
    collections: ['Smart Home Upgrades', 'Home Décor & Living'],
    price: 8999,
    mrp: 13999,
    flashDeal: false,
    isTrending: true,
    variants: ['White • 450 sq.ft Coverage'],
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1558002038-1055907df827?w=700&q=80',
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=700&q=80'
    ],
    shortDescription: '360° True HEPA H13 + Activated Carbon purifier with live AQI laser sensor.',
    detailedDescription: 'Captures 99.97% of PM2.5 dust, pollen, pet dander, and smoke odors silently at 22dB in Sleep Mode while displaying real-time room air quality via a color LED ring.',
    specifications: {
      CADR: '360 m³/hr Clean Air Delivery',
      Filtration: 'Pre-Filter + H13 HEPA + Carbon',
      Noise: '22dB Ultra-Quiet Sleep Mode',
      Control: 'Touch Panel + Wi-Fi App Control'
    },
    highlights: ['Real-time PM2.5 laser sensor & auto fan mode', 'Whisper-quiet 22dB night mode', 'Covers bedrooms and living rooms up to 450 sq.ft'],
    tags: ['air-purifier', 'hepa', 'smart-home', 'aqi', 'bedroom'],
    stock: 26
  },
  {
    sku: 'NX-HOM-005',
    title: 'LinenLoom 400-TC 100% Combed Cotton Queen Bedsheet Set with 2 Pillowcases',
    brand: 'LinenLoom',
    category: 'Home & Kitchen',
    collections: ['Home Décor & Living'],
    price: 1899,
    mrp: 3499,
    flashDeal: true,
    variants: ['Queen • Misty Sage', 'Queen • Ivory Cream', 'King • Slate Blue'],
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=700&q=80'
    ],
    shortDescription: 'Breathable 400 thread-count sateen-weave cotton bedsheet set for Indian summers.',
    detailedDescription: 'Woven from long-staple cotton in a silky-smooth sateen weave, these hotel-grade sheets stay cool all night and feature deep pockets with color-fast, wrinkle-resistant finishing.',
    specifications: {
      Material: '100% Combed Long-Staple Cotton',
      ThreadCount: '400 TC Sateen Weave',
      Dimensions: '90 x 100 inches (Queen) + 2 Pillow Covers',
      Care: 'Machine Washable, Shrink-Resistant'
    },
    highlights: ['Silky breathable 400 TC cotton weave', 'Fade-resistant botanical pastel shades', 'Includes 2 matching envelope-closure pillow covers'],
    tags: ['bedsheet', 'cotton', 'bedroom', 'decor', 'home'],
    stock: 52
  },
  {
    sku: 'NX-HOM-006',
    title: 'CastCraft Pre-Seasoned Cast Iron Skillet Pan (26cm / 10.2-inch)',
    brand: 'CastCraft',
    category: 'Home & Kitchen',
    collections: ['Kitchen Essentials'],
    price: 1499,
    mrp: 2499,
    flashDeal: false,
    variants: ['26cm Skillet + Silicone Sleeve'],
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80',
      'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700&q=80'
    ],
    shortDescription: 'Chemical-free naturally non-stick cast iron frypan compatible with induction & gas.',
    detailedDescription: 'Pre-seasoned with 100% cold-pressed vegetable oil, CastCraft skillets retain heat evenly for crisp dosas, seared steaks, and roasted vegetables without synthetic PTFE coatings.',
    specifications: {
      Material: '100% Virgin Cast Iron (Pre-Seasoned)',
      Diameter: '26 cm Cooking Surface',
      Compatibility: 'Gas, Induction, Oven, Campfire',
      Included: 'Heat-Resistant Silicone Handle Grip'
    },
    highlights: ['Zero chemical non-stick coatings', 'Heats evenly on gas and induction cooktops', 'Dual pour spouts + removable silicone grip'],
    tags: ['cookware', 'skillet', 'cast-iron', 'kitchen', 'pan'],
    stock: 40
  },
  {
    sku: 'NX-HOM-007',
    title: 'NordicNest Minimalist Ceramic Vase & Indoor Planter Trio Set',
    brand: 'NordicNest',
    category: 'Home & Kitchen',
    collections: ['Home Décor & Living'],
    price: 1599,
    mrp: 2799,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Matte Cream & Terracotta', 'Speckled Stone Grey'],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=700&q=80',
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=700&q=80'
    ],
    shortDescription: 'Handcrafted matte stoneware vases and succulent pots for living shelves.',
    detailedDescription: 'Elevate coffee tables, bookshelves, and work-from-home backgrounds with three high-fired matte stoneware vessels featuring felt bottom protectors and glazed waterproof interiors.',
    specifications: {
      Material: 'High-Fired Matte Ceramic',
      Pieces: 'Set of 3 Assorted Heights',
      Base: 'Anti-Scratch Felt Pads',
      Use: 'Fresh Flowers, Pampas, or Succulents'
    },
    highlights: ['Watertight glazed interior for fresh stems', 'Scratch-free felt base protects wood furniture', 'Curated neutral palette'],
    tags: ['decor', 'vase', 'ceramic', 'living-room', 'home'],
    stock: 33
  },
  {
    sku: 'NX-HOM-008',
    title: 'Wipro Smart 16A Wi-Fi Plug with Energy Monitoring (Works with Alexa/Google)',
    brand: 'Wipro',
    category: 'Home & Kitchen',
    collections: ['Smart Home Upgrades'],
    price: 899,
    mrp: 1699,
    flashDeal: true,
    variants: ['16A Heavy Appliance Plug', '10A Standard Plug'],
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=700&q=80',
      'https://images.unsplash.com/photo-1558002038-1055907df827?w=700&q=80'
    ],
    shortDescription: 'Voice & app-controlled 16A smart socket for geysers, ACs, and microwaves.',
    detailedDescription: 'Schedule your morning water heater or track real-time electricity consumption in kWh directly from your phone without needing any external smart hub.',
    specifications: {
      Rating: '16A Heavy Duty (Up to 3680W)',
      Connectivity: '2.4 GHz Wi-Fi Direct',
      VoiceControl: 'Amazon Alexa & Google Assistant',
      Safety: 'Fire-Retardant Polycarbonate + Surge Protection'
    },
    highlights: ['Live wattage & monthly kWh energy tracking', 'Automated sunrise/sunset timers', 'No smart hub required'],
    tags: ['smart-plug', 'wifi', 'automation', 'smart-home', 'wipro'],
    stock: 85
  },
  {
    sku: 'NX-HOM-009',
    title: 'HavenWood Compact 3-Tier Bamboo Bookshelf & Side Organizer',
    brand: 'HavenWood',
    category: 'Home & Kitchen',
    collections: ['Home Décor & Living', 'Study & Desk Essentials'],
    price: 2699,
    mrp: 4499,
    flashDeal: false,
    variants: ['Natural Bamboo', 'Walnut Stain'],
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=700&q=80',
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=700&q=80'
    ],
    shortDescription: 'Eco-friendly solid bamboo 3-tier shelving unit for books, plants, and vinyl.',
    detailedDescription: 'Quick 10-minute DIY assembly creates a sturdy moisture-resistant bamboo rack suited for bedrooms, study corners, or kitchen pantry storage.',
    specifications: {
      Material: '100% Carbonized Moso Bamboo',
      Dimensions: '60 x 28 x 82 cm',
      LoadCapacity: '15 kg per Shelf Tier',
      Assembly: 'Allen Key & Screws Included'
    },
    highlights: ['Moisture-resistant lacquered bamboo finish', 'Rounded child-safe corner edges', 'Tool included for fast setup'],
    tags: ['shelf', 'bamboo', 'furniture', 'organizer', 'decor'],
    stock: 22
  },

  // ================= 6. BEAUTY & PERSONAL CARE (8 items) =================
  {
    sku: 'NX-BTY-001',
    title: 'AquaGlow Hyaluronic Acid & Vitamin C Hydrating Serum (30ml)',
    brand: 'AquaGlow',
    category: 'Beauty & Personal Care',
    collections: ['Beauty & Self-Care'],
    price: 649,
    mrp: 999,
    flashDeal: false,
    isTrending: true,
    variants: ['30ml Dropper Bottle', '50ml Value Pack'],
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700&q=80'
    ],
    shortDescription: 'Lightweight 2% Hyaluronic + Vitamin C serum for daily skin barrier hydration.',
    detailedDescription: 'Formulated without added fragrances or parabens, this fast-absorbing water-gel serum binds moisture deep within the epidermis while brightening dull skin tone.',
    specifications: {
      Actives: '2% Multi-Molecular Hyaluronic + 10% Vit C',
      SkinType: 'All Skin Types (Sensitive Safe)',
      Volume: '30 ml UV-Protected Glass Bottle',
      Formulation: 'Fragrance-Free, Non-Comedogenic'
    },
    highlights: ['Deep 24-hour skin hydration', 'Dermatologically tested & fragrance-free', 'Zero sticky residue under sunscreen'],
    tags: ['serum', 'skincare', 'hyaluronic', 'vitamin-c', 'beauty'],
    stock: 75
  },
  {
    sku: 'NX-BTY-002',
    title: 'Noir Elixir Eau De Parfum Long-Lasting Woody Citrus (100ml)',
    brand: 'Noir',
    category: 'Beauty & Personal Care',
    collections: ['Beauty & Self-Care', "Men's Everyday Style", "Women's Style"],
    price: 2199,
    mrp: 3499,
    flashDeal: false,
    isFeatured: true,
    variants: ['100ml EDP', '50ml Travel EDP'],
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=700&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80'
    ],
    shortDescription: 'Unisex Eau De Parfum blending Calabrian bergamot, cardamom, and Atlas cedarwood.',
    detailedDescription: 'Blended with a 20% fragrance oil concentration for lasting evening projection, Noir Elixir opens crisp with citrus zest before settling into warm amber and woody cedar.',
    specifications: {
      Concentration: 'Eau De Parfum (20% Oil)',
      TopNotes: 'Bergamot, Pink Pepper',
      BaseNotes: 'Atlas Cedarwood, White Amber',
      Volume: '100 ml Fine Mist Atomizer'
    },
    highlights: ['Lasting projection with bergamot & cedarwood notes', 'Crafted heavy-base glass flacon', 'Ideal day-to-evening signature scent'],
    tags: ['perfume', 'edp', 'fragrance', 'unisex', 'gift'],
    stock: 36
  },
  {
    sku: 'NX-BTY-003',
    title: 'AeroStyle Ionic Ceramic Fast-Dry Hair Dryer (2000W)',
    brand: 'AeroStyle',
    category: 'Beauty & Personal Care',
    collections: ['Beauty & Self-Care'],
    price: 1799,
    mrp: 2999,
    flashDeal: false,
    variants: ['Matte Rose Gold', 'Obsidian Black'],
    image: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=700&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&q=80'
    ],
    shortDescription: '2000W salon-grade ionic hair dryer with magnetic concentrator & cool shot.',
    detailedDescription: 'Reduce heat damage and tame flyaways using negative ion conditioning combined with 3 heat levels, 2 airflow speeds, and a locking cool-shot button to set styles.',
    specifications: {
      Power: '2000W High-Torque DC Motor',
      Technology: 'Negative Ion Frizz Control',
      Settings: '3 Heat + 2 Speed + Cool Shot',
      Attachments: 'Concentrator Nozzle + Diffuser'
    },
    highlights: ['Negative ion frizz-control technology', 'Removable rear lint filter for easy cleaning', '2.5m tangle-free swivel cord'],
    tags: ['hair-dryer', 'styling', 'beauty', 'ionic', 'grooming'],
    stock: 42
  },
  {
    sku: 'NX-BTY-004',
    title: 'SunShield Invisible Gel Sunscreen SPF 50+ PA++++ (50g)',
    brand: 'SunShield',
    category: 'Beauty & Personal Care',
    collections: ['Beauty & Self-Care', 'Travel Essentials'],
    price: 549,
    mrp: 799,
    flashDeal: true,
    isNewArrival: true,
    variants: ['50g Tube', '100g Value Tube'],
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700&q=80',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=700&q=80'
    ],
    shortDescription: 'Zero white-cast broad-spectrum SPF 50+ matte gel sunscreen with niacinamide.',
    detailedDescription: 'Tailored for humid Indian weather, this sweat-resistant matte gel protects against UVA/UVB rays and blue light without greasiness or eye sting.',
    specifications: {
      Protection: 'SPF 50+ PA++++ Broad Spectrum',
      Finish: 'Zero White Cast Matte Gel',
      KeyIngredient: 'Niacinamide & Cica Extract',
      NetWeight: '50 grams'
    },
    highlights: ['Zero white cast across all skin tones', 'Water & sweat resistant for outdoor runs', 'Silicone-free breathable texture'],
    tags: ['sunscreen', 'spf50', 'skincare', 'matte', 'beauty'],
    stock: 95
  },
  {
    sku: 'NX-BTY-005',
    title: 'BladeCraft Titanium All-in-One Beard & Body Grooming Trimmer Kit',
    brand: 'BladeCraft',
    category: 'Beauty & Personal Care',
    collections: ['Beauty & Self-Care', "Men's Everyday Style", 'Travel Essentials'],
    price: 2199,
    mrp: 3599,
    flashDeal: true,
    variants: ['Gunmetal Steel (9-in-1 Kit)'],
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=700&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&q=80'
    ],
    shortDescription: 'IPX7 waterproof USB-C trimmer with 40 length settings and self-sharpening blades.',
    detailedDescription: 'Trim, edge, and detail effortlessly with skin-safe titanium blades, 120 minutes of cordless runtime per USB-C charge, and travel lock functionality.',
    specifications: {
      Blades: 'Self-Sharpening Titanium Coated',
      Runtime: '120 Mins Cordless (USB-C)',
      Waterproof: 'IPX7 Fully Washable',
      Precision: '0.5mm – 20mm (40 Length Steps)'
    },
    highlights: ['Universal USB-C fast charging', '9 attachments including nose & precision detailer', 'Digital battery % LED indicator'],
    tags: ['trimmer', 'grooming', 'mens', 'beard', 'waterproof'],
    stock: 38
  },
  {
    sku: 'NX-BTY-006',
    title: 'BotanicaRepair Keratin & Argan Deep Conditioning Hair Mask (250g)',
    brand: 'BotanicaRepair',
    category: 'Beauty & Personal Care',
    collections: ['Beauty & Self-Care', "Women's Style"],
    price: 799,
    mrp: 1199,
    flashDeal: false,
    variants: ['250g Jar'],
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&q=80',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=700&q=80'
    ],
    shortDescription: 'Sulfate-free weekly repair hair mask enriched with Moroccan Argan & plant keratin.',
    detailedDescription: 'Restores bounce and softness to heat-styled or hard-water stressed hair in 5 minutes without weighing down curls or waves.',
    specifications: {
      Ingredients: 'Cold-Pressed Argan Oil, Plant Keratin',
      FreeFrom: 'Sulfates, Silicones, Parabens',
      Weight: '250 grams',
      HairType: 'Dry, Frizzy & Color-Treated'
    },
    highlights: ['Smooths frizz and detangles wet hair', 'Safe for colored and keratin-treated hair', 'Light warm vanilla-amber aroma'],
    tags: ['hair-mask', 'argan', 'beauty', 'haircare', 'self-care'],
    stock: 50
  },
  {
    sku: 'NX-BTY-007',
    title: 'VelvetMatte Nude & Rose Lip & Cheek Tint Trio Gift Box',
    brand: 'VelvetMatte',
    category: 'Beauty & Personal Care',
    collections: ['Beauty & Self-Care', "Women's Style"],
    price: 1199,
    mrp: 1799,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Warm Nude Trio', 'Berry Rose Trio'],
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=80'
    ],
    shortDescription: 'Transfer-resistant jojoba-infused matte lip & cheek tints in 3 flattering shades.',
    detailedDescription: 'Weightless mousse texture glides smoothly onto lips and cheeks, delivering buildable everyday pigment enriched with vitamin E and sweet almond oil.',
    specifications: {
      Shades: '3 Full-Size Shades (4.5ml each)',
      Finish: 'Soft Blur Velvet Matte',
      Formula: 'Vegan & Cruelty-Free',
      EnrichedWith: 'Jojoba Oil & Vitamin E'
    },
    highlights: ['Multi-use lip, cheek, and eyelid tint', 'Non-drying soft-blur comfort', 'Gift-ready magnetic box'],
    tags: ['makeup', 'lipstick', 'tint', 'womens', 'gift'],
    stock: 42
  },
  {
    sku: 'NX-BTY-008',
    title: 'DentiSonic Pro Rechargeable Electric Toothbrush (4 Modes + 3 Heads)',
    brand: 'DentiSonic',
    category: 'Beauty & Personal Care',
    collections: ['Beauty & Self-Care', 'Smart Home Upgrades', 'Travel Essentials'],
    price: 1999,
    mrp: 3299,
    flashDeal: false,
    variants: ['Glacier White', 'Midnight Navy'],
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=700&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700&q=80'
    ],
    shortDescription: '40,000 VPM sonic toothbrush with 2-minute smart timer and travel case.',
    detailedDescription: 'Achieve gentle yet thorough plaque removal with soft DuPont bristles, 30-second quadrant pacing alerts, and 45-day battery life per USB-C charge.',
    specifications: {
      Motor: '40,000 Vibrations Per Minute',
      Modes: 'Clean, Sensitive, Whiten, Gum Care',
      Battery: 'Up to 45 Days per USB-C Charge',
      Included: '3 DuPont Heads + Travel Case'
    },
    highlights: ['Built-in 2-minute dentist-recommended timer', 'IPX7 shower-safe waterproof body', 'Hard-shell travel case included'],
    tags: ['toothbrush', 'sonic', 'oral-care', 'travel', 'personal-care'],
    stock: 48
  },

  // ================= 7. FITNESS & SPORTS (8 items) =================
  {
    sku: 'NX-FIT-001',
    title: 'IronCore Hex Rubber Coated Dumbbell Pair (5kg x 2 = 10kg)',
    brand: 'IronCore',
    category: 'Fitness & Sports',
    collections: ['Fitness & Outdoors'],
    price: 1699,
    mrp: 2899,
    flashDeal: false,
    isFeatured: true,
    variants: ['5kg Pair (10kg)', '7.5kg Pair (15kg)', '10kg Pair (20kg)'],
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80'
    ],
    shortDescription: 'Floor-friendly hexagonal rubber dumbbells with contoured chrome handles.',
    detailedDescription: 'Built for home strength circuits, these solid cast-iron cores are encased in low-odor virgin rubber to prevent floor scuffs and rolling between sets.',
    specifications: {
      Weight: '5kg x 2 (10kg Total Pair)',
      Coating: 'Virgin Anti-Roll Hex Rubber',
      Handle: 'Medium-Knurled Contoured Chrome',
      Use: 'Home Gym & Functional Training'
    },
    highlights: ['Anti-roll hexagonal rubber heads', 'Knurled chrome ergonomic grip', 'Protects tiles and wooden floors'],
    tags: ['dumbbells', 'gym', 'weights', 'fitness', 'strength'],
    stock: 32
  },
  {
    sku: 'NX-FIT-002',
    title: 'ZenFlex 6mm High-Density TPE Anti-Slip Yoga & Workout Mat',
    brand: 'ZenFlex',
    category: 'Fitness & Sports',
    collections: ['Fitness & Outdoors', 'Beauty & Self-Care'],
    price: 899,
    mrp: 1799,
    flashDeal: false,
    isTrending: true,
    variants: ['Teal Blue (6mm)', 'Charcoal Slate (6mm)'],
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=700&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&q=80'
    ],
    shortDescription: 'Eco-friendly dual-texture 6mm TPE yoga & pilates mat with carry strap.',
    detailedDescription: 'Cushion knees and wrists during yoga flows, planks, and core routines with closed-cell moisture-repellent TPE foam that wipes clean in seconds.',
    specifications: {
      Material: 'Eco-Friendly Closed-Cell TPE',
      Dimensions: '183 x 61 x 0.6 cm',
      Grip: 'Dual-Layer Non-Slip Texture',
      Included: 'Adjustable Carry Strap'
    },
    highlights: ['Sweat-resistant closed-cell surface', 'Joint-protective 6mm high-density bounce', 'Lightweight 900g roll with strap'],
    tags: ['yoga-mat', 'yoga', 'pilates', 'fitness', 'workout'],
    stock: 64
  },
  {
    sku: 'NX-FIT-003',
    title: 'HydroPulse Insulated Stainless Steel Gym Bottle (1000ml)',
    brand: 'HydroPulse',
    category: 'Fitness & Sports',
    collections: ['Fitness & Outdoors', 'Everyday Carry', 'Travel Essentials'],
    price: 749,
    mrp: 1299,
    flashDeal: false,
    variants: ['1000ml • Matte Black', '1000ml • Cyan', '750ml • Forest'],
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=80',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&q=80'
    ],
    shortDescription: 'Double-wall vacuum 304 steel flask keeps water ice-cold for 24 hours.',
    detailedDescription: 'Powder-coated for a sweat-free grip in gym bags and car cupholders, HydroPulse includes both a flip-straw sport lid and a wide-mouth carabiner cap.',
    specifications: {
      Material: '18/8 Food-Grade 304 Stainless Steel',
      Capacity: '1000 ml (1 Litre)',
      Insulation: '24h Cold / 12h Hot Vacuum Wall',
      Safety: '100% BPA-Free Leakproof Lids'
    },
    highlights: ['Keeps drinks ice-cold for 24 hours', 'Condensation-free matte powder coat', 'Wide mouth fits ice cubes easily'],
    tags: ['bottle', 'flask', 'gym', 'hydration', 'edc'],
    stock: 80
  },
  {
    sku: 'NX-FIT-004',
    title: 'FlexBand 5-Level Fabric & Latex Resistance Band Set with Door Anchor',
    brand: 'FlexBand',
    category: 'Fitness & Sports',
    collections: ['Fitness & Outdoors', 'Travel Essentials'],
    price: 999,
    mrp: 1899,
    flashDeal: true,
    variants: ['5-Tube Stackable Set (Up to 68kg)'],
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=700&q=80',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&q=80'
    ],
    shortDescription: 'Portable full-body resistance kit with 5 color-coded bands, handles & ankle straps.',
    detailedDescription: 'Build a complete travel-ready cable workout anywhere using clip-on stackable natural latex tubes ranging from 10 lbs to 50 lbs combined up to 150 lbs.',
    specifications: {
      Levels: '5 Stackable Bands (10/20/30/40/50 lbs)',
      Hardware: 'Steel Carabiners + Foam Handles',
      Accessories: 'Door Anchor, 2 Ankle Straps, Bag',
      Weight: '950 grams Total'
    },
    highlights: ['Stacks seamlessly for progressive overload', 'Fits in cabin luggage for hotel workouts', 'Protective nylon-wrapped carabiners'],
    tags: ['resistance-bands', 'home-gym', 'fitness', 'workout', 'travel'],
    stock: 54
  },
  {
    sku: 'NX-FIT-005',
    title: 'AeroJump Digital Weighted Speed Skipping Rope (Steel Cable)',
    brand: 'AeroJump',
    category: 'Fitness & Sports',
    collections: ['Fitness & Outdoors'],
    price: 599,
    mrp: 1199,
    flashDeal: true,
    variants: ['Standard • Matte Black'],
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80'
    ],
    shortDescription: '360° dual-ball bearing jump rope with digital jump counter & calorie tracker.',
    detailedDescription: 'High-speed tangle-free PVC-coated steel cable spins smoothly for HIIT cardio, double-unders, and warmups with backlit LCD jump tracking.',
    specifications: {
      Bearings: '360° Smooth Steel Ball Bearings',
      Cable: '3m Adjustable PVC-Coated Steel Wire',
      Display: 'Backlit LCD Counter (Jumps/Time)',
      Handles: 'Non-Slip Textured Grip'
    },
    highlights: ['Tangle-free high-speed cable', 'Tool-free length adjustment for any height', 'Track jumps indoor or cordless mode'],
    tags: ['jump-rope', 'cardio', 'hiit', 'fitness', 'workout'],
    stock: 72
  },
  {
    sku: 'NX-FIT-006',
    title: 'StrikePro Carbon-Graphite Badminton Racket Pair with Shuttlecocks',
    brand: 'StrikePro',
    category: 'Fitness & Sports',
    collections: ['Fitness & Outdoors', 'Kids & Family'],
    price: 2299,
    mrp: 3699,
    flashDeal: false,
    variants: ['2 Rackets + 3 Nylon Shuttles + Cover'],
    image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=700&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&q=80'
    ],
    shortDescription: 'Lightweight 85g isometric frame badminton rackets pre-strung at 22 lbs.',
    detailedDescription: 'Designed for intermediate club rallies and family backyard matches, offering an enlarged isometric sweet spot, low-torsion shaft, and padded full-zipper carry bag.',
    specifications: {
      Material: 'Graphite Composite Frame',
      Weight: '4U (Approx. 85g Unstrung)',
      StringTension: 'Pre-Strung at 22 lbs',
      SetIncludes: '2 Rackets, 3 Shuttles, Carry Bag'
    },
    highlights: ['Lightweight maneuverable isometric head', 'Shock-absorbent PU grip tape', 'Includes 3 durable nylon shuttlecocks'],
    tags: ['badminton', 'sports', 'outdoor', 'family', 'racket'],
    stock: 30
  },
  {
    sku: 'NX-FIT-007',
    title: 'TrailGuard Matte In-Mold Cycling & Skating Helmet (Size M/L)',
    brand: 'TrailGuard',
    category: 'Fitness & Sports',
    collections: ['Fitness & Outdoors', 'Kids & Family'],
    price: 1599,
    mrp: 2499,
    flashDeal: false,
    isNewArrival: true,
    variants: ['M/L (56–61cm) • Matte Slate', 'S/M (52–56cm) • Cyan'],
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80'
    ],
    shortDescription: '22-vent aerodynamic EPS cycling helmet with rear dial-fit adjuster.',
    detailedDescription: 'Engineered with a fused polycarbonate shell over shock-absorbing high-density EPS foam, keeping morning commuters and trail riders cool with 22 airflow channels.',
    specifications: {
      Construction: 'In-Mold Polycarbonate + High-Density EPS',
      Ventilation: '22 Airflow Channels',
      Weight: '255 grams',
      FitSystem: '360° Micro-Dial Headband Adjuster'
    },
    highlights: ['Removable sun visor & washable inner pads', 'Featherlight 255g ventilated fit', 'Reflective rear safety decal'],
    tags: ['helmet', 'cycling', 'sports', 'outdoor', 'safety'],
    stock: 27
  },
  {
    sku: 'NX-FIT-008',
    title: 'RecoverPro Deep Tissue Percussion Massage Gun (6 Heads, USB-C)',
    brand: 'RecoverPro',
    category: 'Fitness & Sports',
    collections: ['Fitness & Outdoors', 'Beauty & Self-Care'],
    price: 2999,
    mrp: 5499,
    flashDeal: false,
    variants: ['Carbon Black + Hard Travel Case'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80',
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&q=80'
    ],
    shortDescription: 'Brushless quiet 6-speed muscle recovery massager with 6 attachments.',
    detailedDescription: 'Relieve post-workout soreness and desk-bound shoulder stiffness using a high-torque 45dB brushless motor and six specialized silicone-tipped heads.',
    specifications: {
      Speeds: '6 Adjustable Levels (1800–3200 RPM)',
      Noise: 'Under 45dB Quiet Brushless Motor',
      Battery: '2500 mAh Lithium (Up to 4 Hrs)',
      Attachments: '6 Interchangeable Heads + Case'
    },
    highlights: ['Whisper-quiet brushless torque', '10mm deep tissue amplitude', 'Smart 10-minute auto safety shutoff'],
    tags: ['massage-gun', 'recovery', 'gym', 'fitness', 'muscle'],
    stock: 24
  },

  // ================= 8. GAMING & CONSOLES (8 items) =================
  {
    sku: 'NX-GAM-001',
    title: 'DualSense Wireless Gaming Controller (Cosmic Red Edition)',
    brand: 'PlayStation',
    category: 'Gaming & Consoles',
    collections: ['Gaming Zone'],
    price: 5990,
    mrp: 6590,
    flashDeal: false,
    isFeatured: true,
    isTrending: true,
    variants: ['Cosmic Red', 'Midnight Black', 'Galactic White'],
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=700&q=80',
      'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=700&q=80'
    ],
    shortDescription: 'Immersive haptic feedback & adaptive trigger controller for PS5, PC & Mobile.',
    detailedDescription: 'Feel in-game textures and varying tension on bowstrings or brake pedals with dual actuators, built-in microphone array, and seamless Bluetooth or USB-C PC support.',
    specifications: {
      Compatibility: 'PS5, Windows PC, macOS, Android, iOS',
      Features: 'Haptic Feedback & Adaptive Triggers',
      Audio: 'Built-in Mic + 3.5mm Headset Jack',
      Charging: 'USB Type-C Port'
    },
    highlights: ['Dynamic haptic feedback & adaptive triggers', 'Create button for instant gameplay capture', 'Ergonomic two-tone finish'],
    tags: ['controller', 'ps5', 'playstation', 'gaming', 'gamepad'],
    stock: 31
  },
  {
    sku: 'NX-GAM-002',
    title: 'HyperStrike 7.1 Surround Sound RGB Gaming Headset with Mic',
    brand: 'HyperStrike',
    category: 'Gaming & Consoles',
    collections: ['Gaming Zone', 'Audio & Wearables'],
    price: 3299,
    mrp: 5499,
    flashDeal: false,
    variants: ['Black / Cyan RGB'],
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599669454699-248893623440?w=700&q=80',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700&q=80'
    ],
    shortDescription: '50mm neodymium driver gaming headset with detachable noise-cancelling mic.',
    detailedDescription: 'Pinpoint footsteps in competitive shooters with virtual 7.1 positional audio, breathable memory-foam leatherette ear cushions, and in-line volume and mute controls.',
    specifications: {
      Drivers: '50mm Neodymium',
      Surround: 'Virtual 7.1 Spatial Audio (USB)',
      Microphone: 'Detachable Noise-Cancelling Boom',
      Compatibility: 'PC, PS5, Xbox, Switch (3.5mm + USB)'
    },
    highlights: ['50mm neodymium drivers for crisp directional cues', 'Detachable flexible boom mic', 'Plush memory-foam over-ear pads'],
    tags: ['headset', 'gaming', 'rgb', 'mic', 'esports'],
    stock: 35
  },
  {
    sku: 'NX-GAM-003',
    title: 'Vortex Pro 16,000 DPI Ultralight Honeycomb Wireless Gaming Mouse',
    brand: 'Vortex',
    category: 'Gaming & Consoles',
    collections: ['Gaming Zone', 'Laptop & Creator Setup'],
    price: 2499,
    mrp: 4299,
    flashDeal: true,
    variants: ['Obsidian Black', 'Arctic White'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=700&q=80',
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=700&q=80'
    ],
    shortDescription: '63g featherweight wireless esports mouse with 1ms 2.4GHz polling.',
    detailedDescription: 'Built for flick shots and rapid tracking, Vortex Pro pairs a PAW3370 optical sensor with virgin-grade PTFE skates and a flexible paracord USB-C charging cable.',
    specifications: {
      Weight: '63 grams Ultralight Shell',
      Sensor: '16,000 DPI Optical (400 IPS)',
      PollingRate: '1000Hz (1ms) 2.4GHz Wireless',
      Switches: '80M Rated Kailh GM Micro-Switches'
    },
    highlights: ['63g ultralight honeycomb shell', 'Lag-free 2.4GHz wireless + braided USB-C', '100% pure PTFE low-friction mouse feet'],
    tags: ['gaming-mouse', 'wireless', 'esports', 'ultralight', 'pc'],
    stock: 40
  },
  {
    sku: 'NX-GAM-004',
    title: 'Xbox Wireless Controller (Robot White / Carbon Black) + USB-C Cable',
    brand: 'Microsoft',
    category: 'Gaming & Consoles',
    collections: ['Gaming Zone'],
    price: 5390,
    mrp: 5990,
    flashDeal: false,
    variants: ['Carbon Black', 'Robot White', 'Velocity Green'],
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=700&q=80',
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=700&q=80'
    ],
    shortDescription: 'Textured grip Xbox & PC wireless gamepad with hybrid D-pad and Share button.',
    detailedDescription: 'Enjoy native Windows plug-and-play plus Bluetooth pairing with consoles, tablets, and cloud gaming setups, complete with textured triggers and bumpers.',
    specifications: {
      Compatibility: 'Xbox Series X|S, Xbox One, Windows, Android',
      Connectivity: 'Xbox Wireless + Bluetooth + USB-C',
      Controls: 'Hybrid D-Pad + Dedicated Share Button',
      Power: '2x AA Batteries or USB-C Direct'
    },
    highlights: ['Textured micro-dot grip on triggers & back', 'Quick double-tap sync switch between console & PC', '3.5mm stereo headset jack'],
    tags: ['xbox', 'controller', 'gaming', 'pc', 'wireless'],
    stock: 28
  },
  {
    sku: 'NX-GAM-005',
    title: 'ApexView 24-inch Full HD 180Hz IPS Esports Gaming Monitor (1ms MPRT)',
    brand: 'ApexView',
    category: 'Gaming & Consoles',
    collections: ['Gaming Zone', 'Laptop & Creator Setup'],
    price: 11999,
    mrp: 16999,
    flashDeal: true,
    isNewArrival: true,
    variants: ['24-inch 180Hz Fast IPS'],
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=700&q=80',
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700&q=80'
    ],
    shortDescription: 'Tear-free 180Hz Fast IPS gaming display with Adaptive Sync and thin bezels.',
    detailedDescription: 'Built for smooth high-framerate shooters and sim racers, featuring 99% sRGB color, DisplayPort 1.4, dual HDMI 2.0 inputs, and VESA wall-mount compatibility.',
    specifications: {
      Panel: '23.8-inch Fast IPS (1920x1080)',
      RefreshRate: '180Hz with Adaptive Sync',
      ResponseTime: '1ms MPRT',
      Ports: '2x HDMI 2.0 + 1x DisplayPort 1.4'
    },
    highlights: ['Ultra-responsive 180Hz refresh rate', '3-sided borderless esports frame', 'Flicker-free & low blue light eye mode'],
    tags: ['monitor', '180hz', 'gaming', 'ips', 'esports'],
    stock: 16
  },
  {
    sku: 'NX-GAM-006',
    title: 'StealthMat XXL Extended Stitched RGB Desk & Gaming Mouse Pad (900x400mm)',
    brand: 'StealthMat',
    category: 'Gaming & Consoles',
    collections: ['Gaming Zone', 'Laptop & Creator Setup', 'Study & Desk Essentials'],
    price: 899,
    mrp: 1699,
    flashDeal: false,
    variants: ['900 x 400 x 4mm • Matte Black'],
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700&q=80',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=80'
    ],
    shortDescription: 'Spill-resistant micro-weave XXL desk mat for keyboard and mouse.',
    detailedDescription: 'Covers your entire keyboard and mouse swing zone with a smooth micro-textured cloth surface, non-slip natural rubber base, and anti-fray stitched edges.',
    specifications: {
      Dimensions: '900 x 400 x 4 mm',
      Surface: 'Micro-Woven Speed & Control Cloth',
      Base: 'High-Grip Natural Rubber',
      Edges: '360° Anti-Fray Precision Stitching'
    },
    highlights: ['Water-repellent wipe-clean coating', '4mm plush wrist-cushion thickness', 'Fits full-size keyboard + wide mouse sweep'],
    tags: ['mousepad', 'desk-mat', 'gaming', 'desk', 'setup'],
    stock: 65
  },
  {
    sku: 'NX-GAM-007',
    title: 'PocketArc 64GB Retro & Indie Handheld Console (3.5" IPS, USB-C)',
    brand: 'PocketArc',
    category: 'Gaming & Consoles',
    collections: ['Gaming Zone', 'Travel Essentials', 'Kids & Family'],
    price: 4999,
    mrp: 6999,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Translucent Purple', 'Retro Grey'],
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=700&q=80',
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=700&q=80'
    ],
    shortDescription: 'Pocket-friendly Linux-based retro handheld with laminated 3.5-inch IPS screen.',
    detailedDescription: 'Enjoy classic pixel-art platformers and open-source homebrew titles on flights or train rides with dual microSD slots, tactile D-pad, and HDMI TV-out.',
    specifications: {
      Display: '3.5-inch OCA Laminated IPS (640x480)',
      Storage: '64GB Dual microSD Expandable',
      Battery: '3500 mAh (Up to 7 Hours)',
      Ports: 'USB-C OTG, Mini-HDMI, 3.5mm Audio'
    },
    highlights: ['Crisp integer-scaled retro IPS display', 'Mini-HDMI connects to living room TVs', 'Compact pocketable vertical shell'],
    tags: ['handheld', 'console', 'retro', 'gaming', 'travel'],
    stock: 19
  },
  {
    sku: 'NX-GAM-008',
    title: 'StreamCast USB-C Studio Condenser Mic with Boom Arm & Pop Filter',
    brand: 'StreamCast',
    category: 'Gaming & Consoles',
    collections: ['Gaming Zone', 'Laptop & Creator Setup', 'Audio & Wearables'],
    price: 3999,
    mrp: 6499,
    flashDeal: false,
    variants: ['Matte Black Kit'],
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599669454699-248893623440?w=700&q=80',
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=700&q=80'
    ],
    shortDescription: 'Plug-and-play cardioid condenser microphone bundle for streaming, calls & podcasts.',
    detailedDescription: 'Capture warm broadcast vocals with zero driver setup—includes a sturdy steel scissor boom arm, shock mount, tap-to-mute top sensor, and real-time headphone monitoring.',
    specifications: {
      Pattern: 'Cardioid Polar Pattern',
      SampleRate: '24-bit / 96kHz Studio Audio',
      Controls: 'Tap-to-Mute + Gain Dial',
      Included: 'Boom Arm, Shock Mount, Pop Filter'
    },
    highlights: ['Instant tap-to-mute LED indicator', 'Zero-latency 3.5mm headphone monitoring', 'Plug-and-play USB-C for Windows, Mac & PS5'],
    tags: ['microphone', 'streaming', 'podcast', 'creator', 'gaming'],
    stock: 27
  },

  // ================= 9. BOOKS & STATIONERY (8 items) =================
  {
    sku: 'NX-BKS-001',
    title: 'Atomic Habits by James Clear (International Bestseller Paperback)',
    brand: 'Penguin',
    category: 'Books & Stationery',
    collections: ['Study & Desk Essentials', 'Everyday Carry'],
    price: 499,
    mrp: 799,
    flashDeal: false,
    isFeatured: true,
    variants: ['Paperback', 'Hardcover Collector Edition'],
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=80',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700&q=80'
    ],
    shortDescription: 'Practical framework for building good habits and breaking bad ones every day.',
    detailedDescription: 'An acclaimed guide to tiny behavioral changes that compound into remarkable personal and professional results through the four-step habit loop.',
    specifications: {
      Author: 'James Clear',
      Publisher: 'Penguin Random House',
      Pages: '320 Pages',
      Language: 'English'
    },
    highlights: ['Practical 1% daily improvement framework', 'Clear real-world examples & habit scorecards', 'Crisp cream paper print'],
    tags: ['book', 'habits', 'self-help', 'reading', 'study'],
    stock: 110
  },
  {
    sku: 'NX-BKS-002',
    title: 'Lumina Architect LED Desk Lamp with Wireless Phone Charger',
    brand: 'Lumina',
    category: 'Books & Stationery',
    collections: ['Study & Desk Essentials', 'Laptop & Creator Setup', 'Smart Home Upgrades'],
    price: 2199,
    mrp: 3699,
    flashDeal: false,
    isTrending: true,
    variants: ['Matte Silver', 'Space Black'],
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=700&q=80'
    ],
    shortDescription: 'Eye-care flicker-free LED task lamp with 5 color temperatures and 10W Qi pad.',
    detailedDescription: 'Illuminate late-night study sessions without screen glare using an articulated dual-hinge arm, stepless touch dimmer, and integrated wireless charging base.',
    specifications: {
      ColorTemps: '5 Modes (2700K Warm to 6500K Cool)',
      CRI: 'Ra > 95 Natural Color Rendering',
      WirelessCharger: 'Built-in 10W Qi Base',
      Material: 'Anodized Aluminum Arm'
    },
    highlights: ['5 color temperature modes & eye-care dimming', 'Built-in 10W Qi wireless charging pad', '45-minute auto reading timer'],
    tags: ['desk-lamp', 'led', 'study', 'wireless-charger', 'wfh'],
    stock: 35
  },
  {
    sku: 'NX-BKS-003',
    title: 'The Psychology of Money by Morgan Housel (Paperback)',
    brand: 'Jaico Publishing',
    category: 'Books & Stationery',
    collections: ['Study & Desk Essentials'],
    price: 349,
    mrp: 599,
    flashDeal: true,
    variants: ['Paperback Edition'],
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700&q=80',
      'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=700&q=80'
    ],
    shortDescription: '19 short stories exploring the strange ways people think about wealth and greed.',
    detailedDescription: 'Morgan Housel explains why financial success has less to do with spreadsheets and more to do with patience, compounding, and emotional discipline.',
    specifications: {
      Author: 'Morgan Housel',
      Pages: '252 Pages',
      Binding: 'Paperback',
      Language: 'English'
    },
    highlights: ['Bite-sized engaging chapters', 'Timeless principles on personal finance', 'Lightweight travel-friendly paperback'],
    tags: ['book', 'finance', 'investing', 'reading', 'bestseller'],
    stock: 95
  },
  {
    sku: 'NX-BKS-004',
    title: 'Moleskine-Style Hardcover Dot-Grid A5 Journal (120 GSM Ivory Paper)',
    brand: 'InkTheory',
    category: 'Books & Stationery',
    collections: ['Study & Desk Essentials', 'Everyday Carry'],
    price: 599,
    mrp: 899,
    flashDeal: false,
    variants: ['A5 • Midnight Navy', 'A5 • Forest Green', 'A5 • Charcoal'],
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=700&q=80',
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700&q=80'
    ],
    shortDescription: 'Fountain-pen friendly 120 GSM 192-page bullet & project notebook with lay-flat spine.',
    detailedDescription: 'Crafted with thick bleed-resistant acid-free ivory paper, numbered index pages, twin ribbon bookmarks, and a rear expandable pocket for receipts and sticky notes.',
    specifications: {
      Size: 'A5 (14.5 x 21 cm)',
      Paper: '120 GSM Acid-Free Ivory (192 Pages)',
      Ruling: '5mm Subtle Dot-Grid',
      Extras: 'Elastic Band + Pen Loop + Back Pocket'
    },
    highlights: ['Zero bleed-through even with fountain pens', '180° thread-bound lay-flat opening', '2 fabric ribbon bookmarks'],
    tags: ['notebook', 'journal', 'stationery', 'dot-grid', 'study'],
    stock: 70
  },
  {
    sku: 'NX-BKS-005',
    title: 'Pilot Metropolitan Brass Barrel Fountain Pen (Medium Nib + Converter)',
    brand: 'Pilot',
    category: 'Books & Stationery',
    collections: ['Study & Desk Essentials', 'Everyday Carry'],
    price: 1650,
    mrp: 2100,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Matte Black • Medium Nib', 'Classic Silver • Fine Nib'],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700&q=80',
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=700&q=80'
    ],
    shortDescription: 'Balanced brass-body Japanese fountain pen in a gift box with ink cartridge.',
    detailedDescription: 'Known globally as a gold-standard daily writer, the Metropolitan combines a weighty lacquered brass barrel with a smooth stainless steel nib and refillable ink converter.',
    specifications: {
      Body: 'Lacquered Brass Barrel',
      Nib: 'Japanese Stainless Steel (M / F)',
      Filling: 'Squeeze Converter + Cartridge Included',
      Packaging: 'Velvet-Lined Presentation Box'
    },
    highlights: ['Effortless ink flow without scratchiness', 'Includes reusable ink converter', 'Executive gift-box presentation'],
    tags: ['pen', 'fountain-pen', 'pilot', 'stationery', 'writing'],
    stock: 35
  },
  {
    sku: 'NX-BKS-006',
    title: 'Deep Work by Cal Newport (Rules for Focused Success Paperback)',
    brand: 'Hachette',
    category: 'Books & Stationery',
    collections: ['Study & Desk Essentials', 'Laptop & Creator Setup'],
    price: 449,
    mrp: 699,
    flashDeal: false,
    variants: ['Paperback'],
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=700&q=80',
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=80'
    ],
    shortDescription: 'Actionable playbook for distraction-free concentration in a hyper-connected world.',
    detailedDescription: 'Teaches software engineers, students, and knowledge workers how to cultivate deep cognitive focus and produce high-value work in fewer hours.',
    specifications: {
      Author: 'Cal Newport',
      Pages: '304 Pages',
      Binding: 'Paperback',
      Language: 'English'
    },
    highlights: ['Four practical strategies for deep focus', 'Ideal companion for students & engineers', 'High-clarity print edition'],
    tags: ['book', 'productivity', 'focus', 'study', 'career'],
    stock: 60
  },
  {
    sku: 'NX-BKS-007',
    title: 'DeskVault 5-Compartment Bamboo & Matte Metal Desk Organizer Caddy',
    brand: 'DeskVault',
    category: 'Books & Stationery',
    collections: ['Study & Desk Essentials', 'Home Décor & Living'],
    price: 1099,
    mrp: 1799,
    flashDeal: false,
    variants: ['Matte Black + Bamboo'],
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=700&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&q=80'
    ],
    shortDescription: 'Modular desktop stationery & phone stand organizer with slide-out drawer.',
    detailedDescription: 'Keep pens, sticky notes, SD cards, and earbuds neatly sorted while decluttering your study or office desk.',
    specifications: {
      Material: 'Powder-Coated Steel + Natural Bamboo',
      Compartments: '5 Open Slots + 1 Drawer',
      Dimensions: '22 x 14 x 12 cm',
      Base: 'Non-Slip EVA Foam Pads'
    },
    highlights: ['Dedicated phone & tablet front ledge', 'Smooth pull-out drawer for clips & USB drives', 'Zero assembly required'],
    tags: ['organizer', 'desk', 'stationery', 'caddy', 'study'],
    stock: 46
  },
  {
    sku: 'NX-BKS-008',
    title: 'ChromaBlend 24-Shade Dual-Tip Alcohol Art Markers with Carry Case',
    brand: 'ChromaBlend',
    category: 'Books & Stationery',
    collections: ['Study & Desk Essentials', 'Kids & Family'],
    price: 1249,
    mrp: 1999,
    flashDeal: true,
    variants: ['24 Pastel & Vivid Shades'],
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=700&q=80',
      'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=700&q=80'
    ],
    shortDescription: 'Quick-dry blendable fine + chisel dual-tip illustration markers for design students.',
    detailedDescription: 'Color-coded caps, streak-free alcohol ink blending, and a zip-up canvas travel case make this set great for architecture sketches, manga, and bullet journaling.',
    specifications: {
      Tips: '1mm Fine Bullet + 6mm Broad Chisel',
      Ink: 'Fast-Dry Blendable Alcohol Ink',
      Count: '24 Unique Shades + Color Swatch Card',
      Storage: 'Zippered Canvas Carry Case'
    },
    highlights: ['Seamless gradient blending with zero paper pilling', 'Ergonomic anti-roll triangular barrel', 'Includes swatch card & travel bag'],
    tags: ['markers', 'art', 'sketching', 'stationery', 'kids'],
    stock: 52
  },

  // ================= 10. TRAVEL & LIFESTYLE (8 items) =================
  {
    sku: 'NX-TRV-001',
    title: 'SkyGlider 55cm Polycarbonate Hardshell Cabin Trolley Suitcase (TSA Lock)',
    brand: 'SkyGlider',
    category: 'Travel & Lifestyle',
    collections: ['Travel Essentials'],
    price: 4999,
    mrp: 8999,
    flashDeal: false,
    isFeatured: true,
    isTrending: true,
    variants: ['55cm Cabin • Midnight Navy', '55cm Cabin • Graphite', '55cm Cabin • Sage'],
    image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=700&q=80',
      'https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=700&q=80'
    ],
    shortDescription: 'Scratch-resistant 100% Virgin Polycarbonate carry-on with 360° Hinomoto silent wheels.',
    detailedDescription: 'Engineered to fit domestic and international overhead cabin bins, featuring dual compression dividers, anti-theft double-coil zippers, and a flush-mounted TSA combination lock.',
    specifications: {
      Shell: '100% German Makrolon Polycarbonate',
      Size: '55 x 36 x 23 cm (Cabin Compliant)',
      Wheels: '4x 360° Dual Silent Spinner Wheels',
      Lock: 'Built-in TSA 3-Digit Combination Lock'
    },
    highlights: ['Whisper-quiet 360° dual spinner wheels', 'Lightweight 2.8kg impact-flexing shell', 'Telescopic 3-stage aluminum handle'],
    tags: ['luggage', 'suitcase', 'cabin', 'travel', 'trolley'],
    stock: 25
  },
  {
    sku: 'NX-TRV-002',
    title: 'NomadPack 6-Piece Compression Packing Cube Organizer Set',
    brand: 'NomadPack',
    category: 'Travel & Lifestyle',
    collections: ['Travel Essentials'],
    price: 1199,
    mrp: 2199,
    flashDeal: true,
    variants: ['Slate Grey (6 Pieces)', 'Ocean Teal (6 Pieces)'],
    image: 'https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=700&q=80',
      'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=700&q=80'
    ],
    shortDescription: 'Ripstop nylon dual-zipper compression cubes save up to 40% suitcase space.',
    detailedDescription: 'Sort shirts, trousers, cables, and laundry separately inside breathable mesh-top ripstop cubes equipped with dual compression zippers.',
    specifications: {
      Material: 'Water-Resistant Ripstop Nylon',
      Pieces: '3 Garment Cubes + Shoe Bag + Laundry + Toiletry',
      Zippers: 'Heavy-Duty SBS Dual Compression',
      Weight: '380 grams Total Set'
    },
    highlights: ['Compresses folded outfits cleanly without wrinkles', 'Dedicated waterproof toiletry & shoe pouch', 'Machine washable ripstop fabric'],
    tags: ['packing-cubes', 'travel', 'organizer', 'luggage', 'accessories'],
    stock: 60
  },
  {
    sku: 'NX-TRV-003',
    title: 'GlobeVolt Universal Worldwide Travel Adapter (2x USB-C + 2x USB-A, 35W)',
    brand: 'GlobeVolt',
    category: 'Travel & Lifestyle',
    collections: ['Travel Essentials', 'Mobile Essentials', 'Everyday Carry'],
    price: 1699,
    mrp: 2799,
    flashDeal: false,
    variants: ['35W PD Global Adapter • Matte Black'],
    image: 'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=700&q=80',
      'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=700&q=80'
    ],
    shortDescription: 'All-in-one slide-out plug adapter covering 150+ countries (US, UK, EU, AU).',
    detailedDescription: 'Charge up to 5 devices simultaneously in hotels worldwide with auto-resetting dual 10A fuses, safety shutters, and 35W USB-C Power Delivery.',
    specifications: {
      PlugsSupported: 'Type A/B (US), C (EU), G (UK), I (AU)',
      USBPorts: '2x USB-C (35W PD) + 2x USB-A',
      Safety: 'Dual 10A Ceramic Fuses + Child Shutters',
      Weight: '145 grams with Pouch'
    },
    highlights: ['Covers 150+ international destinations', 'Built-in spare fuse inside slider frame', 'Compact single-cube travel pouch'],
    tags: ['adapter', 'travel', 'universal-plug', 'usb-c', 'international'],
    stock: 48
  },
  {
    sku: 'NX-TRV-004',
    title: 'UrbanCarry Anti-Theft Water-Resistant Crossbody Sling Bag (4L)',
    brand: 'UrbanCarry',
    category: 'Travel & Lifestyle',
    collections: ['Everyday Carry', 'Travel Essentials', 'Streetwear & Sneakers'],
    price: 1399,
    mrp: 2499,
    flashDeal: true,
    isNewArrival: true,
    variants: ['Obsidian Black', 'Storm Olive'],
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80'
    ],
    shortDescription: 'Compact 4L everyday sling fits iPad Mini, passport, power bank & sunglasses.',
    detailedDescription: 'Built with waterproof sealed zippers, a magnetic quick-release Fidlock-style buckle, and an internal key tether for hands-free city walks and airport transit.',
    specifications: {
      Capacity: '4 Litres',
      Material: 'Waterproof PU-Coated Nylon',
      Strap: 'Adjustable Magnetic Quick-Release',
      Pockets: 'Main + RFID Hidden Back + Quick Key Tether'
    },
    highlights: ['Fits tablets up to 8.3 inches', 'Hidden rear passport pocket against body', 'Waterproof sealed front zipper'],
    tags: ['sling', 'crossbody', 'edc', 'travel', 'bag'],
    stock: 55
  },
  {
    sku: 'NX-TRV-005',
    title: 'CloudRest Memory Foam Contoured Travel Neck Pillow with Sleep Mask',
    brand: 'CloudRest',
    category: 'Travel & Lifestyle',
    collections: ['Travel Essentials'],
    price: 999,
    mrp: 1799,
    flashDeal: false,
    variants: ['Charcoal Grey', 'Navy Blue'],
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=700&q=80',
      'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=700&q=80'
    ],
    shortDescription: '360° chin-support memory foam flight pillow compressing into a pocket pouch.',
    detailedDescription: 'Prevents head-bobbing on long flights and overnight train rides using ergonomic slow-rebound memory foam wrapped in a removable washable velour cover.',
    specifications: {
      Core: '100% Slow-Rebound Memory Foam',
      Cover: 'Breathable Washable Velour + Magnetic Clasp',
      Accessories: '3D Eye Mask + Earplugs + Roll Bag',
      Weight: '310 grams'
    },
    highlights: ['Raised side lobes prevent neck strain', 'Packs down to half size in carry pouch', 'Includes 3D blackout sleep mask'],
    tags: ['neck-pillow', 'flight', 'travel', 'sleep', 'comfort'],
    stock: 50
  },
  {
    sku: 'NX-TRV-006',
    title: 'VaultSlim Full-Grain Leather RFID Blocking Bifold Wallet',
    brand: 'VaultSlim',
    category: 'Travel & Lifestyle',
    collections: ['Everyday Carry', "Men's Everyday Style", 'Travel Essentials'],
    price: 1199,
    mrp: 1999,
    flashDeal: false,
    variants: ['Espresso Brown', 'Matte Black'],
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&q=80'
    ],
    shortDescription: 'Slim handcrafted leather wallet with 8 card slots and 13.56MHz RFID shield.',
    detailedDescription: 'Eliminates pocket bulk with a quick-pull ribbon slot for your two daily cards, full-length INR currency compartment, and RFID-blocking liner.',
    specifications: {
      Material: 'Vegetable-Tanned Full-Grain Leather',
      Capacity: '8–10 Cards + Full Flat Notes',
      Security: '13.56 MHz RFID Blocking Layer',
      Dimensions: '10.5 x 8.2 x 1.1 cm'
    },
    highlights: ['Ultra-slim profile fits front trouser pockets', 'Quick-access pull tab for daily cards', 'Packaged in recycled gift box'],
    tags: ['wallet', 'leather', 'rfid', 'edc', 'gift'],
    stock: 62
  },
  {
    sku: 'NX-TRV-007',
    title: 'Weekender 45L Canvas & Vegan Leather Duffel Cabin Bag',
    brand: 'SkyGlider',
    category: 'Travel & Lifestyle',
    collections: ['Travel Essentials', 'Fitness & Outdoors'],
    price: 2899,
    mrp: 4999,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Olive Canvas / Tan', 'Charcoal / Black'],
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=700&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80'
    ],
    shortDescription: '45L weekend travel & gym duffel featuring separate ventilated shoe compartment.',
    detailedDescription: 'Ideal for 3-day road trips or gym-to-office days, built from waxed heavy canvas with solid brass hardware, padded shoulder strap, and trolley sleeve.',
    specifications: {
      Capacity: '45 Liters',
      Material: '16oz Waxed Cotton Canvas + Vegan Trim',
      Compartments: 'Main + Zippered Shoe Tunnel + Wet Pocket',
      Carry: 'Dual Handles + Padded Shoulder Strap'
    },
    highlights: ['Separate waterproof side shoe tunnel', 'Rear trolley pass-through strap', 'Cabin-size compliant for weekend flights'],
    tags: ['duffel', 'weekender', 'travel', 'gym-bag', 'canvas'],
    stock: 28
  },
  {
    sku: 'NX-TRV-008',
    title: 'BrewOnGo Stainless Insulated Travel Coffee Tumbler (450ml)',
    brand: 'HydroPulse',
    category: 'Travel & Lifestyle',
    collections: ['Everyday Carry', 'Travel Essentials', 'Kitchen Essentials'],
    price: 999,
    mrp: 1599,
    flashDeal: false,
    variants: ['450ml • Matte Graphite', '450ml • Terracotta'],
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=80',
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=700&q=80'
    ],
    shortDescription: '360° leakproof ceramic-lined coffee tumbler keeps brews hot for 6 hours.',
    detailedDescription: 'Enjoy metallic-taste-free filter coffee or matcha during your commute with a smooth internal ceramic coating and one-handed push-button sipper lid.',
    specifications: {
      Capacity: '450 ml',
      Interior: 'True-Taste Ceramic Lining',
      Retention: '6 Hours Hot / 12 Hours Iced',
      Base: 'Cup-Holder Friendly Tapered Base'
    },
    highlights: ['Ceramic interior prevents metallic coffee aftertaste', 'Locking leakproof lid for tossing in bags', 'Fits standard car & backpack holders'],
    tags: ['tumbler', 'coffee-mug', 'travel', 'edc', 'insulated'],
    stock: 58
  },

  // ================= 11. KIDS & FAMILY (7 items) =================
  {
    sku: 'NX-KID-001',
    title: 'RoboSpark 12-in-1 Solar & Coding STEM Building Kit (Ages 8–14)',
    brand: 'RoboSpark',
    category: 'Kids & Family',
    collections: ['Kids & Family', 'Study & Desk Essentials'],
    price: 1699,
    mrp: 2699,
    flashDeal: false,
    isFeatured: true,
    isTrending: true,
    variants: ['190-Piece Solar Robot Kit'],
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=700&q=80',
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700&q=80'
    ],
    shortDescription: 'Hands-on 190-piece solar-powered robotics kit building 12 moving land & water bots.',
    detailedDescription: 'Spark curiosity in engineering and renewable energy—kids assemble gears, shafts, and solar panels step by step using illustrated blueprints without needing batteries.',
    specifications: {
      AgeGroup: '8 to 14 Years',
      Pieces: '190 Snap-Fit ABS Parts',
      Power: 'Solar Panel (Zero Batteries Needed)',
      Models: '12 Progressive Build Levels'
    },
    highlights: ['Non-toxic BPA-free smooth ABS plastic', 'Teaches gear ratios and solar physics', 'Step-by-step illustrated instruction manual'],
    tags: ['stem', 'robotics', 'kids', 'educational', 'science'],
    stock: 40
  },
  {
    sku: 'NX-KID-002',
    title: 'MagnoTile 64-Piece Translucent Magnetic Building Blocks Set',
    brand: 'MagnoTile',
    category: 'Kids & Family',
    collections: ['Kids & Family'],
    price: 2299,
    mrp: 3499,
    flashDeal: true,
    variants: ['64-Piece Clear Rainbow Set', '100-Piece Mega Castle Set'],
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700&q=80',
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=700&q=80'
    ],
    shortDescription: 'Ultrasonically welded magnetic geometry tiles for creative 3D castle & tower play.',
    detailedDescription: 'Develops spatial geometry and color recognition as children build glowing 3D towers, bridges, and rockets with rounded edges and securely riveted neodymium magnets.',
    specifications: {
      AgeGroup: '3+ Years',
      Pieces: '64 Assorted Geometric Tiles',
      Safety: 'Ultrasonically Sealed Rivets (BPA-Free)',
      Storage: 'Drawstring Storage Bag Included'
    },
    highlights: ['Strong safe enclosed magnets', 'Translucent stained-glass sun-catch colors', 'Screen-free open-ended STEM play'],
    tags: ['magnetic-tiles', 'blocks', 'kids', 'toddlers', 'toys'],
    stock: 35
  },
  {
    sku: 'NX-KID-003',
    title: 'HexaQuest Family Strategy & Resource Trading Board Game (2–4 Players)',
    brand: 'HexaQuest',
    category: 'Kids & Family',
    collections: ['Kids & Family', 'Gaming Zone'],
    price: 1499,
    mrp: 2199,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Standard Edition (Ages 8+)'],
    image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=700&q=80',
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=700&q=80'
    ],
    shortDescription: 'Modular hexagonal tile-building family game with 45-minute weekend play.',
    detailedDescription: 'Every game board is different thanks to modular terrain hexes—trade resources, build settlements, and outsmart family members on game nights.',
    specifications: {
      Players: '2 to 4 Players',
      PlayTime: '45 – 60 Minutes',
      AgeGroup: '8 Years to Adult',
      Components: 'Wooden Pieces + Linen-Finish Cards'
    },
    highlights: ['Replayable modular island board', 'Easy 10-minute rulebook learning', 'Thick linen-textured cards'],
    tags: ['board-game', 'family', 'strategy', 'game-night', 'kids'],
    stock: 30
  },
  {
    sku: 'NX-KID-004',
    title: 'EcoCraft Wooden Montessori Alphabet & Counting Puzzle Board',
    brand: 'EcoCraft',
    category: 'Kids & Family',
    collections: ['Kids & Family'],
    price: 799,
    mrp: 1299,
    flashDeal: false,
    variants: ['2-in-1 Alphabet & Numbers'],
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=700&q=80',
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=700&q=80'
    ],
    shortDescription: 'Smooth beechwood toddler learning board painted with non-toxic water-based dyes.',
    detailedDescription: 'Chunky easy-grasp wooden letters and numbers encourage fine motor skills, letter matching, and early phonetic confidence.',
    specifications: {
      AgeGroup: '2 to 5 Years',
      Material: 'Sustainably Sourced Beechwood',
      Paint: 'EN-71 Certified Non-Toxic Water Paint',
      Dimensions: '30 x 22.5 cm Board'
    },
    highlights: ['Smooth splinter-free sanded edges', 'Chunky pieces sized safely for small hands', 'Non-toxic child-safe pigments'],
    tags: ['wooden-toy', 'montessori', 'toddler', 'puzzle', 'learning'],
    stock: 50
  },
  {
    sku: 'NX-KID-005',
    title: 'JuniorTrek Ergonomic Lightweight Kids School Backpack (18L, Reflective)',
    brand: 'JuniorTrek',
    category: 'Kids & Family',
    collections: ['Kids & Family', 'Everyday Carry'],
    price: 1299,
    mrp: 1999,
    flashDeal: true,
    variants: ['18L • Galaxy Blue', '18L • Coral Berry'],
    image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=700&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80'
    ],
    shortDescription: '550g water-resistant school backpack with chest sternum strap & reflective strips.',
    detailedDescription: 'Designed to protect growing posture with padded S-curve straps, dual water bottle sleeves, and an internal name-tag and lunchbox compartment.',
    specifications: {
      Capacity: '18 Liters (Grades 1–5)',
      Weight: '550 grams Ultralight',
      Safety: '360° Reflective Strips + Chest Strap',
      Material: 'Wipe-Clean Water-Resistant Poly'
    },
    highlights: ['Ergonomic weight-distributing back pad', 'High-visibility reflective trim for bus stops', 'Fits A4 folders and insulated tiffin'],
    tags: ['school-bag', 'kids', 'backpack', 'reflective', 'ergonomic'],
    stock: 45
  },
  {
    sku: 'NX-KID-006',
    title: 'WonderAtlas Illustrated Children’s Encyclopedia & Space Discovery Box',
    brand: 'WonderAtlas',
    category: 'Kids & Family',
    collections: ['Kids & Family', 'Study & Desk Essentials'],
    price: 899,
    mrp: 1499,
    flashDeal: false,
    variants: ['Hardcover + Foldout Solar Poster'],
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=700&q=80',
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=80'
    ],
    shortDescription: 'Full-color hardcover visual encyclopedia with 500+ diagrams and solar system poster.',
    detailedDescription: 'Covers planets, oceans, dinosaurs, inventions, and human anatomy in engaging visual spreads built to inspire young readers aged 6 to 12.',
    specifications: {
      AgeGroup: '6 to 12 Years',
      Binding: 'Hardcover Glossy Art Paper (208 Pages)',
      Bonus: 'A2 Foldout Solar System Wall Chart',
      Language: 'English'
    },
    highlights: ['500+ crisp full-color illustrations', 'Includes bonus wall poster', 'Durable sewn hardcover binding'],
    tags: ['encyclopedia', 'books', 'kids', 'space', 'gift'],
    stock: 58
  },
  {
    sku: 'NX-KID-007',
    title: 'SplashTots Leakproof Stainless Steel Bento Lunchbox & Spoon Set (750ml)',
    brand: 'SplashTots',
    category: 'Kids & Family',
    collections: ['Kids & Family', 'Kitchen Essentials'],
    price: 849,
    mrp: 1399,
    flashDeal: false,
    variants: ['750ml • Sky Cyan', '750ml • Mint Pastel'],
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=700&q=80',
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=80'
    ],
    shortDescription: '3-compartment 304 steel tiffin box with silicone gasket seal & easy kid-latches.',
    detailedDescription: 'Keeps snacks, rotis, and cut fruits neatly separated without spills inside school backpacks, featuring removable steel tray for effortless washing.',
    specifications: {
      Material: 'Food-Grade 304 Steel + BPA-Free PP Outer',
      Capacity: '750 ml (3 Compartments)',
      Seal: 'Silicone Ring Leak-Proof Latch',
      Included: 'Integrated Steel Spoon'
    },
    highlights: ['Easy-open side clips for small fingers', 'Individually sealed compartments prevent mixing', 'Dishwasher-safe inner stainless tray'],
    tags: ['lunchbox', 'tiffin', 'kids', 'steel', 'school'],
    stock: 64
  },

  // ================= EXTRA PRODUCTS TO HIT 88+ UNIQUE ITEMS =================
  {
    sku: 'NX-MOB-010',
    title: 'Kindle Paperwhite 16GB (6.8" Glare-Free Warm Light E-Reader)',
    brand: 'Amazon',
    category: 'Mobiles & Tablets',
    collections: ['Mobile Essentials', 'Study & Desk Essentials', 'Travel Essentials'],
    price: 13999,
    mrp: 15999,
    flashDeal: false,
    isFeatured: true,
    variants: ['16GB • Black (No Ads)'],
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&q=80',
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=700&q=80'
    ],
    shortDescription: '300 ppi glare-free E-Ink reader with adjustable warm light and 10-week battery.',
    detailedDescription: 'Read comfortably in direct poolside sunlight or before sleep with IPX8 waterproofing, USB-C charging, and storage for thousands of books.',
    specifications: {
      Display: '6.8-inch 300 ppi Glare-Free Carta E-Ink',
      Storage: '16 GB',
      Battery: 'Up to 10 Weeks per Charge',
      Waterproof: 'IPX8 Freshwater Immersion'
    },
    highlights: ['Zero glare even in bright afternoon sun', 'Warm-to-cool amber front light', 'USB-C charging + weeks of battery'],
    tags: ['kindle', 'ereader', 'books', 'tablet', 'travel'],
    stock: 20
  },
  {
    sku: 'NX-CMP-010',
    title: 'Logitech Brio 500 Full HD 1080p Webcam with Auto-Framing & Privacy Cover',
    brand: 'Logitech',
    category: 'Computers & Accessories',
    collections: ['Laptop & Creator Setup', 'Study & Desk Essentials'],
    price: 9495,
    mrp: 11995,
    flashDeal: false,
    variants: ['Graphite', 'Off-White'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700&q=80',
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80'
    ],
    shortDescription: '1080p HDR webcam with dual beamforming mics, Show Mode tilt, and USB-C.',
    detailedDescription: 'Look sharp on Zoom, Teams, and Google Meet even in backlit rooms using RightLight 4 HDR correction and an integrated twist privacy shutter.',
    specifications: {
      Resolution: '1080p @ 30fps / 720p @ 60fps',
      Microphones: 'Dual Noise-Reducing Beamforming',
      Mount: 'Magnetic Micro-Suction Monitor Clamp',
      Interface: 'Integrated USB-C Cable'
    },
    highlights: ['Auto-framing RightSight keeps you centered', 'Show Mode tilts down to share desk sketches', 'Twist built-in lens privacy shutter'],
    tags: ['webcam', 'logitech', 'wfh', 'meetings', 'creator'],
    stock: 25
  },
  {
    sku: 'NX-FSH-010',
    title: "BreezeLinen Women's Relaxed Cotton-Linen Button-Down Shirt",
    brand: 'BreezeLinen',
    category: 'Fashion & Footwear',
    collections: ["Women's Style"],
    price: 1699,
    mrp: 2799,
    flashDeal: true,
    isNewArrival: true,
    variants: ['S • Oatmeal', 'M • Sky Stripe', 'L • Soft Coral'],
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&q=80',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&q=80'
    ],
    shortDescription: 'Airy 55% European flax linen & 45% cotton relaxed shirt with mother-of-pearl buttons.',
    detailedDescription: 'Tailored for tropical climates with rolled-cuff button tabs and a breathable curved hem that transitions cleanly from office trousers to weekend denim.',
    specifications: {
      Fabric: '55% Linen, 45% Combed Cotton',
      Fit: 'Relaxed Breezy Tailored Fit',
      Sleeves: 'Convertible Roll-Up Tab Sleeves',
      Care: 'Gentle Cold Machine Wash'
    },
    highlights: ['Cool, breathable linen-cotton weave', 'Soft pre-washed finish with zero stiffness', 'Versatile tuck-in or open-layer styling'],
    tags: ['womens', 'shirt', 'linen', 'summer', 'apparel'],
    stock: 44
  },
  {
    sku: 'NX-HOM-010',
    title: 'AromaMist Ultrasonic Wood-Grain Essential Oil Diffuser & Night Lamp (400ml)',
    brand: 'AromaMist',
    category: 'Home & Kitchen',
    collections: ['Home Décor & Living', 'Smart Home Upgrades', 'Beauty & Self-Care'],
    price: 1399,
    mrp: 2499,
    flashDeal: true,
    variants: ['Light Oak', 'Dark Walnut'],
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=700&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=700&q=80'
    ],
    shortDescription: 'Whisper-quiet 400ml ultrasonic mist diffuser with 7 ambient LED glow colors.',
    detailedDescription: 'Adds gentle humidity and calming lavender or eucalyptus fragrance to bedrooms and reading nooks with automatic waterless shut-off.',
    specifications: {
      Capacity: '400 ml Water Reservoir',
      Runtime: 'Up to 10 Hours Continuous Mist',
      Lighting: '7 Warm & Cool LED Modes',
      Safety: 'Auto Waterless Power Shut-Off'
    },
    highlights: ['Ultra-quiet 25dB ultrasonic misting', 'Doubles as soft warm bedside nightlight', '4 timer settings (1h/3h/6h/ON)'],
    tags: ['diffuser', 'aromatherapy', 'home-decor', 'lamp', 'wellness'],
    stock: 50
  },
  {
    sku: 'NX-AUD-010',
    title: 'SoundCore Boom 2 Outdoor Bluetooth Speaker (80W BassUp, IPX7)',
    brand: 'Anker SoundCore',
    category: 'Audio & Wearables',
    collections: ['Audio & Wearables', 'Travel Essentials', 'Fitness & Outdoors'],
    price: 11499,
    mrp: 14999,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Phantom Black', 'Adventure Green'],
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=80',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=700&q=80'
    ],
    shortDescription: 'Floatable 80W outdoor party speaker with built-in power bank & beat-synced LEDs.',
    detailedDescription: 'Powered by a 50W racetrack subwoofer and dual 15W tweeters, Boom 2 floats in pools and streams for 24 hours on a single charge.',
    specifications: {
      Output: '80W Max Peak Power (BassUp 2.0)',
      Battery: '24 Hours + Built-in Phone Power Bank',
      WaterRating: 'IPX7 Waterproof & Floatable',
      Lighting: 'Customizable Side RGB Beat Lights'
    },
    highlights: ['Subwoofer punch tailored for open outdoor spaces', 'Floats upright in swimming pools', 'Custom Pro EQ via SoundCore App'],
    tags: ['speaker', 'outdoor', 'party', 'waterproof', 'soundcore'],
    stock: 19
  },
  {
    sku: 'NX-FSH-011',
    title: "StrideLab Women's CloudWalk Slip-On Athleisure Sneakers",
    brand: 'StrideLab',
    category: 'Fashion & Footwear',
    collections: ["Women's Style", 'Fitness & Outdoors', 'Travel Essentials'],
    price: 2499,
    mrp: 3999,
    flashDeal: false,
    isTrending: true,
    variants: ['UK 4 • Blush Sand', 'UK 5 • Cloud White', 'UK 6 • Slate Lilac'],
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80'
    ],
    shortDescription: 'Breezy knit slip-on walking shoes ideal for airport terminals and 10K-step days.',
    detailedDescription: 'Constructed with zero-rub seamless stretch knit and dual-density EVA shock absorption so you can breeze through airport security and city walks comfortably.',
    specifications: {
      Upper: 'Breathable 3D Stretch Flyknit',
      Sole: 'Dual-Density EVA Cloud Cushion',
      Weight: '215 grams per Shoe',
      Design: 'Lace-Free Easy Slip-On Collar'
    },
    highlights: ['Ultra-lightweight 215g travel shoe', 'Machine washable removable insole', 'Breathable open-knit toe box'],
    tags: ['womens-shoes', 'walking', 'sneakers', 'travel', 'slip-on'],
    stock: 38
  },
  {
    sku: 'NX-GAM-009',
    title: 'KeyForge Pro 65% Aluminum Gasket Gaming Keyboard (Rapid Trigger)',
    brand: 'KeyForge',
    category: 'Gaming & Consoles',
    collections: ['Gaming Zone', 'Laptop & Creator Setup'],
    price: 8999,
    mrp: 11999,
    flashDeal: false,
    isNewArrival: true,
    variants: ['Anodized Navy • Linear', 'Stealth Black • Hall Effect'],
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=80',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700&q=80'
    ],
    shortDescription: 'CNC aluminum 65% gaming keyboard with adjustable actuation and 8000Hz polling.',
    detailedDescription: 'Gives competitive FPS players instant counter-strafing responsiveness with Hall-Effect magnetic switches, gasket-mounted acoustic dampening, and rotary volume knob.',
    specifications: {
      Layout: '65% Compact + CNC Volume Knob',
      Switches: 'Magnetic Hall-Effect (0.1–4.0mm)',
      PollingRate: 'Up to 8000Hz Wired USB-C',
      Chassis: 'CNC Aluminum Gasket Mount'
    },
    highlights: ['Customizable per-key actuation point', 'Tri-layer Poron acoustic foam', 'South-facing per-key RGB'],
    tags: ['keyboard', 'gaming', 'esports', 'aluminum', 'hall-effect'],
    stock: 15
  },
  {
    sku: 'NX-HOM-011',
    title: 'Kettler Electric Gooseneck Pour-Over Coffee & Tea Kettle (800ml, Temp Control)',
    brand: 'BaristaBrew',
    category: 'Home & Kitchen',
    collections: ['Kitchen Essentials', 'Smart Home Upgrades'],
    price: 3999,
    mrp: 5999,
    flashDeal: false,
    variants: ['Matte Black • 800ml'],
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=700&q=80',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80'
    ],
    shortDescription: 'Precision 1°C variable-temperature 1200W gooseneck kettle for pour-over & green tea.',
    detailedDescription: 'Dial exact brewing temperatures from 40°C to 100°C on a sleek glass base, featuring a 60-minute Keep Warm function and balanced slow-pour spout.',
    specifications: {
      Capacity: '800 ml 304 Stainless Steel',
      Power: '1200W Rapid Boil',
      Temperature: '40°C – 100°C Digital Control',
      Base: '360° Swivel Tempered Glass Base'
    },
    highlights: ['Precision gooseneck flow for V60 & French press', '60-minute Keep Warm mode', 'Boil-dry automatic shut-off'],
    tags: ['kettle', 'coffee', 'tea', 'kitchen', 'pour-over'],
    stock: 29
  },
  {
    sku: 'NX-FIT-009',
    title: 'ProGrip Adjustable Wrist-Wrapped Gym Gloves & Lifting Straps Combo',
    brand: 'IronCore',
    category: 'Fitness & Sports',
    collections: ['Fitness & Outdoors'],
    price: 699,
    mrp: 1299,
    flashDeal: true,
    variants: ['M • Black/Cyan', 'L • Black/Cyan'],
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&q=80',
      'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=700&q=80'
    ],
    shortDescription: 'Silicone honeycomb palm gym gloves with integrated wrist support wraps.',
    detailedDescription: 'Prevents calluses and boosts barbell grip on heavy deadlifts, pullups, and dumbbell presses with breathable open-back stretch mesh.',
    specifications: {
      Palm: 'Anti-Slip Silicone Honeycomb Pad',
      Support: '45cm Adjustable Wrist Wrap',
      Back: 'Ventilated Microfiber Mesh',
      PullTabs: 'Quick-Removal Finger Loops'
    },
    highlights: ['Protects palms from barbell knurling', 'Built-in wrist stabilization wrap', 'Includes bonus cotton deadlift straps'],
    tags: ['gym-gloves', 'weightlifting', 'fitness', 'workout', 'straps'],
    stock: 74
  },
  {
    sku: 'NX-TRV-009',
    title: 'Vanguard Tech Pouch Cord & SSD Travel Organizer Case',
    brand: 'Vanguard',
    category: 'Travel & Lifestyle',
    collections: ['Everyday Carry', 'Travel Essentials', 'Laptop & Creator Setup'],
    price: 1099,
    mrp: 1899,
    flashDeal: false,
    variants: ['Charcoal Ripstop', 'Navy Nylon'],
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80',
      'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=700&q=80'
    ],
    shortDescription: 'Accordion-opening tech pouch keeping GaN chargers, SSDs, and cables tangle-free.',
    detailedDescription: 'Stand-up origami pockets open 180 degrees on airplane tray tables or coffee shop tables so you can grab adapters, SD cards, and USB-C cords in seconds.',
    specifications: {
      Material: 'Water-Resistant 600D Nylon',
      Pockets: '12 Elastic Loops + 3 Zippered Mesh Pockets',
      Dimensions: '23 x 13 x 9 cm',
      Zippers: 'Weatherproof YKK Zippers'
    },
    highlights: ['Stands upright on desks for easy access', 'Dedicated padded pocket for SSD & mouse', 'Fits neatly in laptop backpacks'],
    tags: ['tech-pouch', 'organizer', 'edc', 'travel', 'cables'],
    stock: 65
  },
  {
    sku: 'NX-BKS-009',
    title: 'Sapiens: A Brief History of Humankind by Yuval Noah Harari',
    brand: 'Vintage Classics',
    category: 'Books & Stationery',
    collections: ['Study & Desk Essentials', 'Travel Essentials'],
    price: 499,
    mrp: 699,
    flashDeal: false,
    variants: ['Paperback'],
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=700&q=80',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700&q=80'
    ],
    shortDescription: 'Sweeping narrative exploring how Homo sapiens shaped societies, science, and culture.',
    detailedDescription: 'From the Cognitive Revolution to the modern technological age, Harari weaves anthropology, biology, and history into an unforgettable read.',
    specifications: {
      Author: 'Yuval Noah Harari',
      Pages: '512 Pages',
      Binding: 'Paperback',
      Language: 'English'
    },
    highlights: ['Global modern non-fiction classic', 'Illustrated timelines & maps inside', 'Ideal travel or weekend read'],
    tags: ['book', 'history', 'non-fiction', 'reading', 'sapiens'],
    stock: 68
  },
  {
    sku: 'NX-KID-008',
    title: 'NightSky Galaxy Star Projector Night Light with Remote & Timer',
    brand: 'Lumina',
    category: 'Kids & Family',
    collections: ['Kids & Family', 'Home Décor & Living', 'Smart Home Upgrades'],
    price: 1599,
    mrp: 2799,
    flashDeal: false,
    variants: ['Astronaut White', 'Nebula Black'],
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&q=80',
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=700&q=80'
    ],
    shortDescription: '360° rotating nebula & laser starlight ceiling projector for kids bedrooms.',
    detailedDescription: 'Transform children’s ceilings into serene drifting galaxies with 8 customizable nebula palettes, adjustable brightness, and 45/90-minute sleep timers.',
    specifications: {
      LightSource: 'LED Nebula + Class 1 Green Stars',
      Control: 'Magnetic 360° Head + IR Remote',
      Timers: '45 min / 90 min Auto Off',
      Power: 'USB-C Powered (Cable Included)'
    },
    highlights: ['360° magnetic rotating projection head', 'Soothing bedtime sleep timer', 'Great gift for kids & gaming rooms'],
    tags: ['projector', 'night-light', 'kids', 'bedroom', 'gift'],
    stock: 42
  },
  {
    sku: 'NX-BTY-009',
    title: 'PureSilk Mulberry Satin Pillowcase & Scrunchie Sleep Set',
    brand: 'Aura Atelier',
    category: 'Beauty & Personal Care',
    collections: ['Beauty & Self-Care', "Women's Style", 'Home Décor & Living'],
    price: 899,
    mrp: 1499,
    flashDeal: false,
    variants: ['Champagne Pearl', 'Dusty Rose'],
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80'
    ],
    shortDescription: 'Friction-free satin weave pillowcase reduces morning hair frizz & sleep creases.',
    detailedDescription: 'Cool-touch breathable satin helps preserve hair moisture and skincare serums overnight, paired with two matching gentle satin scrunchies.',
    specifications: {
      Dimensions: 'Standard/Queen (50 x 70 cm)',
      Closure: 'Hidden Smooth Envelope Fold',
      SetIncludes: '1 Pillowcase + 2 Scrunchies',
      Care: 'Cold Delicate Wash'
    },
    highlights: ['Minimizes hair breakage and bedhead', 'Gentle on sensitive skin', 'Gift-ready ribbon box'],
    tags: ['pillowcase', 'satin', 'beauty', 'sleep', 'haircare'],
    stock: 56
  }
];

module.exports = { CATALOG_PRODUCTS };
