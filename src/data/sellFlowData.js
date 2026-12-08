import canonLogo from "../assets/brands/Canon.webp";
import nikonLogo from "../assets/brands/Nikon.webp";
import panasonicLogo from "../assets/brands/Panasonic.webp";
import sigmaLogo from "../assets/brands/Sigma.webp";
import tamronLogo from "../assets/brands/Tamron.webp";

export const BRAND_LOGOS = {
  Canon: canonLogo,
  Nikon: nikonLogo,
  Panasonic: panasonicLogo,
  Sigma: sigmaLogo,
  Tamron: tamronLogo,
  Sony: "brands/sony.svg",
  Fujifilm: "brands/fujifilm.svg",
  Apple: "brands/apple.svg",
  Samsung: "brands/samsung.svg",
  OnePlus: "brands/oneplus.svg",
  GoPro: "brands/gopro.svg",
  DJI: "brands/dji.svg",
  Insta360: "brands/insta360.svg",
  Dell: "brands/dell.svg",
  Asus: "brands/asus.svg",
};

export const DEVICE_STEPS = [
  {
    id: "dslr",
    label: "DSLR CAMERA",
    title: "DSLR & Mirrorless",
    img: "dslr.png",
    hasLensStep: true,
    brands: ["Canon", "Nikon", "Fujifilm", "Sony"],
  },
  {
    id: "mobile",
    label: "SELL PHONE",
    title: "Smartphones",
    img: "phone.png",
    hasLensStep: false,
    brands: ["Apple", "Samsung", "OnePlus"],
  },
  {
    id: "lens",
    label: "LENS",
    title: "Camera Lenses",
    img: "lens.png",
    hasLensStep: false,
    brands: ["Canon", "Nikon", "Sony", "Sigma", "Tamron", "Fujifilm"],
  },
  {
    id: "action",
    label: "ACTION CAMERA",
    title: "Action Cameras",
    img: "action.png",
    hasLensStep: false,
    brands: ["GoPro", "DJI", "Insta360"],
  },
  {
    id: "laptop",
    label: "LAPTOP",
    title: "Laptops & MacBooks",
    img: "laptop.png",
    hasLensStep: false,
    brands: ["Apple", "Dell", "Asus"],
  },
  {
    id: "video",
    label: "VIDEO CAMERA",
    title: "Video & Cinema",
    img: "Video-Camera.webp",
    hasLensStep: true,
    brands: ["Sony", "Canon", "Panasonic"],
  },
];

