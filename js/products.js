const PRODUCTS = [
  { id: 1, name: "GE Logiq E9 Ultrasound Machine", brand: "GE Healthcare", model: "GE-LOGIQ-E9", category: "imaging", emoji: "🩻", grade: "A", price: 580000, oldPrice: 1100000, inStock: true, new: true, desc: "High-performance ultrasound with advanced imaging capabilities. Ideal for radiology, OB/GYN and cardiology departments." },
  { id: 2, name: "Philips IntelliVue MX450 Patient Monitor", brand: "Philips", model: "PHL-MX450", category: "monitoring", emoji: "🫀", grade: "A", price: 210000, oldPrice: 440000, inStock: true, new: false, desc: "ICU-grade patient monitor with multi-parameter monitoring including ECG, SpO2, NIBP and temperature." },
  { id: 3, name: "Siemens ADVIA 2120i Haematology Analyser", brand: "Siemens", model: "SIE-ADVIA-2120i", category: "laboratory", emoji: "🔬", grade: "B", price: 320000, oldPrice: 700000, inStock: true, new: false, desc: "Full CBC with differential. High throughput analyser for busy clinical laboratories." },
  { id: 4, name: "Dräger Evita XL Ventilator", brand: "Dräger", model: "DRG-EVITA-XL", category: "surgical", emoji: "💨", grade: "A", price: 490000, oldPrice: 980000, inStock: true, new: false, desc: "Intensive care ventilator with comprehensive ventilation modes for adult and paediatric patients." },
  { id: 5, name: "Mindray DC-70 Ultrasound System", brand: "Mindray", model: "MR-DC70", category: "imaging", emoji: "🩻", grade: "A", price: 420000, oldPrice: 850000, inStock: true, new: true, desc: "Premium diagnostic ultrasound with Zone Sonography Technology for detailed imaging." },
  { id: 6, name: "Spacelabs 91369 Holter Monitor", brand: "Spacelabs", model: "SL-91369", category: "monitoring", emoji: "❤️", grade: "A", price: 95000, oldPrice: 220000, inStock: true, new: false, desc: "Ambulatory ECG monitoring system for 24-48 hour cardiac rhythm analysis." },
  { id: 7, name: "Stryker System 7 Sagittal Saw", brand: "Stryker", model: "STR-SYS7-SAG", category: "surgical", emoji: "⚕️", grade: "A", price: 185000, oldPrice: 380000, inStock: false, new: false, desc: "Battery-powered surgical saw for orthopaedic procedures. Lightweight with variable speed control." },
  { id: 8, name: "Roche Cobas C311 Chemistry Analyser", brand: "Roche", model: "RO-COBAS-C311", category: "laboratory", emoji: "🧪", grade: "B", price: 275000, oldPrice: 600000, inStock: true, new: false, desc: "Automated clinical chemistry analyser. Supports 400+ tests/hr for busy biochemistry labs." },
];

function formatKES(n) {
  return 'KES ' + n.toLocaleString('en-KE');
}