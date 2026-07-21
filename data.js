export const WIRE_RANGES = [
  {
    color: "Yellow",
    minMm2: 0.1,
    maxMm2: 0.4,
    awg: "26-22",
    maxCurrentA: 9,
    notes: "Small-gauge insulated range."
  },
  { color: "Red", minMm2: 0.25, maxMm2: 1.65, awg: "20", maxCurrentA: 12, notes: "-" },
  { color: "Blue", minMm2: 1.04, maxMm2: 2.63, awg: "18", maxCurrentA: 17, notes: "-" },
  { color: "Black", minMm2: 2.63, maxMm2: 4.6, awg: "16", maxCurrentA: 19, notes: "-" },
  { color: "Black", minMm2: 2.63, maxMm2: 4.6, awg: "14", maxCurrentA: 27, notes: "-" },
  { color: "Yellow", minMm2: 2.63, maxMm2: 6.64, awg: "12", maxCurrentA: 37, notes: "-" },
  { color: "Yellow", minMm2: 2.63, maxMm2: 6.64, awg: "10", maxCurrentA: 48, notes: "-" },
  { color: "Red", minMm2: 6.64, maxMm2: 10.52, awg: "8", maxCurrentA: 62, notes: "-" },
  { color: "Blue", minMm2: 10.52, maxMm2: 16.78, awg: "6", maxCurrentA: 88, notes: "-" },
  { color: "Yellow", minMm2: 16.78, maxMm2: 26.66, awg: "4", maxCurrentA: 115, notes: "-" },
  { color: "Red", minMm2: 26.66, maxMm2: 42.42, awg: "2", maxCurrentA: 160, notes: "-" },
  {
    color: "Blue",
    minMm2: 42.42,
    maxMm2: 60.57,
    awg: "1/0",
    maxCurrentA: 215,
    notes: "Largest stable range retained in the main table."
  }
];

export const STUD_SIZES = [
  { studInch: "#2", studMm: 2.0, holeMm: 2.2, holeInch: ".087" },
  { studInch: "#3", studMm: 2.5, holeMm: 2.7, holeInch: ".106" },
  { studInch: "#4", studMm: 3.0, holeMm: 3.2, holeInch: ".126" },
  { studInch: "#6", studMm: 3.5, holeMm: 3.7, holeInch: ".146" },
  { studInch: "#8", studMm: 4.0, holeMm: 4.3, holeInch: ".169" },
  { studInch: "#10", studMm: 5.0, holeMm: 5.3, holeInch: ".209" },
  { studInch: "1/4\"", studMm: 6.0, holeMm: 6.4, holeInch: ".252" },
  { studInch: "5/16\"", studMm: 8.0, holeMm: 8.4, holeInch: ".331" },
  { studInch: "3/8\"", studMm: 10.0, holeMm: 10.5, holeInch: ".413" },
  { studInch: "7/16\"", studMm: 11.0, holeMm: 11.5, holeInch: ".453" },
  { studInch: "1/2\"", studMm: 12.0, holeMm: 13.0, holeInch: ".512" },
  { studInch: "9/16\"", studMm: 14.0, holeMm: 15.0, holeInch: ".591" },
  { studInch: "5/8\"", studMm: 16.0, holeMm: 17.0, holeInch: ".669" },
  { studInch: "11/16\"", studMm: 18.0, holeMm: 19.0, holeInch: ".748" },
  { studInch: "3/4\"", studMm: 20.0, holeMm: 21.0, holeInch: ".827" },
  { studInch: "7/8\"", studMm: 22.0, holeMm: 23.0, holeInch: ".906" },
  { studInch: "15/16\"", studMm: 24.0, holeMm: 25.0, holeInch: ".984" }
];

