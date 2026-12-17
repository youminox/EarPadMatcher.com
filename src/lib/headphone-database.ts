export type PartMode =
  | "cooling-gel"
  | "memory-foam"
  | "sheepskin-velour"
  | "headband"
  | "cable-mic"
  | "hard-case";

export interface PartModeMeta {
  id: PartMode;
  label: string;
  shortLabel: string;
  tagline: string;
}

export const PART_MODES: PartModeMeta[] = [
  { id: "cooling-gel", label: "Cooling Gel Ear Pads", shortLabel: "Cooling Gel", tagline: "Sports-mesh + gel layer for hot ears & marathon sessions" },
  { id: "memory-foam", label: "Memory Foam / Protein Leather", shortLabel: "Memory Foam", tagline: "OEM-style acoustic seal & slow-rebound plush comfort" },
  { id: "sheepskin-velour", label: "Sheepskin / Velour Audiophile", shortLabel: "Sheepskin / Velour", tagline: "7-year genuine lambskin or breathable open-back velour" },
  { id: "headband", label: "Headband Cushion / Wrap", shortLabel: "Headband", tagline: "No-solder zippered wraps, suspension bands & crown pads" },
  { id: "cable-mic", label: "Replacement Cable / Boom Mic", shortLabel: "Cable / Mic", tagline: "Braided aux cords, 2.5mm/4.4mm cables & detachable mics" },
  { id: "hard-case", label: "Hard Travel Case", shortLabel: "Hard Case", tagline: "Crush-proof 1680D EVA shells sized for folding or flat cups" },
];

export interface HeadphoneMatchItem {
  id: string;
  brand: string;
  model: string;
  cluster: string;
  guideSlug: string;
  installSlug?: string;
  mountType: string;
  dimensionsMm: string;
  ancWarning: string;
  recommendedBrands: Record<PartMode, Array<{ name: string; brand: string; note: string; queryUS: string }>>;
}

function makeStandardParts(
  modelLabel: string,
  brands: {
    gel: [string, string][];
    foam: [string, string][];
    luxury: [string, string][];
    headband: [string, string][];
    cable: [string, string][];
    hardCase: [string, string][];
  }
): Record<PartMode, Array<{ name: string; brand: string; note: string; queryUS: string }>> {
  const mapList = (arr: [string, string][], suffix: string) =>
    arr.map(([brand, note]) => ({
      brand,
      name: `${brand} ${suffix} for ${modelLabel}`,
      note,
      queryUS: `${brand} ${modelLabel} ${suffix}`,
    }));
  return {
    "cooling-gel": mapList(brands.gel, "Cooling Gel Ear Pads"),
    "memory-foam": mapList(brands.foam, "Memory Foam Ear Pads"),
    "sheepskin-velour": mapList(brands.luxury, "Sheepskin / Velour Ear Pads"),
    headband: mapList(brands.headband, "Headband Cushion Cover"),
    "cable-mic": mapList(brands.cable, "Replacement Audio Cable"),
    "hard-case": mapList(brands.hardCase, "Hard EVA Travel Case"),
  };
}

