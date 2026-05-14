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

// ============================================================
// BILINGUAL OPTION LISTS
// Each option supports { ar, en } for true bilingual generation
// ============================================================

type BiOpt = { ar: string; en: string };

const cameraLocations: BiOpt[] = [
  { ar: "داخلية", en: "Indoor" },
  { ar: "خارجية", en: "Outdoor" },
];
const cameraTypes: BiOpt[] = [
  { ar: "IP", en: "IP" },
  { ar: "تناظرية", en: "Analog" },
];
const brands: BiOpt[] = [
  { ar: "Hikvision", en: "Hikvision" },
  { ar: "Dahua", en: "Dahua" },
  { ar: "Uniview", en: "Uniview" },
  { ar: "TP-Link", en: "TP-Link" },
];
const resolutions: BiOpt[] = [
  { ar: "2MP", en: "2MP" },
  { ar: "4MP", en: "4MP" },
  { ar: "5MP", en: "5MP" },
  { ar: "8MP", en: "8MP" },
];
const lenses: BiOpt[] = [
  { ar: "ثابتة 2.8mm", en: "Fixed 2.8mm" },
  { ar: "ثابتة 3.6mm", en: "Fixed 3.6mm" },
  { ar: "متغيرة 2.8-12mm", en: "Varifocal 2.8-12mm" },
];
const shapes: BiOpt[] = [
  { ar: "رصاصة", en: "Bullet" },
  { ar: "قبة", en: "Dome" },
  { ar: "عين", en: "Eyeball" },
];
const audioOptions: BiOpt[] = [
  { ar: "مع صوت", en: "Audio" },
  { ar: "بدون صوت", en: "No Audio" },
];

const recorderTypes: BiOpt[] = [
  { ar: "NVR", en: "NVR" },
  { ar: "DVR", en: "DVR" },
];
const channelOptions: BiOpt[] = [
  { ar: "4 قناة", en: "4CH" },
  { ar: "8 قناة", en: "8CH" },
  { ar: "16 قناة", en: "16CH" },
  { ar: "32 قناة", en: "32CH" },
];
const recordResOptions: BiOpt[] = [
  { ar: "2MP", en: "2MP" },
  { ar: "5MP", en: "5MP" },
  { ar: "8MP", en: "8MP" },
];
const poeOptionsRec: BiOpt[] = [
  { ar: "بدون PoE", en: "No PoE" },
  { ar: "4 منافذ PoE", en: "4-Port PoE" },
  { ar: "8 منافذ PoE", en: "8-Port PoE" },
  { ar: "16 منفذ PoE", en: "16-Port PoE" },
];

const routerTypes: BiOpt[] = [
  { ar: "LTE 4G/5G", en: "LTE 4G/5G" },
  { ar: "راوتر واي فاي", en: "WiFi Router" },
  { ar: "موجه موازنة تحميل VPN", en: "VPN Load Balancer" },
  { ar: "موجه الألياف الضوئية GPON", en: "GPON Fiber" },
  { ar: "تجهيزات الشبكة", en: "Network Equipment" },
  { ar: "حل شبكي", en: "Network Solution" },
];
const routerBrands: BiOpt[] = [
  { ar: "TP-Link", en: "TP-Link" },
  { ar: "Cudy", en: "Cudy" },
  { ar: "MikroTik", en: "MikroTik" },
  { ar: "ZyXEL", en: "ZyXEL" },
  { ar: "Huawei", en: "Huawei" },
];
const wifiOptions: BiOpt[] = [
  { ar: "WiFi 5", en: "WiFi 5" },
  { ar: "AX1500", en: "AX1500" },
  { ar: "AX3000", en: "AX3000" },
  { ar: "AX5400", en: "AX5400" },
  { ar: "WiFi 6", en: "WiFi 6" },
  { ar: "WiFi 7", en: "WiFi 7" },
];
const coverageOptions: BiOpt[] = [
  { ar: "120m²", en: "120m²" },
  { ar: "170m²", en: "170m²" },
  { ar: "250m²", en: "250m²" },
];
const antennaOptions: BiOpt[] = [
  { ar: "2 هوائيات", en: "2 Antennas" },
  { ar: "4 هوائيات", en: "4 Antennas" },
  { ar: "6 هوائيات", en: "6 Antennas" },
  { ar: "8 هوائيات", en: "8 Antennas" },
];
const simOptions: BiOpt[] = [
  { ar: "Nano SIM", en: "Nano SIM" },
  { ar: "Dual Nano SIM", en: "Dual Nano SIM" },
  { ar: "بدون SIM", en: "No SIM" },
];