export const MODELS_BY_DEVICE_BRAND = {
  dslr: {
    Canon: [
      { model: "EOS 1DS Mark III", basePrice: 48000, img: "dslr.png" },
      { model: "Canon 5D Mark II", basePrice: 28000, img: "dslr.png" },
      { model: "Canon 5D Mark III", basePrice: 48000, img: "dslr.png" },
      { model: "Canon 5D Mark IV", basePrice: 92000, img: "dslr.png" },
      { model: "Canon 6D", basePrice: 26000, img: "dslr.png" },
      { model: "6D Mark II", basePrice: 54000, img: "dslr.png" },
      { model: "Canon 7D Mark II", basePrice: 36000, img: "dslr.png" },
      { model: "Canon 60D", basePrice: 18500, img: "dslr.png" },
      { model: "Canon EOS 80D", basePrice: 36000, img: "dslr.png" },
      { model: "Canon EOS 90D", basePrice: 58000, img: "dslr.png" },
      { model: "Canon EOS 200D II", basePrice: 34000, img: "dslr.png" },
      { model: "Canon EOS 1500D", basePrice: 19500, img: "dslr.png" },
      { model: "Canon EOS R6 Mark II", basePrice: 145000, img: "dslr.png" },
      { model: "Canon EOS R5", basePrice: 178000, img: "dslr.png" },
    ],
    Nikon: [
      { model: "Nikon D3500", basePrice: 21000, img: "dslr.png" },
      { model: "Nikon D5600", basePrice: 32000, img: "dslr.png" },
      { model: "Nikon D7500", basePrice: 44000, img: "dslr.png" },
      { model: "Nikon D750", basePrice: 46000, img: "dslr.png" },
      { model: "Nikon D850", basePrice: 108000, img: "dslr.png" },
      { model: "Nikon Z5", basePrice: 68000, img: "dslr.png" },
      { model: "Nikon Z6 II", basePrice: 92000, img: "dslr.png" },
      { model: "Nikon Z7 II", basePrice: 128000, img: "dslr.png" },
    ],
    Fujifilm: [
      { model: "Fujifilm X-T3", basePrice: 58000, img: "dslr.png" },
      { model: "Fujifilm X-T4", basePrice: 84000, img: "dslr.png" },
      { model: "Fujifilm X-T5", basePrice: 108000, img: "dslr.png" },
      { model: "Fujifilm X-S20", basePrice: 78000, img: "dslr.png" },
      { model: "Fujifilm X-H2S", basePrice: 136000, img: "dslr.png" },
      { model: "Fujifilm X100V", basePrice: 96000, img: "dslr.png" },
    ],
    Sony: [
      { model: "Sony Alpha A6400", basePrice: 48000, img: "dslr.png" },
      { model: "Sony Alpha A6600", basePrice: 68000, img: "dslr.png" },
      { model: "Sony ZV-E10", basePrice: 38000, img: "dslr.png" },
      { model: "Sony Alpha A7 III", basePrice: 82000, img: "dslr.png" },
      { model: "Sony Alpha A7 IV", basePrice: 132000, img: "dslr.png" },
      { model: "Sony Alpha A7R IV", basePrice: 138000, img: "dslr.png" },
      { model: "Sony Alpha A7S III", basePrice: 185000, img: "dslr.png" },
      { model: "Sony Alpha A7C II", basePrice: 122000, img: "dslr.png" },
    ],
  },
  lens: {
    Canon: [
      { model: "10-18MM IS STM", basePrice: 12500, img: "lens.png" },
      { model: "16-35MM f2.8 L IS USM", basePrice: 68000, img: "lens.png" },
      { model: "18-135MM STM USM", basePrice: 16500, img: "lens.png" },
      { model: "18-135MM IS USM", basePrice: 19000, img: "lens.png" },
      { model: "18-200MM USM", basePrice: 14500, img: "lens.png" },
      { model: "24-70MM f2.8 L II IS", basePrice: 74000, img: "lens.png" },
      { model: "24-70MM f2.8 L II (V2)", basePrice: 82000, img: "lens.png" },
      { model: "24-105MM f4 IS USM", basePrice: 38000, img: "lens.png" },
      { model: "Canon EF 50mm f/1.8 STM", basePrice: 6500, img: "lens.png" },
      { model: "Canon RF 70-200mm f/2.8L", basePrice: 148000, img: "lens.png" },
    ],
    Nikon: [
      { model: "Nikkor 50mm f/1.8G", basePrice: 8500, img: "lens.png" },
      { model: "Nikkor 24-70mm f/2.8E VR", basePrice: 72000, img: "lens.png" },
      { model: "Nikkor Z 85mm f/1.8 S", basePrice: 45000, img: "lens.png" },
      { model: "Nikkor Z 24-70mm f/2.8 S", basePrice: 112000, img: "lens.png" },
      { model: "Nikkor 70-200mm f/2.8 FL", basePrice: 92000, img: "lens.png" },
    ],
    Sony: [
      { model: "Sony FE 50mm f/1.8", basePrice: 11000, img: "lens.png" },
      { model: "Sony FE 85mm f/1.8", basePrice: 28000, img: "lens.png" },
      { model: "Sony FE 24-70mm f/2.8 GM", basePrice: 98000, img: "lens.png" },
      { model: "Sony FE 70-200mm f/2.8 GM II", basePrice: 152000, img: "lens.png" },
      { model: "Sony FE 24-105mm f/4 G OSS", basePrice: 54000, img: "lens.png" },
    ],
    Sigma: [
      { model: "Sigma 24-70mm f/2.8 DG DN Art", basePrice: 54000, img: "lens.png" },
      { model: "Sigma 35mm f/1.4 DG HSM Art", basePrice: 36000, img: "lens.png" },
      { model: "Sigma 85mm f/1.4 DG DN Art", basePrice: 58000, img: "lens.png" },
      { model: "Sigma 16mm f/1.4 DC DN", basePrice: 18000, img: "lens.png" },
    ],
    Tamron: [
      { model: "Tamron 28-75mm f/2.8 Di III", basePrice: 42000, img: "lens.png" },
      { model: "Tamron 70-180mm f/2.8 Di III", basePrice: 58000, img: "lens.png" },
      { model: "Tamron 17-28mm f/2.8 Di III", basePrice: 44000, img: "lens.png" },
    ],
    Fujifilm: [
      { model: "Fujinon XF 16-55mm f/2.8", basePrice: 56000, img: "lens.png" },
      { model: "Fujinon XF 56mm f/1.2 R", basePrice: 42000, img: "lens.png" },
      { model: "Fujinon XF 35mm f/1.4 R", basePrice: 28000, img: "lens.png" },
    ],
  },
  mobile: {
    Apple: [
      { model: "iPhone 15 Pro Max", basePrice: 86000, img: "phone.png" },
      { model: "iPhone 15 Pro", basePrice: 74000, img: "phone.png" },
      { model: "iPhone 14 Pro", basePrice: 56000, img: "phone.png" },
      { model: "iPhone 13 (128GB)", basePrice: 31000, img: "phone.png" },
    ],
    Samsung: [
      { model: "Galaxy S24 Ultra", basePrice: 72000, img: "phone.png" },
      { model: "Galaxy S23 Ultra", basePrice: 52000, img: "phone.png" },
      { model: "Galaxy Z Fold 5", basePrice: 68000, img: "phone.png" },
    ],
    OnePlus: [
      { model: "OnePlus 12 (256GB)", basePrice: 36000, img: "phone.png" },
      { model: "OnePlus 11 5G", basePrice: 24000, img: "phone.png" },
      { model: "OnePlus Open", basePrice: 64000, img: "phone.png" },
    ],
  },
  action: {
    GoPro: [
      { model: "GoPro Hero 12 Black", basePrice: 24000, img: "action.png" },
      { model: "GoPro Hero 11 Black", basePrice: 18500, img: "action.png" },
      { model: "GoPro Hero 10 Black", basePrice: 14500, img: "action.png" },
    ],
    DJI: [
      { model: "DJI Osmo Pocket 3", basePrice: 38000, img: "action.png" },
      { model: "DJI Osmo Action 4", basePrice: 21500, img: "action.png" },
    ],
    Insta360: [
      { model: "Insta360 X4", basePrice: 33000, img: "action.png" },
      { model: "Insta360 X3", basePrice: 22500, img: "action.png" },
    ],
  },
  laptop: {
    Apple: [
      { model: 'MacBook Pro 14" M3', basePrice: 108000, img: "laptop.png" },
      { model: "MacBook Air M2 (8/256GB)", basePrice: 54000, img: "laptop.png" },
      { model: "MacBook Air M1", basePrice: 38000, img: "laptop.png" },
    ],
    Dell: [
      { model: "Dell XPS 13 / 15", basePrice: 52000, img: "laptop.png" },
      { model: "Dell Inspiron 16 Plus", basePrice: 34000, img: "laptop.png" },
    ],
    Asus: [
      { model: "Asus ROG Zephyrus G14", basePrice: 64000, img: "laptop.png" },
      { model: "Asus Zenbook 14 OLED", basePrice: 44000, img: "laptop.png" },
    ],
  },
  video: {
    Sony: [
      { model: "Sony FX30 Cinema Line", basePrice: 112000, img: "Video-Camera.webp" },
      { model: "Sony FX3 Full-Frame", basePrice: 225000, img: "Video-Camera.webp" },
      { model: "Sony PXW-Z90V", basePrice: 98000, img: "Video-Camera.webp" },
    ],
    Canon: [
      { model: "Canon XA60 Camcorder", basePrice: 78000, img: "Video-Camera.webp" },
      { model: "Canon EOS C70", basePrice: 245000, img: "Video-Camera.webp" },
    ],
    Panasonic: [
      { model: "Panasonic Lumix GH6", basePrice: 88000, img: "Video-Camera.webp" },
      { model: "Panasonic AG-CX8ED", basePrice: 72000, img: "Video-Camera.webp" },
    ],
  },
};