export const HEADPHONE_MODELS: HeadphoneMatchItem[] = [
  // SONY
  {
    id: "sony-wh-1000xm5",
    brand: "Sony",
    model: "WH-1000XM5",
    cluster: "sony-ear-pads-parts",
    guideSlug: "best-sony-wh-1000xm5-replacement-ear-pads",
    installSlug: "how-to-replace-sony-wh-1000xm5-ear-pads",
    mountType: "6-Tab Internal Snap-In Ring",
    dimensionsMm: "Outer 102×80mm · Inner 62×42mm · Depth 22mm",
    ancWarning: "Keep the optical wear-detection sensor window unobstructed inside the left cup; solid PU or hybrid cooling gel preserves full XM5 ANC.",
    recommendedBrands: makeStandardParts("Sony WH-1000XM5", {
      gel: [["Soulwit", "Gel + breathable cloth with 6-clip ring"], ["Misodiko", "Cooling mesh gel with tight ANC flange"], ["Geekria", "QuickFit gel cushion kit with pry tool"]],
      foam: [["Wicked Cushions", "WC PadZ reinforced stitched seams & slow-rebound foam"], ["Soulwit", "Soft OEM-profile protein leather"], ["Geekria", "Budget direct-fit memory foam"]],
      luxury: [["Dekoni Audio", "Choice Suede ultra-plush glasses-friendly fit"], ["Dekoni Audio", "Choice Leather acoustic-sealed upgrade"], ["Wicked Cushions", "WC PadZ thick plush finish"]],
      headband: [["Geekria", "Knit zippered headband relief wrap"], ["Soulwit", "Soft silicone crown cushion pad"], ["Wicked Cushions", "WC BandZ protective headband cover"]],
      cable: [["V-MODA", "BoomPro 3.5mm detachable mic cable"], ["Geekria", "Apollo braided 3.5mm inline mic cord"], ["NewFantasia", "Flexible 3.5mm replacement aux cord"]],
      hardCase: [["Geekria", "UltraShell compact flat-cup hard case"], ["co2CREA", "Molded EVA travel shell for XM5"], ["Casematix", "Crush-proof hardshell carrying case"]],
    }),
  },
  {
    id: "sony-wh-1000xm4",
    brand: "Sony",
    model: "WH-1000XM4",
    cluster: "sony-ear-pads-parts",
    guideSlug: "best-sony-wh-1000xm4-replacement-ear-pads",
    installSlug: "how-to-replace-sony-wh-1000xm4-ear-pads",
    mountType: "6-Tab Snap Ring + Left Sensor Cutout",
    dimensionsMm: "Outer 98×76mm · Inner 58×39mm · Depth 20mm",
    ancWarning: "Verify the left ear pad scrim includes the capacitive proximity sensor window so auto-pause continues working reliably.",
    recommendedBrands: makeStandardParts("Sony WH-1000XM4", {
      gel: [["Soulwit", "Cooling gel pads with pre-cut sensor foam"], ["Defean", "Silky cooling fabric hybrid cushions"], ["Geekria", "QuickFit cooling gel kit"]],
      foam: [["Wicked Cushions", "WC PadZ extra-thick stitched cushions"], ["Soulwit", "High-density protein leather OEM profile"], ["Geekria", "Direct snap-fit replacement cushions"]],
      luxury: [["Dekoni Audio", "Choice Leather for deeper bass seal"], ["Dekoni Audio", "Choice Suede for glasses wearers"], ["Wicked Cushions", "WC SweatZ + PadZ combo"]],
      headband: [["Geekria", "Zippered neoprene headband pad"], ["Wicked Cushions", "WC BandZ stretch sleeve"], ["Soulwit", "Snap-fit padded headband cover"]],
      cable: [["V-MODA", "BoomPro 3.5mm gaming/Zoom mic cable"], ["NewFantasia", "Braided 3.5mm TRS replacement cord"], ["UGREEN", "Gold-plated braided aux cable"]],
      hardCase: [["LTGEM", "Compact folding EVA case for XM4"], ["Geekria", "UltraShell folding travel case"], ["co2CREA", "Hard EVA shell with accessory pocket"]],
    }),
  },
  {
    id: "sony-wh-1000xm3",
    brand: "Sony",
    model: "WH-1000XM3",
    cluster: "sony-ear-pads-parts",
    guideSlug: "best-sony-wh-1000xm3-replacement-ear-pads",
    installSlug: "how-to-replace-sony-wh-1000xm3-ear-pads",
    mountType: "6-Tab Snap Ring + Separate Acoustic Foam",
    dimensionsMm: "Outer 98×76mm · Inner 57×38mm · Depth 20mm",
    ancWarning: "Transfer the thin gray OEM acoustic damping foam ring beneath the new pad to prevent ANC wind resonance.",
    recommendedBrands: makeStandardParts("Sony WH-1000XM3", {
      gel: [["Geekria", "QuickFit cooling gel cushions"], ["Soulwit", "Cooling gel + inner damping foam"], ["Defean", "Breathable cooling fabric cushions"]],
      foam: [["Wicked Cushions", "Reinforced stitched memory foam"], ["Soulwit", "Soft OEM-style protein leather"], ["Geekria", "Budget direct-fit ear pads"]],
      luxury: [["Dekoni Audio", "Choice Suede plush acoustic upgrade"], ["Dekoni Audio", "Choice Leather sealed upgrade"], ["Wicked Cushions", "Thick slow-rebound PU"]],
      headband: [["Geekria", "Zippered wool-knit headband cover"], ["Soulwit", "Neoprene padded headband sleeve"], ["Wicked Cushions", "WC BandZ headband protector"]],
      cable: [["V-MODA", "BoomPro 3.5mm boom mic cord"], ["Geekria", "3.5mm braided audio cord with mic"], ["UGREEN", "Flexible 3.5mm stereo aux cord"]],
      hardCase: [["LTGEM", "Folding EVA hard case for XM3"], ["co2CREA", "Crush-resistant travel case"], ["Geekria", "UltraShell compact travel case"]],
    }),
  },
  {
    id: "sony-mdr-7506",
    brand: "Sony",
    model: "MDR-7506 / MDR-V6",
    cluster: "sony-ear-pads-parts",
    guideSlug: "best-sony-mdr-7506-replacement-ear-pads",
    installSlug: "how-to-replace-sony-mdr-7506-mdr-v6-ear-pads",
    mountType: "1mm Narrow Perimeter Lip-Groove",
    dimensionsMm: "Outer 96×74mm · Inner 56×36mm · Depth 18–26mm",
    ancWarning: "Passive studio monitor—thicker Brainwavz pads slightly boost sub-bass while Yaxi stPad2 and Dekoni Velour preserve neutral vocal tracking.",
    recommendedBrands: makeStandardParts("Sony MDR-7506", {
      gel: [["Soulwit", "Cooling gel oval studio pads"], ["Wicked Cushions", "WC FreeZe upgraded studio pads"], ["Misodiko", "Breathable cooling gel oval cushions"]],
      foam: [["Yaxi", "stPad2 Japanese studio hybrid foam"], ["Brainwavz", "Oval Perforated PU memory foam"], ["Wicked Cushions", "Thick stitched studio ear pads"]],
      luxury: [["Dekoni Audio", "Elite Velour breathable studio pads"], ["Dekoni Audio", "Elite Sheepskin isolation pads"], ["Brainwavz", "Genuine Sheepskin oval cushions"]],
      headband: [["Geekria", "Hook-and-loop zippered headband pad"], ["Soulwit", "Snap-on neoprene studio headband wrap"], ["Dekoni Audio", "Nuggets crown relief pads"]],
      cable: [["Geekria", "Screw-on 6.35mm studio adapter"], ["Hosa", "Right-angle 1/4-inch headphone adapter"], ["UGREEN", "6.35mm braided studio extension"]],
      hardCase: [["Geekria", "UltraShell medium folding studio case"], ["co2CREA", "Hard EVA case for MDR-7506"], ["LTGEM", "Compact folding studio travel case"]],
    }),
  },
  {
    id: "sony-wh-ch720n",
    brand: "Sony",
    model: "WH-CH720N / CH710N",
    cluster: "sony-ear-pads-parts",
    guideSlug: "best-sony-wh-ch720n-ch710n-replacement-ear-pads",
    installSlug: "how-to-replace-sony-wh-ch720n-xb910n-ear-pads",
    mountType: "Snap-In Oval Clip Frame",
    dimensionsMm: "Outer 96×78mm · Inner 56×39mm · Depth 19mm",
    ancWarning: "Pry gently at the 12, 3, 6, and 9 o'clock positions to avoid stressing the lightweight CH720N plastic baffle.",
    recommendedBrands: makeStandardParts("Sony WH-CH720N", {
      gel: [["Soulwit", "Cooling gel fabric direct-fit pads"], ["Misodiko", "Cooling mesh replacement cushions"], ["Geekria", "QuickFit cooling gel pads"]],
      foam: [["Wicked Cushions", "WC PadZ upgraded stitched foam"], ["Soulwit", "Soft high-density protein leather"], ["Defean", "Plush slow-rebound memory foam"]],
      luxury: [["Soulwit", "Upgraded lambskin-feel soft PU"], ["Geekria", "Velour breathable replacement pads"], ["Wicked Cushions", "Thick plush comfort pads"]],
      headband: [["Geekria", "Stretch knit headband cover"], ["Soulwit", "Zippered neoprene headband pad"], ["Defean", "Soft fabric headband wrap"]],
      cable: [["Geekria", "3.5mm braided replacement audio cord"], ["UGREEN", "Hi-Fi 3.5mm aux cable"], ["V-MODA", "BoomPro 3.5mm mic cable"]],
      hardCase: [["co2CREA", "Hard EVA travel case for CH720N"], ["LTGEM", "Slim flat-fold EVA shell"], ["Geekria", "UltraShell medium flat case"]],
    }),
  },
  {
    id: "sony-pulse-3d",
    brand: "Sony",
    model: "PlayStation Pulse 3D / Pulse Elite",
    cluster: "sony-ear-pads-parts",
    guideSlug: "best-sony-playstation-pulse-3d-replacement-ear-pads",
    installSlug: "how-to-replace-sony-pulse-3d-pulse-elite-ear-pads",
    mountType: "4-Latch Detachable Clip Plate",
    dimensionsMm: "Outer 95×95mm Round · Inner 54mm · Depth 24mm",
    ancWarning: "Verify whether you own Pulse 3D (round clip plate) or Pulse Elite (larger oval plate) before ordering.",
    recommendedBrands: makeStandardParts("Sony PS5 Pulse 3D", {
      gel: [["Wicked Cushions", "WC FreeZe cooling gel + sports mesh"], ["Soulwit", "Cooling gel clip-plate cushions"], ["Defean", "Silky cooling fabric gaming pads"]],
      foam: [["Wicked Cushions", "Extra-thick stitched memory foam"], ["Soulwit", "Soft protein leather direct clip"], ["Geekria", "QuickFit memory foam clip kit"]],
      luxury: [["Defean", "Breathable velour-hybrid cushions"], ["Misodiko", "Mesh breathable long-session pads"], ["Wicked Cushions", "WC FreeZe dual-layer gel"]],
      headband: [["Geekria", "Padded elastic headband cover"], ["Wicked Cushions", "WC BandZ stretch sleeve"], ["Soulwit", "Zippered neoprene relief pad"]],
      cable: [["UGREEN", "3.5mm DualSense controller aux cord"], ["CableCreation", "Right-angle 3.5mm braided cord"], ["Geekria", "PS5 headset replacement aux cable"]],
      hardCase: [["Geekria", "UltraShell Large gaming headset case"], ["LTGEM", "Hard EVA shell for PS5 Pulse 3D"], ["co2CREA", "Molded PS5 headset travel case"]],
    }),
  },

  // BOSE
  {
    id: "bose-qc35-qc45",
    brand: "Bose",
    model: "QuietComfort 35 II / QC45 / QC (2023) / QC SC",
    cluster: "bose-ear-pads-parts",
    guideSlug: "best-bose-qc35-ii-qc45-replacement-ear-pads",
    installSlug: "how-to-replace-bose-qc35-ii-qc45-ear-pads",
    mountType: "10-Tab Perimeter Locking Skirt + L/R Scrims",
    dimensionsMm: "Outer 96×76mm · Inner 58×39mm · Depth 20mm",
    ancWarning: "All 10 perimeter tabs must click under the mounting lip with zero gaps; a single unseated tab causes ANC hissing and bass loss.",
    recommendedBrands: makeStandardParts("Bose QC35 II QC45", {
      gel: [["Soulwit", "Cooling gel cushions + L/R scrims"], ["Wicked Cushions", "WC FreeZe cooling gel for Bose QC"], ["Misodiko", "Breathable gel fabric pads"]],
      foam: [["Wicked Cushions", "Stitched seam upgraded memory foam"], ["Bose", "Official QuietComfort Cushion Kit"], ["Soulwit", "High-density OEM-fit protein leather"]],
      luxury: [["Dekoni Audio", "Choice Leather acoustic-sealed pads"], ["Dekoni Audio", "Choice Suede for glasses wearers"], ["Wicked Cushions", "Stitched plush upgrade kit"]],
      headband: [["CentralSound", "No-solder clip-in headband kit"], ["Soulwit", "Protein leather replacement headband"], ["Geekria", "Zippered mesh headband cover"]],
      cable: [["Ablet", "2.5mm locking boom mic cable"], ["NewFantasia", "Braided 2.5mm-to-3.5mm aux cord"], ["Geekria", "2.5mm inline mic replacement cord"]],
      hardCase: [["Geekria", "UltraShell folding case for Bose QC"], ["co2CREA", "Hard EVA travel shell QC35/QC45"], ["LTGEM", "Compact water-resistant Bose case"]],
    }),
  },
  {
    id: "bose-qc-ultra",
    brand: "Bose",
    model: "QuietComfort Ultra",
    cluster: "bose-ear-pads-parts",
    guideSlug: "best-bose-quietcomfort-ultra-replacement-ear-pads",
    installSlug: "how-to-replace-bose-quietcomfort-ultra-ear-pads",
    mountType: "2-Piece Trim Ring + Snap Flange",
    dimensionsMm: "Outer 98×78mm · Inner 60×40mm · Depth 21mm",
    ancWarning: "NOT compatible with older QC35/QC45 pads—QC Ultra uses a dedicated snap-in perimeter collar to keep CustomTune ANC calibrated.",
    recommendedBrands: makeStandardParts("Bose QuietComfort Ultra", {
      gel: [["Soulwit", "Cooling gel pads engineered for QC Ultra"], ["Wicked Cushions", "WC FreeZe QC Ultra cooling cushions"], ["Geekria", "QuickFit cooling gel QC Ultra"]],
      foam: [["Bose", "Official QuietComfort Ultra Cushion Kit"], ["Wicked Cushions", "WC PadZ reinforced stitched foam"], ["Soulwit", "Soft OEM-profile protein leather"]],
      luxury: [["Soulwit", "Lambskin-feel slow-rebound cushions"], ["Wicked Cushions", "WC PadZ plush comfort series"], ["Geekria", "Breathable velour-hybrid pads"]],
      headband: [["Geekria", "Zippered knit headband protector"], ["Soulwit", "Silicone crown relief cushion"], ["Wicked Cushions", "WC BandZ headband sleeve"]],
      cable: [["Ablet", "2.5mm-to-3.5mm braided boom mic cord"], ["Geekria", "2.5mm slim-plug inline mic cable"], ["NewFantasia", "Braided 2.5mm audio cord"]],
      hardCase: [["Geekria", "UltraShell case for QC Ultra"], ["co2CREA", "Hard EVA travel case QC Ultra"], ["LTGEM", "Slim crush-proof Bose Ultra shell"]],
    }),
  },
  {
    id: "bose-nc-700",
    brand: "Bose",
    model: "Noise Cancelling Headphones 700 (NC 700)",
    cluster: "bose-ear-pads-parts",
    guideSlug: "best-bose-nc-700-replacement-ear-pads",
    installSlug: "how-to-replace-bose-nc-700-ear-pads",
    mountType: "8-Hook Hidden Perimeter Clip Frame",
    dimensionsMm: "Outer 96×78mm · Inner 58×38mm · Depth 21mm",
    ancWarning: "Use a plastic pry tool—metal tools scratch the anodized cup rim. Confirm the adhesive scrim sits flat over the driver grill.",
    recommendedBrands: makeStandardParts("Bose NC 700", {
      gel: [["Soulwit", "Cooling gel pads + L/R scrims"], ["Wicked Cushions", "WC FreeZe cooling cushions"], ["Geekria", "QuickFit cooling gel kit"]],
      foam: [["Wicked Cushions", "Stitched memory foam Bose 700 pads"], ["Bose", "Official NC 700 Cushion Kit"], ["Soulwit", "Soft protein leather direct-fit"]],
      luxury: [["Dekoni Audio", "Choice Leather sealed acoustic pads"], ["Dekoni Audio", "Choice Suede ultra-soft cushions"], ["Wicked Cushions", "Upgraded thick stitched foam"]],
      headband: [["Geekria", "Silicone arch headband sleeve"], ["Soulwit", "Zippered soft knit cover"], ["Wicked Cushions", "WC BandZ crown wrap"]],
      cable: [["Ablet", "2.5mm-to-3.5mm boom mic cord"], ["NewFantasia", "Braided 2.5mm aux audio cord"], ["Geekria", "Slim-barrel 2.5mm inline mic cord"]],
      hardCase: [["LTGEM", "Slim flat-fold EVA case NC 700"], ["co2CREA", "Hard travel shell for Bose 700"], ["Geekria", "UltraShell flat travel case"]],
    }),
  },

  // APPLE & BEATS
  {
    id: "apple-airpods-max",
    brand: "Apple",
    model: "AirPods Max (Lightning & USB-C)",
    cluster: "apple-beats-cushions",
    guideSlug: "best-apple-airpods-max-replacement-ear-cushions",
    installSlug: "how-to-clean-apple-airpods-max-mesh-cushions-canopy",
    mountType: "Magnetic Polarity-Keyed Acoustic Frame",
    dimensionsMm: "Outer 100×80mm · Inner 63×42mm · Depth 24mm",
    ancWarning: "Ensure the optical head-detection cutout aligns cleanly; porous low-grade knockoff pads cause hollow Adaptive EQ and weakened ANC.",
    recommendedBrands: makeStandardParts("Apple AirPods Max", {
      gel: [["Wicked Cushions", "WC FreeZe magnetic cooling gel pads"], ["Geekria", "Cooling gel magnetic cushions"], ["Soulwit", "Cooling gel magnetic ear pads"]],
      foam: [["Apple", "Official OEM Acoustic Mesh Cushions"], ["CentralSound", "Premium acoustic-mesh magnetic pads"], ["Geekria", "QuickFit protein leather magnetic pads"]],
      luxury: [["Dekoni Audio", "Choice Suede magnetic audiophile pads"], ["Dekoni Audio", "Elite Sheepskin magnetic upgrade"], ["Apple", "Official OEM knit mesh cushions"]],
      headband: [["Wicked Cushions", "WC BandZ silicone canopy cover"], ["AWINNER", "Soft silicone sagging-mesh cradle"], ["Geekria", "Padded fabric headband cushion"]],
      cable: [["Apple", "Bidirectional Lightning-to-3.5mm DAC cable"], ["Apple", "USB-C to 3.5mm Audio Cable (USB-C gen)"], ["Twelve South", "AirFly Pro airplane Bluetooth adapter"]],
      hardCase: [["SmartDevil", "Hard travel case with Smart Sleep magnets"], ["Geekria", "Shield EVA Smart Sleep hard case"], ["ProCase", "Crush-proof magnetic sleep shell"]],
    }),
  },
  {
    id: "beats-studio-3-pro",
    brand: "Beats",
    model: "Studio 3 Wireless / Studio Pro / Studio 2",
    cluster: "apple-beats-cushions",
    guideSlug: "best-beats-studio-3-studio-pro-replacement-ear-pads",
    installSlug: "how-to-replace-beats-studio-3-studio-pro-ear-pads",
    mountType: "3M VHB Double-Sided Adhesive + 2 Alignment Pins",
    dimensionsMm: "Outer 92×74mm · Inner 54×36mm · Depth 20mm",
    ancWarning: "Remove 100% of old foam glue residue before pressing new 3M VHB rings for 60 seconds; note Studio Pro has a slightly repositioned ANC vent.",
    recommendedBrands: makeStandardParts("Beats Studio 3 Studio Pro", {
      gel: [["Soulwit", "Cooling gel + genuine 3M VHB ring"], ["Wicked Cushions", "WC FreeZe cooling gel Studio pads"], ["Defean", "Silky cooling fabric adhesive pads"]],
      foam: [["Wicked Cushions", "Stitched upgraded memory foam + 3M tape"], ["CentralSound", "Protein leather direct-fit Studio Pro"], ["Soulwit", "High-density OEM-fit cushions"]],
      luxury: [["Wicked Cushions", "WC SweatZ + PadZ gym-proof bundle"], ["Soulwit", "Soft lambskin-feel upgraded foam"], ["Geekria", "Velour-hybrid adhesive cushions"]],
      headband: [["CentralSound", "Replacement headband arch kit"], ["Soulwit", "Silicone & leatherette arch cushion"], ["Geekria", "Metal folding hinge repair kit"]],
      cable: [["Geekria", "RemoteTalk 3.5mm inline mic cord"], ["NewFantasia", "Braided 3.5mm aux replacement cord"], ["UGREEN", "Gold-plated 3.5mm stereo cord"]],
      hardCase: [["Geekria", "UltraShell hard case Beats Studio"], ["co2CREA", "EVA travel case Beats Studio Pro/3"], ["LTGEM", "Compact folding hard shell"]],
    }),
  },
  {
    id: "beats-solo-3-4",
    brand: "Beats",
    model: "Solo 3 Wireless / Solo 4 / Solo 2",
    cluster: "apple-beats-cushions",
    guideSlug: "best-beats-solo-3-solo-4-replacement-ear-pads",
    installSlug: "how-to-replace-beats-solo-3-solo-4-ear-pads",
    mountType: "3M VHB Adhesive Ring + Power Notch Alignment",
    dimensionsMm: "Outer 72×68mm On-Ear · Depth 18mm",
    ancWarning: "Align the cutout notch over the power/charging port seam before removing the 3M VHB liner. (Solo Pro uses plastic clips instead of adhesive.)",
    recommendedBrands: makeStandardParts("Beats Solo 3 Solo 4", {
      gel: [["Soulwit", "Cooling gel on-ear cushions + 3M VHB"], ["Defean", "Cooling fabric memory foam Solo pads"], ["Geekria", "QuickFit cooling gel Solo 3/4"]],
      foam: [["Wicked Cushions", "Stitched memory foam Solo 3 pads"], ["Soulwit", "High-density protein leather Solo 4"], ["Krone Kalpasmos", "Upgraded slow-rebound Solo pads"]],
      luxury: [["Wicked Cushions", "WC SweatZ silicone sweat shields"], ["EarHugz", "Washable gym sweat covers"], ["Soulwit", "Extra-plush soft protein leather"]],
      headband: [["Krone Kalpasmos", "Replacement headband arch Solo 3"], ["CentralSound", "Headband cushion + hinge kit"], ["Geekria", "Zippered compact headband cover"]],
      cable: [["Geekria", "RemoteTalk 3.5mm mic aux cord"], ["NewFantasia", "Braided 3.5mm audio cable"], ["UGREEN", "Right-angle 3.5mm stereo cord"]],
      hardCase: [["LTGEM", "Compact folding EVA case Solo 3/4"], ["co2CREA", "Hard shell travel case Beats Solo"], ["Geekria", "UltraShell mini folding case"]],
    }),
  },

  // JBL
  {
    id: "jbl-tune-700-series",
    brand: "JBL",
    model: "Tune 710BT / 720BT / 760NC / 770NC / 750BTNC",
    cluster: "jbl-universal-aftermarket",
    guideSlug: "best-jbl-tune-710bt-720bt-760nc-770nc-ear-pads",
    installSlug: "how-to-replace-jbl-tune-710bt-720bt-760nc-770nc-pads",
    mountType: "Perimeter Lip-Groove Tuck Channel",
    dimensionsMm: "Outer 90×72mm · Inner 53×36mm · Depth 20mm",
    ancWarning: "Shared chassis across Tune 700BT through 770NC—seat the vinyl lip completely inside the narrow seam slot so ANC models keep full low-end isolation.",
    recommendedBrands: makeStandardParts("JBL Tune 720BT 770NC", {
      gel: [["Soulwit", "Cooling gel fabric direct-fit pads"], ["Misodiko", "Cooling mesh gel Tune 700 pads"], ["Defean", "Breathable cooling cushions"]],
      foam: [["Soulwit", "High-density protein leather Tune 720BT"], ["Geekria", "QuickFit memory foam Tune 710BT/770NC"], ["Defean", "Soft slow-rebound PU pads"]],
      luxury: [["Misodiko", "Velour-hybrid comfort cushions"], ["Soulwit", "Extra-thick plush protein leather"], ["Geekria", "Breathable knit comfort pads"]],
      headband: [["Geekria", "Zippered neoprene headband wrap"], ["Soulwit", "Soft knit headband cushion"], ["Defean", "Hook-and-loop headband sleeve"]],
      cable: [["Geekria", "2.5mm-to-3.5mm inline mic cable JBL"], ["NewFantasia", "Braided 2.5mm aux cord JBL Tune"], ["CableCreation", "Slim-plug 2.5mm stereo cable"]],
      hardCase: [["LTGEM", "Compact hard EVA case JBL Tune"], ["co2CREA", "Folding travel shell Tune 720BT/770NC"], ["Geekria", "UltraShell medium travel case"]],
    }),
  },
  {
    id: "jbl-tune-510bt-520bt",
    brand: "JBL",
    model: "Tune 510BT / 520BT / 500BT",
    cluster: "jbl-universal-aftermarket",
    guideSlug: "best-jbl-tune-510bt-520bt-replacement-ear-pads",
    installSlug: "how-to-measure-headphone-ear-cups-universal-ear-pads",
    mountType: "70mm Round Stretch-Lip Flange",
    dimensionsMm: "Outer 70mm Round · Depth 17mm",
    ancWarning: "On-ear 70mm diameter—do not force 90mm over-ear pads onto Tune 510BT/520BT, as they will slide off and break clamping geometry.",
    recommendedBrands: makeStandardParts("JBL Tune 510BT 520BT", {
      gel: [["Soulwit", "70mm cooling gel on-ear pads"], ["Misodiko", "Breathable cooling fabric 70mm pads"], ["Geekria", "QuickFit cooling gel 70mm pads"]],
      foam: [["Soulwit", "Soft protein leather 70mm cushions"], ["Geekria", "QuickFit 70mm memory foam"], ["Defean", "Plush 70mm replacement ear pads"]],
      luxury: [["Geekria", "70mm soft velour breathable pads"], ["Soulwit", "Upgraded thick 70mm memory foam"], ["Misodiko", "Mesh sports-fabric 70mm pads"]],
      headband: [["Geekria", "Small zippered headband wrap"], ["Soulwit", "Compact knit headband cushion"], ["Defean", "Slim neoprene headband sleeve"]],
      cable: [["UGREEN", "USB-C fast charging cable"], ["Anker", "Braided USB-C charge cord"], ["Twelve South", "AirFly Pro Bluetooth transmitter"]],
      hardCase: [["co2CREA", "Compact EVA case JBL Tune 510BT"], ["LTGEM", "Small folding travel shell"], ["Hermitshell", "Hard EVA case JBL Tune 500/520BT"]],
    }),
  },
  {
    id: "jbl-quantum-600-800",
    brand: "JBL",
    model: "Quantum 400 / 600 / 610 / 800 / 810 / One",
    cluster: "jbl-universal-aftermarket",
    guideSlug: "best-jbl-quantum-400-600-800-810-ear-pads",
    installSlug: "how-to-replace-jbl-quantum-gaming-headset-ear-pads",
    mountType: "Twist-Lock Bayonet Ring (Quantum 600/800/One)",
    dimensionsMm: "Outer 100×84mm · Inner 60×42mm · Depth 24mm",
    ancWarning: "Rotate counter-clockwise 15° to release the bayonet hooks on Quantum 600/800/810/One—never yank straight off.",
    recommendedBrands: makeStandardParts("JBL Quantum 600 800", {
      gel: [["Soulwit", "Cooling gel twist-lock gaming pads"], ["Geekria", "QuickFit cooling gel Quantum 800/810"], ["Misodiko", "Cooling mesh gel cushions"]],
      foam: [["Soulwit", "Protein leather memory foam pads"], ["Geekria", "QuickFit soft leatherette cushions"], ["Defean", "Thick viscoelastic gaming pads"]],
      luxury: [["Misodiko", "Breathable velour-mesh gaming pads"], ["Soulwit", "Dual-layer cooling + thick memory foam"], ["Defean", "Silky fabric cooling cushions"]],
      headband: [["Geekria", "Large zippered neoprene headband pad"], ["Soulwit", "Padded gaming headband cover"], ["Wicked Cushions", "WC BandZ protective wrap"]],
      cable: [["Geekria", "3.5mm braided gaming audio cord"], ["UGREEN", "TRRS-to-dual-TRS PC splitter cable"], ["CableCreation", "Gold-plated 3.5mm gaming cord"]],
      hardCase: [["Geekria", "UltraShell Large gaming headset case"], ["LTGEM", "Oversized EVA gaming travel case"], ["co2CREA", "Large hard shell for JBL Quantum"]],
    }),
  },

  // SENNHEISER & STUDIO
  {
    id: "sennheiser-hd-600-650-6xx",
    brand: "Sennheiser",
    model: "HD 600 / HD 650 / HD 6XX / HD 660S2",
    cluster: "sennheiser-audiophile-pads",
    guideSlug: "best-sennheiser-hd-600-hd-650-hd-6xx-ear-pads",
    installSlug: "how-to-replace-sennheiser-hd-600-hd-650-hd-6xx-ear-pads",
    mountType: "Oval Snap-In Plastic Bezel (OEM 050635)",
    dimensionsMm: "Outer 107×82mm · Inner 68×40mm · Depth 22mm",
    ancWarning: "Open-back audiophile acoustic tuning—stick to genuine velour or perforated/fenestrated pads; solid pleather bloats mid-bass and veils vocals.",
    recommendedBrands: makeStandardParts("Sennheiser HD 650 HD 6XX", {
      gel: [["Dekoni Audio", "Elite Velour cool breathable upgrade"], ["Soulwit", "Cooling velour-hybrid HD 6XX pads"], ["Misodiko", "Breathable fabric HD 600 pads"]],
      foam: [["Sennheiser", "Genuine OEM 050635 Velour Ear Pads"], ["Dekoni Audio", "Elite Velour slow-rebound audiophile pads"], ["Soulwit", "Velour replacement pads + foam disks"]],
      luxury: [["Dekoni Audio", "Elite Fenestrated Sheepskin HD 650"], ["Dekoni Audio", "Elite Hybrid (leather wall + velour face)"], ["Sennheiser", "Genuine OEM 050635 reference velour"]],
      headband: [["Sennheiser", "Genuine HD 650 2-nugget foam pad"], ["Dekoni Audio", "Nuggets crown relief pads"], ["Geekria", "Comfort wool-knit headband cover"]],
      cable: [["NewFantasia", "4.4mm Pentaconn balanced 2-pin cable"], ["Youkamoo", "8-core braided 3.5mm studio cord"], ["Sennheiser", "Genuine OEM 2-pin replacement cable"]],
      hardCase: [["Slappa", "HardBody PRO full-sized studio case"], ["Geekria", "Shield XL case for HD 600/650"], ["Casematix", "Large crush-proof audiophile shell"]],
    }),
  },
  {
    id: "sennheiser-hd-599-560s",
    brand: "Sennheiser",
    model: "HD 599 / HD 560S / HD 598 / HD 569",
    cluster: "sennheiser-audiophile-pads",
    guideSlug: "best-sennheiser-hd-599-hd-560s-replacement-ear-pads",
    installSlug: "how-to-replace-sennheiser-hd-599-hd-560s-ear-pads",
    mountType: "Oval Snap-Bezel 500-Series Flange",
    dimensionsMm: "Outer 106×82mm · Inner 66×42mm · Depth 21mm",
    ancWarning: "Open-back HD 560S/599 require breathable velour to keep analytical staging; closed-back HD 569 uses sealed acoustic pads.",
    recommendedBrands: makeStandardParts("Sennheiser HD 560S HD 599", {
      gel: [["Misodiko", "Cooling gel fabric HD 560S/599 pads"], ["Soulwit", "Cooling breathable velour cushions"], ["Geekria", "QuickFit cooling fabric pads"]],
      foam: [["Sennheiser", "Genuine OEM Velour Pads HD 599/560S"], ["Geekria", "QuickFit soft velour replacement pads"], ["Soulwit", "Memory foam velour pads HD 598/560S"]],
      luxury: [["Dekoni Audio", "Choice Suede ultra-plush HD 598/599"], ["Sennheiser", "Genuine factory reference velour"], ["Dekoni Audio", "Elite Velour slow-rebound pads"]],
      headband: [["Geekria", "Zippered knit headband cover"], ["Dekoni Audio", "Nuggets crown pressure pads"], ["Soulwit", "Padded leatherette headband wrap"]],
      cable: [["NewFantasia", "2.5mm twist-lock braided 3.5mm cord"], ["Ablet", "2.5mm twist-lock boom mic cable"], ["Youkamoo", "2.5mm twist-lock balanced 4.4mm cord"]],
      hardCase: [["Geekria", "Shield XL studio headphone case"], ["Slappa", "HardBody PRO large EVA case"], ["co2CREA", "Large studio hard travel case"]],
    }),
  },
  {
    id: "sennheiser-momentum-4",
    brand: "Sennheiser",
    model: "Momentum 4 Wireless",
    cluster: "sennheiser-audiophile-pads",
    guideSlug: "best-sennheiser-momentum-4-replacement-ear-pads",
    installSlug: "how-to-replace-sennheiser-momentum-4-momentum-3-pads",
    mountType: "Snap-In Oval Clip Ring",
    dimensionsMm: "Outer 96×78mm · Inner 60×40mm · Depth 21mm",
    ancWarning: "Pry gently around the outer seam until the snap ring pops cleanly; preserve acoustic seal for adaptive ANC.",
    recommendedBrands: makeStandardParts("Sennheiser Momentum 4", {
      gel: [["Wicked Cushions", "WC FreeZe cooling gel Momentum 4"], ["Soulwit", "Cooling gel upgraded clip pads"], ["Misodiko", "Breathable cooling mesh pads"]],
      foam: [["Soulwit", "High-density protein leather direct-fit"], ["Wicked Cushions", "WC PadZ reinforced stitched foam"], ["Geekria", "QuickFit memory foam cushions"]],
      luxury: [["Wicked Cushions", "WC FreeZe hybrid sports-mesh + PU"], ["Soulwit", "Soft sheepskin-feel memory foam"], ["Defean", "Silky cooling fabric pads"]],
      headband: [["Geekria", "Zippered fabric headband cover"], ["Soulwit", "Neoprene padded headband sleeve"], ["Wicked Cushions", "WC BandZ crown protector"]],
      cable: [["NewFantasia", "2.5mm-to-3.5mm braided aux cord"], ["Geekria", "2.5mm inline mic replacement cord"], ["Ablet", "2.5mm detachable boom mic cord"]],
      hardCase: [["Geekria", "UltraShell flat-fold case Momentum 4"], ["co2CREA", "Hard EVA travel shell Momentum 4"], ["LTGEM", "Compact water-resistant EVA case"]],
    }),
  },

  // LOGITECH
  {
    id: "logitech-g-pro-x",
    brand: "Logitech",
    model: "G Pro X / G Pro X 2 Lightspeed",
    cluster: "gaming-headset-pads",
    guideSlug: "best-logitech-g-pro-x-g-pro-x-2-replacement-ear-pads",
    installSlug: "how-to-replace-logitech-g-pro-x-g-pro-x-2-ear-pads",
    mountType: "Deep Oval Lip-Groove Stretch Flange",
    dimensionsMm: "Outer 100×80mm · Inner 60×40mm · Depth 25mm",
    ancWarning: "Switching from leatherette to velour reduces bass slam and makes competitive FPS footsteps slightly brighter.",
    recommendedBrands: makeStandardParts("Logitech G Pro X", {
      gel: [["Wicked Cushions", "WC FreeZe cooling gel + sports mesh"], ["Misodiko", "Cooling gel breathable fabric pads"], ["Soulwit", "Cooling gel memory foam cushions"]],
      foam: [["Wicked Cushions", "WC PadZ thick stitched leatherette"], ["Soulwit", "Soft protein leather direct-fit"], ["Defean", "Slow-rebound memory foam pads"]],
      luxury: [["Geekria", "QuickFit soft velour replacement pads"], ["Brainwavz", "Genuine Sheepskin oval cushions"], ["Brainwavz", "Oval Hybrid velour + PU pads"]],
      headband: [["Geekria", "Zippered neoprene headband cover"], ["Wicked Cushions", "WC BandZ stretch headband sleeve"], ["Soulwit", "Memory foam zippered headband wrap"]],
      cable: [["Geekria", "Inline mute 3.5mm cord for G Pro X"], ["TNE", "Detachable Blue VO!CE boom mic"], ["UGREEN", "3.5mm PC TRRS-to-dual-TRS splitter"]],
      hardCase: [["Geekria", "UltraShell Large gaming headset case"], ["LTGEM", "Hard EVA travel case for G Pro X"], ["co2CREA", "Large gaming travel case"]],
    }),
  },
  {
    id: "logitech-g733",
    brand: "Logitech",
    model: "G733 Lightspeed / G435 Lightspeed",
    cluster: "gaming-headset-pads",
    guideSlug: "best-logitech-g733-lightspeed-replacement-ear-pads",
    installSlug: "how-to-replace-logitech-g733-g435-ear-pads-strap",
    mountType: "Rectangular Stretch-Lip Channel + Suspension Band",
    dimensionsMm: "Outer 98×76mm Rectangular · Depth 24mm",
    ancWarning: "Verify G733 vs smaller G435 dimensions before ordering; G733 uses two-position elastic suspension strap slots.",
    recommendedBrands: makeStandardParts("Logitech G733", {
      gel: [["Wicked Cushions", "WC FreeZe cooling gel G733 pads"], ["Soulwit", "Cooling gel fabric direct-fit pads"], ["Misodiko", "Cooling gel + mesh upgrade"]],
      foam: [["Geekria", "QuickFit sports mesh cushions"], ["Soulwit", "Breathable memory foam pads"], ["Defean", "Soft fabric replacement cushions"]],
      luxury: [["Wicked Cushions", "WC FreeZe dual-layer cooling hybrid"], ["Misodiko", "Velour-mesh soft gaming pads"], ["Soulwit", "Thick slow-rebound mesh pads"]],
      headband: [["Wicked Cushions", "Reversible elastic suspension strap G733"], ["Geekria", "Replacement comfort elastic band G733"], ["Soulwit", "Breathable knit suspension strap"]],
      cable: [["TNE", "Detachable replacement boom mic G733"], ["Geekria", "High-density foam mic windscreens"], ["UGREEN", "Braided USB-C charge cable"]],
      hardCase: [["Geekria", "UltraShell Large gaming headset shell"], ["LTGEM", "EVA hard case for Logitech G733"], ["co2CREA", "Hard shell travel case G733"]],
    }),
  },
  {
    id: "logitech-astro-a50",
    brand: "Logitech",
    model: "Astro A50 (Gen 4 / A50 X) & A40 TR",
    cluster: "gaming-headset-pads",
    guideSlug: "best-logitech-astro-a50-a40-mod-kit-ear-pads",
    installSlug: "how-to-replace-logitech-g935-astro-a50-ear-pads",
    mountType: "4-Post Magnetic Snap Plate",
    dimensionsMm: "Outer 102×86mm Rectangular · Depth 26mm",
    ancWarning: "Ensure Gen 4 / A50 X magnetic alignment posts match your headset generation; magnetic swap takes under 5 seconds.",
    recommendedBrands: makeStandardParts("Astro A50 Gen 4 A50 X", {
      gel: [["Wicked Cushions", "WC FreeZe magnetic cooling gel pads"], ["Soulwit", "Magnetic cooling gel cushions"], ["Defean", "Silky cooling gel magnetic pads"]],
      foam: [["Logitech G", "Official Astro A50 Mod Kit"], ["Wicked Cushions", "Stitched noise-isolating leatherette"], ["Soulwit", "Memory foam magnetic cushions"]],
      luxury: [["Wicked Cushions", "WC FreeZe sports-mesh + gel hybrid"], ["Logitech G", "Official Mod Kit + padded headband"], ["Defean", "Velour-hybrid magnetic cushions"]],
      headband: [["Wicked Cushions", "Replacement magnetic headband pad A50"], ["Geekria", "Clip-in padded headband bar A50"], ["Soulwit", "Comfort memory foam headband pad"]],
      cable: [["Astro Gaming", "Official A40 TR inline mute cord"], ["NewFantasia", "Braided inline mute cable A40"], ["Geekria", "Replacement boom mic windscreens"]],
      hardCase: [["Geekria", "UltraShell Large Astro travel case"], ["Casematix", "Crush-proof EVA case for Astro A50"], ["LTGEM", "Oversized gaming headset case"]],
    }),
  },

  // RAZER
  {
    id: "razer-blackshark-v2",
    brand: "Razer",
    model: "BlackShark V2 / V2 Pro (2020 & 2023) / V2 X",
    cluster: "gaming-headset-pads",
    guideSlug: "best-razer-blackshark-v2-pro-replacement-ear-pads",
    installSlug: "how-to-replace-razer-blackshark-v2-pro-ear-pads",
    mountType: "Thin Plastic Retaining Ring / Stretch Flange",
    dimensionsMm: "Outer 100×82mm · Inner 60×42mm · Depth 24mm",
    ancWarning: "Pry the inner retaining ring slowly with a nylon spudger—forcing the thin clips on BlackShark V2 Pro (2023) can snap tabs.",
    recommendedBrands: makeStandardParts("Razer BlackShark V2 Pro", {
      gel: [["Wicked Cushions", "WC FreeZe cooling gel BlackShark V2"], ["Misodiko", "Cooling gel sports-mesh cushions"], ["Soulwit", "Cooling gel upgraded gaming pads"]],
      foam: [["Geekria", "QuickFit FlowKnit-style memory foam"], ["Soulwit", "Soft protein leather isolation pads"], ["Defean", "Breathable mesh memory foam"]],
      luxury: [["Wicked Cushions", "WC FreeZe thick hybrid gel pads"], ["Misodiko", "Velour-fabric breathable cushions"], ["Defean", "Silky cooling fabric pads"]],
      headband: [["Geekria", "Zippered neoprene headband cover"], ["Wicked Cushions", "WC BandZ stretch protective sleeve"], ["Soulwit", "Memory foam zippered headband wrap"]],
      cable: [["Soulwit", "Detachable 3.5mm boom mic BlackShark"], ["Geekria", "Replacement foam mic windscreens"], ["UGREEN", "3.5mm PC TRRS-to-dual-TRS splitter"]],
      hardCase: [["Geekria", "UltraShell Large gaming headset case"], ["LTGEM", "Hard EVA case for BlackShark V2"], ["co2CREA", "Large crush-proof gaming case"]],
    }),
  },
  {
    id: "razer-kraken",
    brand: "Razer",
    model: "Kraken (2019 / TE / Ultimate / V3 / V3 Pro)",
    cluster: "gaming-headset-pads",
    guideSlug: "best-razer-kraken-2019-tournament-replacement-pads",
    installSlug: "how-to-replace-razer-kraken-ear-pads-round-vs-oval",
    mountType: "Oval Lip-Groove (2019/TE) vs Clip Ring (Kraken V3)",
    dimensionsMm: "Outer 104×90mm Oval · Inner 64×48mm · Depth 26mm",
    ancWarning: "Kraken 2019/TE uses an oval stretch flange, Kraken V3 uses snap clips, and older Kraken Pro V1 uses round twist-locks—verify before buying.",
    recommendedBrands: makeStandardParts("Razer Kraken", {
      gel: [["Wicked Cushions", "WC FreeZe cooling gel Kraken pads"], ["Soulwit", "Cooling gel oval replacement pads"], ["Misodiko", "Cooling gel sports-mesh cushions"]],
      foam: [["Soulwit", "Protein leather memory foam pads"], ["Geekria", "QuickFit cooling gel cushions"], ["Defean", "Soft slow-rebound memory foam"]],
      luxury: [["Wicked Cushions", "WC FreeZe thick stitched gel"], ["Misodiko", "Breathable velour-hybrid cushions"], ["Defean", "Silky fabric cooling pads"]],
      headband: [["Soulwit", "Zippered memory foam headband pad"], ["Geekria", "Hook-and-loop neoprene headband wrap"], ["Wicked Cushions", "WC BandZ headband protector"]],
      cable: [["Geekria", "Replacement boom mic foam covers"], ["UGREEN", "PC 3.5mm headset Y-splitter"], ["CableCreation", "Braided 3.5mm extension cord"]],
      hardCase: [["Geekria", "UltraShell Large Kraken EVA case"], ["LTGEM", "Oversized gaming headset travel shell"], ["Casematix", "Crush-proof gaming headset case"]],
    }),
  },

  // HYPERX
  {
    id: "hyperx-cloud-ii-iii-alpha",
    brand: "HyperX",
    model: "Cloud II / Cloud III / Cloud Alpha / Alpha Wireless",
    cluster: "gaming-headset-pads",
    guideSlug: "best-hyperx-cloud-ii-cloud-iii-alpha-ear-pads",
    installSlug: "how-to-replace-hyperx-cloud-ii-cloud-iii-alpha-ear-pads",
    mountType: "Classic Oval Lip-Groove Stretch Flange",
    dimensionsMm: "Outer 102×80mm · Inner 62×42mm · Depth 25mm",
    ancWarning: "Shared oval stretch flange across Cloud, Cloud II, Cloud III, and Cloud Alpha—use a credit card to tuck the last quarter of the lip smoothly.",
    recommendedBrands: makeStandardParts("HyperX Cloud II Cloud Alpha", {
      gel: [["Wicked Cushions", "WC FreeZe cooling gel + sports mesh"], ["Brainwavz", "ProStock cooling gel HyperX pads"], ["Soulwit", "Cooling gel upgraded cushions"]],
      foam: [["Wicked Cushions", "WC PadZ reinforced stitched PU"], ["Soulwit", "Soft memory foam protein leather"], ["Defean", "Plush slow-rebound oval pads"]],
      luxury: [["Brainwavz", "Genuine Sheepskin oval cushions"], ["Misodiko", "Breathable velour gaming cushions"], ["Brainwavz", "Oval Hybrid velour + PU pads"]],
      headband: [["Geekria", "Zippered neoprene cover HyperX Cloud"], ["Defean", "Stretch knit headband sleeve"], ["Wicked Cushions", "WC BandZ headband protector"]],
      cable: [["Geekria", "Detachable 3.5mm boom mic HyperX"], ["Soulwit", "Acoustic pop filter mic foam 5-pack"], ["UGREEN", "Braided 3.5mm TRRS-to-TRS splitter"]],
      hardCase: [["Geekria", "UltraShell Large HyperX travel case"], ["LTGEM", "Hard EVA case for HyperX Cloud"], ["co2CREA", "Large molded gaming case"]],
    }),
  },

  // CROSS-MARKET BENCHMARKS (AUDIO-TECHNICA, STEELSERIES, BEYERDYNAMIC)
  {
    id: "audio-technica-ath-m50x",
    brand: "Audio-Technica",
    model: "ATH-M50x / ATH-M40x / ATH-M50xBT2",
    cluster: "sennheiser-audiophile-pads",
    guideSlug: "best-audio-technica-ath-m50x-replacement-ear-pads",
    installSlug: "how-to-replace-ath-m50x-beyerdynamic-dt-770-ear-pads",
    mountType: "Oval Perimeter Lip-Groove Flange",
    dimensionsMm: "Outer 100×80mm · Inner 58×38mm · Depth 22–28mm",
    ancWarning: "Very thick universal pads widen ATH-M50x soundstage slightly; Wicked Cushions FreeZe and Brainwavz ProStock keep low-end punch balanced.",
    recommendedBrands: makeStandardParts("Audio-Technica ATH-M50x", {
      gel: [["Wicked Cushions", "WC FreeZe cooling gel ATH-M50x"], ["Soulwit", "Cooling gel studio cushions"], ["Misodiko", "Cooling fabric oval ear pads"]],
      foam: [["Brainwavz", "Oval Memory Foam studio pads"], ["Brainwavz", "ProStock angled OEM-profile pads"], ["Wicked Cushions", "WC PadZ extra-thick stitched PU"]],
      luxury: [["Dekoni Audio", "Elite Sheepskin ATH-M50x pads"], ["Brainwavz", "Genuine Sheepskin oval pads"], ["Dekoni Audio", "Choice Suede glasses-friendly pads"]],
      headband: [["Soulwit", "Zippered headband cover ATH-M50x"], ["Geekria", "Wool-knit snap headband wrap"], ["Dekoni Audio", "Nuggets crown relief pads"]],
      cable: [["NewFantasia", "2.5mm twist-lock short braided cord"], ["Geekria", "Apollo coiled 2.5mm locking cable"], ["Ablet", "2.5mm locking boom mic cable"]],
      hardCase: [["Geekria", "UltraShell folding case ATH-M50x"], ["co2CREA", "Hard EVA case for ATH-M50x"], ["LTGEM", "Compact folding studio travel case"]],
    }),
  },
  {
    id: "steelseries-arctis-nova-pro",
    brand: "SteelSeries",
    model: "Arctis Nova Pro Wireless / Arctis 7 / Pro",
    cluster: "gaming-headset-pads",
    guideSlug: "best-steelseries-arctis-nova-pro-wireless-ear-pads",
    installSlug: "how-to-fix-arctis-nova-pro-anc-nub-ear-pain",
    mountType: "Clip Adapter Plate (Nova Pro) vs Lip-Groove (Arctis 7/9)",
    dimensionsMm: "Outer 100×84mm · Depth 28mm (ANC Nub Clearance)",
    ancWarning: "Arctis Nova Pro Wireless requires thicker 28mm+ pads with integrated clip plates to eliminate pain from the internal ANC microphone nub.",
    recommendedBrands: makeStandardParts("SteelSeries Arctis Nova Pro", {
      gel: [["Wicked Cushions", "WC FreeZe extra-thick ANC nub clearance"], ["Soulwit", "Cooling gel clip-plate Nova Pro pads"], ["Defean", "Thick silky cooling gel pads"]],
      foam: [["Wicked Cushions", "WC StealthZ studio-tuned pads"], ["Soulwit", "Thick memory foam leatherette"], ["Brainwavz", "Cooling gel Arctis 7/Pro pads"]],
      luxury: [["Wicked Cushions", "WC FreeZe sports-mesh + gel hybrid"], ["Defean", "AirWeave-style breathable cushions"], ["Brainwavz", "Hybrid velour + PU Arctis pads"]],
      headband: [["Wicked Cushions", "Replacement ski-goggle suspension strap"], ["SteelSeries", "Official Comfort Headband Strap"], ["Geekria", "Elastic replacement headband band"]],
      cable: [["Geekria", "3.5mm braided SteelSeries aux cord"], ["Soulwit", "Foam mic windscreen 5-pack"], ["UGREEN", "Braided USB-C DAC cable"]],
      hardCase: [["Geekria", "UltraShell Large Arctis EVA case"], ["LTGEM", "Hard travel shell for Arctis Nova Pro"], ["co2CREA", "Molded gaming headset travel case"]],
    }),
  },
  {
    id: "beyerdynamic-dt-770-990",
    brand: "Beyerdynamic",
    model: "DT 770 Pro / DT 990 Pro / DT 1990 Pro",
    cluster: "sennheiser-audiophile-pads",
    guideSlug: "best-beyerdynamic-dt-770-dt-990-pro-ear-pads",
    installSlug: "how-to-replace-ath-m50x-beyerdynamic-dt-770-ear-pads",
    mountType: "100mm Round Lip-Groove w/ Installation Notch",
    dimensionsMm: "Outer 100mm Round · Inner 58mm · Depth 24mm",
    ancWarning: "DT 770 (closed) and DT 990 (open) use different foam acoustic densities—always match EDT 770V vs EDT 990V or Dekoni DT-series specs.",
    recommendedBrands: makeStandardParts("Beyerdynamic DT 770 Pro", {
      gel: [["Wicked Cushions", "WC FreeZe 100mm round cooling gel"], ["Soulwit", "Cooling gel round DT-series pads"], ["Misodiko", "Breathable cooling fabric 100mm pads"]],
      foam: [["Beyerdynamic", "Official EDT 770V / 990V Silver Velour"], ["Dekoni Audio", "Choice Leather sealed bass upgrade"], ["Brainwavz", "Round XL 110mm memory foam"]],
      luxury: [["Dekoni Audio", "Elite Velour reference audiophile pads"], ["Dekoni Audio", "Choice Suede ultra-soft studio pads"], ["Dekoni Audio", "Elite Sheepskin studio isolation"]],
      headband: [["Beyerdynamic", "Official Snap-On Button Headband Pad"], ["Geekria", "Wool-knit snap headband cover"], ["Dekoni Audio", "Nuggets crown relief pads"]],
      cable: [["UGREEN", "6.35mm-to-3.5mm gold studio adapter"], ["Geekria", "Screw-on 1/4-inch studio adapter"], ["CableCreation", "6.35mm coiled extension cable"]],
      hardCase: [["Slappa", "HardBody PRO studio headphone case"], ["co2CREA", "Hard EVA case for DT 770/990 Pro"], ["Geekria", "Shield XL round studio case"]],
    }),
  },
];

export const BRANDS_ORDER = [
  "Sony",
  "Bose",
  "Apple",
  "Beats",
  "JBL",
  "Sennheiser",
  "Logitech",
  "Razer",
  "HyperX",
  "Audio-Technica",
  "SteelSeries",
  "Beyerdynamic",
];
