"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, HardDrive, Router, Network, Laptop, ChevronDown } from "lucide-react";

type ProductType = "Camera" | "Recorder" | "Router" | "Switch" | "Laptop";

type CameraData = {
  location: string;
  cameraType: string;
  brand: string;
  resolution: string;
  lens: string;
  shape: string;
  audio: string;
};

type RecorderData = {
  recorderType: string;
  brand: string;
  channels: string;
  recordRes: string;
  poe: string;
};

type RouterData = {
  routerType: string;
  brand: string;
  wifi: string;
  coverage: string;
  antennas: string;
  sim: string;
};

type SwitchData = {
  switchType: string;
  brand: string;
  ports: string;
  speed: string;
  layer: string;
  poe: string;
  sfp: string;
};

type LaptopData = {
  brand: string;
  series: string;
  model: string;
  screenSize: string;
  screenRes: string;
  screenType: string;
  processor: string;
  storageType: string;
  storageSize: string;
  ram: string;
  os: string;
};

const cameraLocations = ["داخلية", "خارجية"];
const cameraTypes = ["IP", "تناظرية"];
const brands = ["Hikvision", "Dahua", "Uniview", "TP-Link"];
const resolutions = ["2MP", "4MP", "5MP", "8MP"];
const lenses = ["ثابتة 2.8mm", "ثابتة 3.6mm", "متغيرة 2.8-12mm"];
const shapes = ["رصاصة", "قبة", "عين"];
const audioOptions = ["مع صوت", "بدون صوت"];

const recorderTypes = ["NVR", "DVR"];
const channelOptions = ["4 قناة", "8 قناة", "16 قناة", "32 قناة"];
const recordResOptions = ["2MP", "5MP", "8MP"];
const poeOptionsRec = ["بدون PoE", "4 منافذ PoE", "8 منافذ PoE", "16 منفذ PoE"];

const routerTypes = ["LTE 4G/5G", "راوتر واي فاي", "موجه موازنة تحميل VPN", "موجه الألياف الضوئية GPON", "تجهيزات الشبكة", "حل شبكي"];
const routerBrands = ["TP-Link", "Cudy", "MikroTik", "ZyXEL", "Huawei"];
const wifiOptions = ["WiFi 5", "AX1500", "AX3000", "AX5400", "WiFi 6", "WiFi 7"];
const coverageOptions = ["120m²", "170m²", "250m²"];
const antennaOptions = ["2 هوائيات", "4 هوائيات", "6 هوائيات", "8 هوائيات"];
const simOptions = ["Nano SIM", "Dual Nano SIM", "بدون SIM"];

const switchTypes = ["المحولات غير المُدارة", "التبديل المُدار عبر الويب", "التبديل المدارة الذكية", "مفتاح مُدار بالكامل", "مبدلات", "محولات إيثرنت", "محولات ProSAFE® جيجابت المُدارة", "محولات ProSAFE® Gigabit الذكية المُدارة الاحترافية", "ملحقات التبديل", "تجهيزات الشبكة"];
const switchBrands = ["ZyXEL", "TP-Link", "Cisco", "MikroTik", "Netgear"];
const portOptions = ["5 Ports", "8 Ports", "16 Ports", "24 Ports", "48 Ports"];
const speedOptions = ["100Mbps", "1Gbps", "2.5Gbps", "10Gbps"];
const layerOptions = ["L2", "L3", "L2+"];
const poeOptionsSw = ["بدون PoE", "65W", "130W", "250W", "500W"];
const sfpOptions = ["بدون SFP", "1 × SFP 1Gbps", "2 × SFP 1Gbps", "4 × SFP+ 10Gbps"];

const laptopBrands = ["ASUS", "Lenovo", "HP", "Dell", "Acer", "MSI"];
const laptopSeries = ["VivoBook", "ThinkPad", "IdeaPad", "Pavilion", "Latitude", "Nitro"];
const laptopModels = ["X1504VA-NJ379", "G15-5530", "E14 Gen 5"];
const laptopScreenSizes = ["13.3\"", "14\"", "15.6\"", "16\"", "17.3\""];
const laptopScreenRes = ["HD", "FHD", "2K", "QHD", "4K"];
const laptopScreenTypes = ["IPS", "OLED", "TN", "VA"];
const laptopProcessors = ["Intel Core i5 Gen 12", "Intel Core i7 Gen 13", "Intel Core Ultra 7", "AMD Ryzen 5", "AMD Ryzen 7"];
const laptopStorageTypes = ["SSD", "NVMe SSD", "HDD"];
const laptopStorageSizes = ["256GB", "512GB", "1TB", "2TB"];
const laptopRam = ["8GB", "16GB", "32GB", "64GB"];
const laptopOs = ["Windows 11 Home", "Windows 11 Pro", "FreeDOS", "Ubuntu"];