const switchTypes: BiOpt[] = [
  { ar: "المحولات غير المُدارة", en: "Unmanaged" },
  { ar: "التبديل المُدار عبر الويب", en: "Web Managed" },
  { ar: "التبديل المدارة الذكية", en: "Smart Managed" },
  { ar: "مفتاح مُدار بالكامل", en: "Fully Managed" },
  { ar: "مبدلات", en: "Switches" },
  { ar: "محولات إيثرنت", en: "Ethernet Adapters" },
  { ar: "محولات ProSAFE® جيجابت المُدارة", en: "ProSAFE® Gigabit Managed" },
  { ar: "محولات ProSAFE® Gigabit الذكية المُدارة الاحترافية", en: "ProSAFE® Gigabit Smart Managed Pro" },
  { ar: "ملحقات التبديل", en: "Switch Accessories" },
  { ar: "تجهيزات الشبكة", en: "Network Equipment" },
];
const switchBrands: BiOpt[] = [
  { ar: "ZyXEL", en: "ZyXEL" },
  { ar: "TP-Link", en: "TP-Link" },
  { ar: "Cisco", en: "Cisco" },
  { ar: "MikroTik", en: "MikroTik" },
  { ar: "Netgear", en: "Netgear" },
];
const portOptions: BiOpt[] = [
  { ar: "5 Ports", en: "5 Ports" },
  { ar: "8 Ports", en: "8 Ports" },
  { ar: "16 Ports", en: "16 Ports" },
  { ar: "24 Ports", en: "24 Ports" },
  { ar: "48 Ports", en: "48 Ports" },
];
const speedOptions: BiOpt[] = [
  { ar: "100Mbps", en: "100Mbps" },
  { ar: "1Gbps", en: "1Gbps" },
  { ar: "2.5Gbps", en: "2.5Gbps" },
  { ar: "10Gbps", en: "10Gbps" },
];
const layerOptions: BiOpt[] = [
  { ar: "L2", en: "L2" },
  { ar: "L3", en: "L3" },
  { ar: "L2+", en: "L2+" },
];
const poeOptionsSw: BiOpt[] = [
  { ar: "بدون PoE", en: "No PoE" },
  { ar: "65W", en: "65W" },
  { ar: "130W", en: "130W" },
  { ar: "250W", en: "250W" },
  { ar: "500W", en: "500W" },
];
const sfpOptions: BiOpt[] = [
  { ar: "بدون SFP", en: "No SFP" },
  { ar: "1 × SFP 1Gbps", en: "1×SFP 1Gbps" },
  { ar: "2 × SFP 1Gbps", en: "2×SFP 1Gbps" },
  { ar: "4 × SFP+ 10Gbps", en: "4×SFP+ 10Gbps" },
];