export const TERMINAL_TYPES = [
  { terminalType: "Ring Terminals", code: "R", insulationCodeRef: "NYD", wireSizeRef: "1.25", sizeRef: "-", tongueWidthRef: "3.7" },
  { terminalType: "Spade Terminals", code: "S", insulationCodeRef: "D", wireSizeRef: "2", sizeRef: "-", tongueWidthRef: "4" },
  { terminalType: "Locking Spade Terminals", code: "LS", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Flange Spade Terminals", code: "FS", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Hook Terminals", code: "H", insulationCodeRef: "NY", wireSizeRef: "5.5", sizeRef: "-", tongueWidthRef: "5" },
  { terminalType: "Blade Terminals", code: "DB", insulationCodeRef: "E", wireSizeRef: "0.2", sizeRef: "-", tongueWidthRef: "6" },
  { terminalType: "Lipped Blade Terminals", code: "LB", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Pin Terminals", code: "PT", insulationCodeRef: "V", wireSizeRef: "1.25", sizeRef: "-", tongueWidthRef: "10" },
  { terminalType: "Flag Terminals", code: "FG", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "DIN-Ring Terminals", code: "DR", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "DIN-Spade Terminals", code: "DS", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Female Disconnects", code: "FD", insulationCodeRef: "NYD", wireSizeRef: "5.5", sizeRef: "250", tongueWidthRef: "-" },
  { terminalType: "Male Disconnects", code: "MD", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Female Disconnects - Fully Insulated", code: "FDF", insulationCodeRef: "NYD", wireSizeRef: "2", sizeRef: "250", tongueWidthRef: "-" },
  { terminalType: "Flag Female Disconnects", code: "FLD", insulationCodeRef: "NYD", wireSizeRef: "1.25", sizeRef: "250", tongueWidthRef: "-" },
  { terminalType: "Piggy Back Disconnects", code: "PBD", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Female Receptacle Disconnects", code: "FR", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Male Bullet Disconnects", code: "MP", insulationCodeRef: "-", wireSizeRef: "-", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Closed End Connectors", code: "CE", insulationCodeRef: "-", wireSizeRef: "1.25", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Butt Connectors", code: "B", insulationCodeRef: "V", wireSizeRef: "2", sizeRef: "-", tongueWidthRef: "-" },
  { terminalType: "Cord End Terminals", code: "E", insulationCodeRef: "-", wireSizeRef: "75", sizeRef: "12", tongueWidthRef: "-" },
  { terminalType: "Double Line Cord End Terminals", code: "TE", insulationCodeRef: "-", wireSizeRef: "10", sizeRef: "08", tongueWidthRef: "-" }
];

export const INSULATION_TYPES = [
  {
    crimpType: "Nylon Insulated - Single Crimp",
    code: "NY",
    material: "Nylon",
    temperatureRating: "105 C",
    note: "Higher temperature resistance and improved durability for general applications."
  },
  {
    crimpType: "Vinyl Insulated - Double Crimp",
    code: "D",
    material: "Vinyl",
    temperatureRating: "75 C",
    note: "Enhanced insulation and mechanical support for secure crimping."
  },
  {
    crimpType: "Vinyl Insulated - Single Crimp",
    code: "V",
    material: "Vinyl",
    temperatureRating: "75 C",
    note: "Standard insulation for general-purpose electrical connections."
  },
  {
    crimpType: "Non-Insulated with Brazed Seam",
    code: "NB",
    material: "None",
    temperatureRating: "-",
    note: "For direct metal contact and high-strength mechanical performance."
  },
  {
    crimpType: "Non-Insulated - Butted Seam",
    code: "N",
    material: "None",
    temperatureRating: "-",
    note: "Basic non-insulated structure for cost-sensitive applications."
  },
  {
    crimpType: "PVC Insulated with Easy Entry Sleeve",
    code: "VE",
    material: "PVC",
    temperatureRating: "-",
    note: "Simplifies wire insertion during crimping."
  },
  {
    crimpType: "PC Insulated - Double Crimp",
    code: "FD",
    material: "PC",
    temperatureRating: "-",
    note: "Improved rigidity and structural support for demanding applications."
  },
  {
    crimpType: "Nylon Insulated - Double Crimp",
    code: "NYD",
    material: "Nylon",
    temperatureRating: "-",
    note: "Nylon sleeve with reinforced double-crimp retention for stable connections."
  }
];

export const EXAMPLES = {
  wire: ["AWG 10", "8 mm2", "1/0", "2.63 mm2"],
  stud: ["#10", "M6", "1/4\"", "10.5 mm hole"],
  type: ["ring", "FD", "spade", "butt"],
  insulation: ["NYD", "vinyl", "D", "nylon"]
};