export const BODY_CONDITIONS = [
  {
    id: "excellent",
    label: "Excellent",
    mult: 1.0,
    points: [
      "1. New Condition / Mint",
      "2. Used below 1 Year",
      "3. Complete Box & Bill",
    ],
  },
  {
    id: "good",
    label: "Good",
    mult: 0.85,
    points: [
      "1. Few minor scratches",
      "2. Used above 1 Year",
      "3. Box and accessories included",
    ],
  },
  {
    id: "average",
    label: "Average",
    mult: 0.68,
    points: [
      "1. Visible cosmetic damage",
      "2. Normal sign of usage",
      "3. Functional, but heavily used",
    ],
  },
];

export const LENS_CONDITIONS = [
  {
    id: "excellent",
    label: "Excellent",
    mult: 1.0,
    points: ["Rarely Used", "Box / Bill Included", "Below 1 Year"],
  },
  {
    id: "good",
    label: "Good",
    mult: 0.82,
    points: ["Less Used", "Box / Bill (Optional)", "Clean Optics"],
  },
  {
    id: "average",
    label: "Average",
    mult: 0.62,
    points: ["Roughly Used", "Minor Scratches", "Fully Functional"],
  },
];

export const DEVICE_ISSUES = [
  {
    id: "autofocus",
    label: "Autofocus",
    desc: "AF motor slow or hunting",
    deduction: 0.14,
    img: "lens.png",
  },
  {
    id: "fungus",
    label: "Fungus",
    desc: "Visible lens or sensor fungus/haze",
    deduction: 0.18,
    img: "lens.png",
  },
  {
    id: "shutter",
    label: "Shutter / Flash",
    desc: "High shutter wear or flash error",
    deduction: 0.12,
    img: "dslr.png",
  },
  {
    id: "screen",
    label: "Display / Body",
    desc: "LCD dead pixels, hinge, or grip wear",
    deduction: 0.1,
    img: "phone.png",
  },
];