const laptopBrands: BiOpt[] = [
  { ar: "ASUS", en: "ASUS" },
  { ar: "Lenovo", en: "Lenovo" },
  { ar: "HP", en: "HP" },
  { ar: "Dell", en: "Dell" },
  { ar: "Acer", en: "Acer" },
  { ar: "MSI", en: "MSI" },
];
const laptopSeries: BiOpt[] = [
  { ar: "VivoBook", en: "VivoBook" },
  { ar: "ThinkPad", en: "ThinkPad" },
  { ar: "IdeaPad", en: "IdeaPad" },
  { ar: "Pavilion", en: "Pavilion" },
  { ar: "Latitude", en: "Latitude" },
  { ar: "Nitro", en: "Nitro" },
];
const laptopModels: BiOpt[] = [
  { ar: "X1504VA-NJ379", en: "X1504VA-NJ379" },
  { ar: "G15-5530", en: "G15-5530" },
  { ar: "E14 Gen 5", en: "E14 Gen 5" },
];
const laptopScreenSizes: BiOpt[] = [
  { ar: "13.3\"", en: "13.3\"" },
  { ar: "14\"", en: "14\"" },
  { ar: "15.6\"", en: "15.6\"" },
  { ar: "16\"", en: "16\"" },
  { ar: "17.3\"", en: "17.3\"" },
];
const laptopScreenRes: BiOpt[] = [
  { ar: "HD", en: "HD" },
  { ar: "FHD", en: "FHD" },
  { ar: "2K", en: "2K" },
  { ar: "QHD", en: "QHD" },
  { ar: "4K", en: "4K" },
];
const laptopScreenTypes: BiOpt[] = [
  { ar: "IPS", en: "IPS" },
  { ar: "OLED", en: "OLED" },
  { ar: "TN", en: "TN" },
  { ar: "VA", en: "VA" },
];
const laptopProcessors: BiOpt[] = [
  { ar: "Intel Core i5 Gen 12", en: "Intel Core i5 Gen 12" },
  { ar: "Intel Core i7 Gen 13", en: "Intel Core i7 Gen 13" },
  { ar: "Intel Core Ultra 7", en: "Intel Core Ultra 7" },
  { ar: "AMD Ryzen 5", en: "AMD Ryzen 5" },
  { ar: "AMD Ryzen 7", en: "AMD Ryzen 7" },
];
const laptopStorageTypes: BiOpt[] = [
  { ar: "SSD", en: "SSD" },
  { ar: "NVMe SSD", en: "NVMe SSD" },
  { ar: "HDD", en: "HDD" },
];
const laptopStorageSizes: BiOpt[] = [
  { ar: "256GB", en: "256GB" },
  { ar: "512GB", en: "512GB" },
  { ar: "1TB", en: "1TB" },
  { ar: "2TB", en: "2TB" },
];
const laptopRam: BiOpt[] = [
  { ar: "8GB", en: "8GB" },
  { ar: "16GB", en: "16GB" },
  { ar: "32GB", en: "32GB" },
  { ar: "64GB", en: "64GB" },
];
const laptopOs: BiOpt[] = [
  { ar: "Windows 11 Home", en: "Windows 11 Home" },
  { ar: "Windows 11 Pro", en: "Windows 11 Pro" },
  { ar: "FreeDOS", en: "FreeDOS" },
  { ar: "Ubuntu", en: "Ubuntu" },
];

// Helper: find bilingual option by Arabic value
function findBiEn(opts: BiOpt[], arVal: string): string {
  return opts.find((o) => o.ar === arVal)?.en || arVal;
}

// ============================================================
// UNIFIED ENTERPRISE NAMING FORMATTER
// Format: [Main Label] (attr1, attr2, attr3, ...)
// ============================================================

function cleanAttributes(attrs: (string | undefined | null)[]): string[] {
  return attrs
    .filter((a): a is string => !!a && a.trim() !== "")
    .map((a) => a.trim())
    .filter((a) => !a.includes("بدون") && !a.includes("No PoE") && !a.includes("No SFP") && !a.includes("No SIM") && !a.includes("No Audio"));
}

function formatProductName(label: string, attrs: (string | undefined | null)[]): string {
  const cleaned = cleanAttributes(attrs);
  if (cleaned.length === 0) return label;
  return `${label} (${cleaned.join(", ")})`;
}