function SelectField({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white transition-all duration-300 outline-none hover:border-white/20 focus:border-blue-500/50 focus:bg-white/10"
      >
        <option value="" className="bg-gray-900">
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-gray-900">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 w-4 h-4 text-gray-400" />
    </div>
  );
}

function TagChip({ tag }: { tag: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-medium"
    >
      {tag}
    </motion.span>
  );
}

export default function SmartProductNaming() {
  const [productType, setProductType] = useState<ProductType>("Camera");
  const [cameraData, setCameraData] = useState<CameraData>({
    location: "داخلية",
    cameraType: "IP",
    brand: "Hikvision",
    resolution: "2MP",
    lens: "ثابتة 2.8mm",
    shape: "رصاصة",
    audio: "بدون صوت",
  });
  const [recorderData, setRecorderData] = useState<RecorderData>({
    recorderType: "NVR",
    brand: "Hikvision",
    channels: "16 قناة",
    recordRes: "8MP",
    poe: "بدون PoE",
  });
  const [routerData, setRouterData] = useState<RouterData>({
    routerType: "LTE 4G/5G",
    brand: "Cudy",
    wifi: "AX3000",
    coverage: "170m²",
    antennas: "6 هوائيات",
    sim: "Dual Nano SIM",
  });
  const [switchData, setSwitchData] = useState<SwitchData>({
    switchType: "التبديل المُدار عبر الويب",
    brand: "ZyXEL",
    ports: "24 Ports",
    speed: "1Gbps",
    layer: "L2",
    poe: "130W",
    sfp: "2 × SFP 1Gbps",
  });
  const [laptopData, setLaptopData] = useState<LaptopData>({
    brand: "ASUS",
    series: "VivoBook",
    model: "X1504VA-NJ379",
    screenSize: "15.6\"",
    screenRes: "FHD",
    screenType: "IPS",
    processor: "Intel Core i7 Gen 13",
    storageType: "SSD",
    storageSize: "512GB",
    ram: "8GB",
    os: "Windows 11 Pro",
  });

  const arabicName = useMemo(() => {
    if (productType === "Camera") {
      const shapeMap: Record<string, string> = {
        رصاصة: "بتصميم رصاصة",
        قبة: "بتصميم قبة",
        عين: "بتصميم عين",
      };
      const audioText = cameraData.audio === "مع صوت" ? " مع صوت" : "";
      return `كاميرا مراقبة ${cameraData.location} ${cameraData.cameraType} من ${cameraData.brand} بدقة ${cameraData.resolution} وعدسة ${cameraData.lens} ${shapeMap[cameraData.shape] || ""}${audioText}`;
    } else if (productType === "Recorder") {
      return `جهاز تسجيل كاميرات ${recorderData.recorderType} من ${recorderData.brand} بعدد ${recorderData.channels} مداخل فيديو ودقة تسجيل ${recorderData.recordRes} مع ${recorderData.poe}`;
    } else if (productType === "Router") {
      return `راوتر ${routerData.routerType} من ${routerData.brand} ، واي فاي ${routerData.wifi}، حتى ${routerData.coverage} ، ${routerData.antennas} ، ${routerData.sim}`;
    } else if (productType === "Switch") {
      const poeText = switchData.poe !== "بدون PoE" ? ` ، قدرة PoE ${switchData.poe}` : "";
      return `سويتش ${switchData.switchType} من ${switchData.brand} ، ${switchData.ports} وسرعة ${switchData.speed} ${switchData.layer}${poeText} ، ${switchData.sfp}`;
    } else {
      return `لابتوب ${laptopData.brand} ${laptopData.series} ${laptopData.model} | شاشة ${laptopData.screenSize} بوصة ${laptopData.screenRes} ${laptopData.screenType} | معالج ${laptopData.processor} | ${laptopData.storageType} ${laptopData.storageSize} | RAM ${laptopData.ram} | ${laptopData.os}`;
    }
  }, [productType, cameraData, recorderData, routerData, switchData, laptopData]);

  const englishName = useMemo(() => {
    if (productType === "Camera") {
      const shapeMap: Record<string, string> = {
        رصاصة: "Bullet",
        قبة: "Dome",
        عين: "Eyeball",
      };
      const audioText = cameraData.audio === "مع صوت" ? " Audio" : "";
      return `${cameraData.brand} ${cameraData.resolution} ${cameraData.cameraType} ${shapeMap[cameraData.shape] || cameraData.shape} Camera ${cameraData.lens} ${cameraData.location}${audioText}`;
    } else if (productType === "Recorder") {
      return `${recorderData.brand} ${recorderData.recorderType} ${recorderData.channels} ${recorderData.recordRes} ${recorderData.poe}`;
    } else if (productType === "Router") {
      return `${routerData.brand} ${routerData.routerType} WiFi ${routerData.wifi} Coverage ${routerData.coverage} ${routerData.antennas} ${routerData.sim}`;
    } else if (productType === "Switch") {
      const poeText = switchData.poe !== "بدون PoE" ? ` PoE ${switchData.poe}` : "";
      return `${switchData.brand} ${switchData.switchType} ${switchData.ports} ${switchData.speed} ${switchData.layer}${poeText} ${switchData.sfp}`;
    } else {
      return `Laptop ${laptopData.brand} ${laptopData.series} ${laptopData.model} | ${laptopData.screenSize} ${laptopData.screenRes} ${laptopData.screenType} Display | ${laptopData.processor} | ${laptopData.storageType} ${laptopData.storageSize} | RAM ${laptopData.ram} | ${laptopData.os}`;
    }
  }, [productType, cameraData, recorderData, routerData, switchData, laptopData]);

  const tags = useMemo(() => {
    if (productType === "Camera") {
      const typeTag = cameraData.cameraType === "IP" ? "كاميرا IP" : "كاميرا تناظرية";
      return [typeTag, "تجهيزات المراقبة", "أنظمة الأمان"];
    } else if (productType === "Recorder") {
      return ["أنظمة التسجيل", "تجهيزات المراقبة"];
    } else if (productType === "Router") {
      const tags: string[] = [];
      if (routerData.routerType.includes("5G") || routerData.routerType.includes("4G")) tags.push("راوتر 5G");
      if (routerData.wifi.includes("WiFi 6")) tags.push("WiFi 6");
      if (routerData.routerType.includes("GPON")) tags.push("GPON");
      if (routerData.routerType.includes("VPN")) tags.push("VPN Router");
      tags.push("تجهيزات الشبكة");
      return tags;
    } else if (productType === "Switch") {
      const tags: string[] = [];
      if (switchData.poe !== "بدون PoE") tags.push("PoE Switch");
      if (switchData.switchType.includes("مُدار")) tags.push("Managed Switch");
      tags.push("Gigabit Switch");
      if (switchData.layer === "L3") tags.push("Layer 3");
      tags.push("Network Equipment");
      return tags;
    } else {
      const tags: string[] = ["Laptop"];
      tags.push(`${laptopData.brand} Laptop`);
      if (laptopData.processor.includes("i7")) tags.push("Intel Core i7");
      if (laptopData.storageType === "SSD") tags.push("SSD");
      if (laptopData.os.includes("Windows 11")) tags.push("Windows 11");
      tags.push(`${laptopData.screenRes} Display`);
      if (laptopData.series === "ThinkPad" || laptopData.series === "Latitude") tags.push("Business Laptop");
      if (laptopData.series === "Nitro") tags.push("Gaming Laptop");
      return tags;
    }
  }, [productType, cameraData, routerData, switchData, laptopData]);

  const categoryPath = useMemo(() => {
    if (productType === "Camera") {
      const typePath = cameraData.cameraType === "IP" 
        ? "/ كاميرات ومسجلات IP" 
        : "/ كاميرات ومسجلات Analog";
      return `منتجات ارادوس للتكنولوجيا / أنظمة المراقبة والأمان${typePath}`;
    } else if (productType === "Recorder") {
      return "منتجات ارادوس للتكنولوجيا / أنظمة المراقبة والأمان / أجهزة التسجيل";
    } else if (productType === "Router") {
      return "منتجات ارادوس للتكنولوجيا / الشبكات وملحقاتها / التجهيزات الفعالة / راوتر";
    } else if (productType === "Switch") {
      return "منتجات ارادوس للتكنولوجيا / الشبكات وملحقاتها / التجهيزات الفعالة / سويتش";
    } else {
      return "منتجات ارادوس للتكنولوجيا / الكمبيوتر المحمول وملحقاته / الكمبيوتر المحمول";
    }
  }, [productType, cameraData]);

  const sku = useMemo(() => {
    if (productType === "Camera") {
      const shapeCode: Record<string, string> = {
        رصاصة: "BUL",
        قبة: "DOM",
        عين: "EYE",
      };
      const brandCode = cameraData.brand.substring(0, 3).toUpperCase();
      const lensCode = cameraData.lens.replace("ثابتة ", "").replace("متغيرة ", "VAR-").replace("mm", "");
      const locCode = cameraData.location === "خارجية" ? "OUT" : "IN";
      const typeCode = cameraData.cameraType === "IP" ? "IP" : "ANA";
      return `${brandCode}-CAM-${typeCode}-${shapeCode[cameraData.shape]}-${cameraData.resolution}-${lensCode}-${locCode}`;
    } else if (productType === "Recorder") {
      const brandCode = recorderData.brand.substring(0, 3).toUpperCase();
      const channelNum = recorderData.channels.match(/\d+/)?.[0] || "16";
      const poeNum = recorderData.poe.match(/\d+/)?.[0] || "0";
      return `${brandCode}-${recorderData.recorderType}-${channelNum}CH-${recorderData.recordRes}-${poeNum}POE`;
    } else if (productType === "Router") {
      const brandCode = routerData.brand.substring(0, 3).toUpperCase();
      const typeCode = routerData.routerType.includes("5G") || routerData.routerType.includes("4G") ? "5G" : "WIFI";
      const wifiCode = routerData.wifi.replace("WiFi ", "W").replace("AX", "AX");
      const covNum = routerData.coverage.replace("m²", "");
      return `${brandCode}-ROUT-${typeCode}-${wifiCode}-${covNum}M`;
    } else if (productType === "Switch") {
      const brandCode = switchData.brand.substring(0, 3).toUpperCase();
      const portNum = switchData.ports.split(" ")[0];
      const poeCode = switchData.poe !== "بدون PoE" ? `-${switchData.poe.replace("W", "")}P` : "";
      return `${brandCode}-SW-${portNum}P-${switchData.speed}-${switchData.layer}${poeCode}`;
    } else {
      const brandCode = laptopData.brand.substring(0, 3).toUpperCase();
      const screenCode = laptopData.screenSize.replace('"', '');
      const resCode = laptopData.screenRes;
      const procCode = laptopData.processor.includes("i7") ? "I7" : laptopData.processor.includes("i5") ? "I5" : laptopData.processor.includes("Ryzen") ? "RYZ" : "UL7";
      const storageCode = laptopData.storageSize.replace("GB", "").replace("TB", "T");
      const ramCode = laptopData.ram.replace("GB", "");
      return `${brandCode}-LAP-${screenCode} ${resCode}-${procCode}-${storageCode}G-${ramCode}G`;
    }
  }, [productType, cameraData, recorderData, routerData, switchData, laptopData]);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-7xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              نظام تسمية المنتجات الذكي
            </h1>
            <p className="text-gray-400 mt-2">
              نظام تسمية موحد للمنتجات بتقنية الذكاء الاصطناعي
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
            >
              <h2 className="text-lg font-semibold mb-4 text-gray-300">1. مولد التسمية</h2>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { value: "Camera", label: "كاميرا", icon: Camera },
                  { value: "Recorder", label: "جهاز تسجيل", icon: HardDrive },
                  { value: "Router", label: "راوتر", icon: Router },
                  { value: "Switch", label: "سويتش", icon: Network },
                  { value: "Laptop", label: "لابتوب", icon: Laptop },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setProductType(type.value as ProductType)}
                    className={`flex items-center gap-3 rounded-xl border py-3 px-4 transition-all duration-300 ${
                      productType === type.value
                        ? "border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/25"
                        : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
                    }`}
                  >
                    <type.icon className={`w-5 h-5 ${productType === type.value ? "text-blue-400" : "text-gray-400"}`} />
                    <span className="text-sm font-medium">{type.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
            >
              <h2 className="text-lg font-semibold mb-4 text-gray-300">2. خصائص المنتج</h2>
              <AnimatePresence mode="wait">
                {productType === "Camera" && (
                  <motion.div
                    key="camera-props"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-2 gap-3"
                  >
                    <SelectField value={cameraData.location} onChange={(v) => setCameraData({ ...cameraData, location: v })} options={cameraLocations} placeholder="المكان" />
                    <SelectField value={cameraData.cameraType} onChange={(v) => setCameraData({ ...cameraData, cameraType: v })} options={cameraTypes} placeholder="نوع الكاميرا" />
                    <SelectField value={cameraData.brand} onChange={(v) => setCameraData({ ...cameraData, brand: v })} options={brands} placeholder="العلامة التجارية" />
                    <SelectField value={cameraData.resolution} onChange={(v) => setCameraData({ ...cameraData, resolution: v })} options={resolutions} placeholder="دقة الكاميرا" />
                    <SelectField value={cameraData.lens} onChange={(v) => setCameraData({ ...cameraData, lens: v })} options={lenses} placeholder="نوع العدسة" />
                    <SelectField value={cameraData.shape} onChange={(v) => setCameraData({ ...cameraData, shape: v })} options={shapes} placeholder="الشكل" />
                    <SelectField value={cameraData.audio} onChange={(v) => setCameraData({ ...cameraData, audio: v })} options={audioOptions} placeholder="الصوت" />
                  </motion.div>
                )}
                {productType === "Recorder" && (
                  <motion.div
                    key="recorder-props"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-2 gap-3"
                  >
                    <SelectField value={recorderData.recorderType} onChange={(v) => setRecorderData({ ...recorderData, recorderType: v })} options={recorderTypes} placeholder="نوع جهاز التسجيل" />
                    <SelectField value={recorderData.brand} onChange={(v) => setRecorderData({ ...recorderData, brand: v })} options={brands} placeholder="العلامة التجارية" />
                    <SelectField value={recorderData.channels} onChange={(v) => setRecorderData({ ...recorderData, channels: v })} options={channelOptions} placeholder="مدخل الفيديو" />
                    <SelectField value={recorderData.recordRes} onChange={(v) => setRecorderData({ ...recorderData, recordRes: v })} options={recordResOptions} placeholder="دقة التسجيل" />
                    <SelectField value={recorderData.poe} onChange={(v) => setRecorderData({ ...recorderData, poe: v })} options={poeOptionsRec} placeholder="واجهة PoE" />
                  </motion.div>
                )}
                {productType === "Router" && (
                  <motion.div
                    key="router-props"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-2 gap-3"
                  >
                    <SelectField value={routerData.routerType} onChange={(v) => setRouterData({ ...routerData, routerType: v })} options={routerTypes} placeholder="نوع الراوتر" />
                    <SelectField value={routerData.brand} onChange={(v) => setRouterData({ ...routerData, brand: v })} options={routerBrands} placeholder="العلامة التجارية" />
                    <SelectField value={routerData.wifi} onChange={(v) => setRouterData({ ...routerData, wifi: v })} options={wifiOptions} placeholder="واي فاي" />
                    <SelectField value={routerData.coverage} onChange={(v) => setRouterData({ ...routerData, coverage: v })} options={coverageOptions} placeholder="مدى التغطية" />
                    <SelectField value={routerData.antennas} onChange={(v) => setRouterData({ ...routerData, antennas: v })} options={antennaOptions} placeholder="عدد الهوائيات" />
                    <SelectField value={routerData.sim} onChange={(v) => setRouterData({ ...routerData, sim: v })} options={simOptions} placeholder="نوع SIM" />
                  </motion.div>
                )}
{productType === "Switch" && (
                   <motion.div
                     key="switch-props"
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -10 }}
                     className="grid grid-cols-2 gap-3"
                   >
                     <SelectField value={switchData.switchType} onChange={(v) => setSwitchData({ ...switchData, switchType: v })} options={switchTypes} placeholder="نوع السويتش" />
                     <SelectField value={switchData.brand} onChange={(v) => setSwitchData({ ...switchData, brand: v })} options={switchBrands} placeholder="العلامة التجارية" />
                     <SelectField value={switchData.ports} onChange={(v) => setSwitchData({ ...switchData, ports: v })} options={portOptions} placeholder="عدد المنافذ" />
                     <SelectField value={switchData.speed} onChange={(v) => setSwitchData({ ...switchData, speed: v })} options={speedOptions} placeholder="السرعة" />
                     <SelectField value={switchData.layer} onChange={(v) => setSwitchData({ ...switchData, layer: v })} options={layerOptions} placeholder="الطبقة" />
                     <SelectField value={switchData.poe} onChange={(v) => setSwitchData({ ...switchData, poe: v })} options={poeOptionsSw} placeholder="قدرة PoE" />
                     <SelectField value={switchData.sfp} onChange={(v) => setSwitchData({ ...switchData, sfp: v })} options={sfpOptions} placeholder="منافذ SFP" />
                   </motion.div>
                )}
                {productType === "Laptop" && (
                   <motion.div
                     key="laptop-props"
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -10 }}
                     className="grid grid-cols-2 gap-3"
                   >
                     <SelectField value={laptopData.brand} onChange={(v) => setLaptopData({ ...laptopData, brand: v })} options={laptopBrands} placeholder="العلامة التجارية" />
                     <SelectField value={laptopData.series} onChange={(v) => setLaptopData({ ...laptopData, series: v })} options={laptopSeries} placeholder="السلسلة" />
                     <SelectField value={laptopData.model} onChange={(v) => setLaptopData({ ...laptopData, model: v })} options={laptopModels} placeholder="موديل الجهاز" />
                     <SelectField value={laptopData.screenSize} onChange={(v) => setLaptopData({ ...laptopData, screenSize: v })} options={laptopScreenSizes} placeholder="حجم الشاشة" />
                     <SelectField value={laptopData.screenRes} onChange={(v) => setLaptopData({ ...laptopData, screenRes: v })} options={laptopScreenRes} placeholder="دقة الشاشة" />
                     <SelectField value={laptopData.screenType} onChange={(v) => setLaptopData({ ...laptopData, screenType: v })} options={laptopScreenTypes} placeholder="نوع الشاشة" />
                     <SelectField value={laptopData.processor} onChange={(v) => setLaptopData({ ...laptopData, processor: v })} options={laptopProcessors} placeholder="المعالج" />
                     <SelectField value={laptopData.storageType} onChange={(v) => setLaptopData({ ...laptopData, storageType: v })} options={laptopStorageTypes} placeholder="نوع التخزين" />
                     <SelectField value={laptopData.storageSize} onChange={(v) => setLaptopData({ ...laptopData, storageSize: v })} options={laptopStorageSizes} placeholder="سعة التخزين" />
                     <SelectField value={laptopData.ram} onChange={(v) => setLaptopData({ ...laptopData, ram: v })} options={laptopRam} placeholder="الذاكرة RAM" />
                     <SelectField value={laptopData.os} onChange={(v) => setLaptopData({ ...laptopData, os: v })} options={laptopOs} placeholder="نظام التشغيل" />
                   </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
          >
            <h2 className="text-lg font-semibold mb-4 text-gray-300">3. الكلمات المفتاحية</h2>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, i) => (
                <TagChip key={i} tag={tag} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
          >
            <h2 className="text-lg font-semibold mb-4 text-gray-300">4. مسار الفئة</h2>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-gray-300 font-medium">{categoryPath}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
          >
            <h2 className="text-lg font-semibold mb-4 text-gray-300">النتائج المُنشأة</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">الاسم العربي</label>
                <motion.div
                  key={arabicName}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="mt-2 text-lg font-medium text-white"
                  dir="rtl"
                >
                  {arabicName}
                </motion.div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">English Name</label>
                <motion.div
                  key={englishName}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="mt-2 text-lg font-medium text-white"
                >
                  {englishName}
                </motion.div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">SKU Code</label>
                <motion.div
                  key={sku}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="mt-2 inline-block px-4 py-2 rounded-lg bg-blue-500/20 border border-blue-500/30 text-blue-300 font-mono text-sm"
                >
                  {sku}
                </motion.div>
              </div>
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  التحديث الحي نشط
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}