function SelectField({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: BiOpt[];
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
          <option key={opt.ar} value={opt.ar} className="bg-gray-900">
            {opt.ar}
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
      const shapeMap: Record<string, string> = { رصاصة: "رصاصة", قبة: "قبة", عين: "عين" };
      const audioText = cameraData.audio === "مع صوت" ? "صوت" : null;
      return formatProductName(
        `كاميرا مراقبة ${cameraData.cameraType}`,
        [cameraData.location, cameraData.brand, cameraData.resolution, cameraData.lens, shapeMap[cameraData.shape], audioText]
      );
    } else if (productType === "Recorder") {
      return formatProductName(
        `مسجل كاميرات ${recorderData.recorderType}`,
        [recorderData.brand, recorderData.channels, recorderData.recordRes, recorderData.poe]
      );
    } else if (productType === "Router") {
      return formatProductName(
        `راوتر ${routerData.routerType}`,
        [routerData.brand, routerData.wifi, routerData.coverage, routerData.antennas, routerData.sim]
      );
    } else if (productType === "Switch") {
      const poeLabel = switchData.poe !== "بدون PoE" ? `PoE ${switchData.poe}` : null;
      return formatProductName(
        `سويتش مُدار`,
        [switchData.brand, switchData.ports, switchData.speed, switchData.layer, poeLabel, switchData.sfp]
      );
    } else {
      return formatProductName(
        "لابتوب",
        [laptopData.brand, laptopData.series, laptopData.processor, `RAM ${laptopData.ram}`, `${laptopData.storageType} ${laptopData.storageSize}`, laptopData.os]
      );
    }
  }, [productType, cameraData, recorderData, routerData, switchData, laptopData]);

  const englishName = useMemo(() => {
    if (productType === "Camera") {
      const audioText = cameraData.audio === "مع صوت" ? "Audio" : null;
      return formatProductName(
        `${findBiEn(cameraTypes, cameraData.cameraType)} Surveillance Camera`,
        [findBiEn(cameraLocations, cameraData.location), findBiEn(brands, cameraData.brand), findBiEn(resolutions, cameraData.resolution), findBiEn(lenses, cameraData.lens), findBiEn(shapes, cameraData.shape), audioText]
      );
    } else if (productType === "Recorder") {
      return formatProductName(
        `${findBiEn(recorderTypes, recorderData.recorderType)} Recorder`,
        [findBiEn(brands, recorderData.brand), findBiEn(channelOptions, recorderData.channels), findBiEn(recordResOptions, recorderData.recordRes), findBiEn(poeOptionsRec, recorderData.poe)]
      );
    } else if (productType === "Router") {
      return formatProductName(
        `${findBiEn(routerTypes, routerData.routerType)} Router`,
        [findBiEn(routerBrands, routerData.brand), findBiEn(wifiOptions, routerData.wifi), findBiEn(coverageOptions, routerData.coverage), findBiEn(antennaOptions, routerData.antennas), findBiEn(simOptions, routerData.sim)]
      );
    } else if (productType === "Switch") {
      const poeEn = findBiEn(poeOptionsSw, switchData.poe);
      const poeLabel = !poeEn.includes("No PoE") ? poeEn : null;
      return formatProductName(
        `${findBiEn(switchTypes, switchData.switchType)} Switch`,
        [findBiEn(switchBrands, switchData.brand), findBiEn(portOptions, switchData.ports), findBiEn(speedOptions, switchData.speed), findBiEn(layerOptions, switchData.layer), poeLabel, findBiEn(sfpOptions, switchData.sfp)]
      );
    } else {
      return formatProductName(
        "Laptop",
        [findBiEn(laptopBrands, laptopData.brand), findBiEn(laptopSeries, laptopData.series), findBiEn(laptopModels, laptopData.model), findBiEn(laptopProcessors, laptopData.processor), `RAM ${findBiEn(laptopRam, laptopData.ram)}`, `${findBiEn(laptopStorageTypes, laptopData.storageType)} ${findBiEn(laptopStorageSizes, laptopData.storageSize)}`, findBiEn(laptopOs, laptopData.os)]
      );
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