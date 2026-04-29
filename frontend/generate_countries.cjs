const fs = require('fs');

const aqiData = {
  "IND": 160, "CHN": 110, "USA": 45, "BRA": 55, "RUS": 40, "CAN": 30, "AUS": 25, "ZAF": 65,
  "NGA": 80, "EGY": 95, "SAU": 85, "IRN": 120, "PAK": 155, "BGD": 165, "MEX": 70, "GBR": 35,
  "FRA": 40, "DEU": 45, "ITA": 50, "ESP": 40, "TUR": 75, "IDN": 105, "JPN": 45, "KOR": 65,
  "ARG": 35, "COL": 40, "PER": 55, "VEN": 50, "CHL": 65, "VNM": 95, "THA": 85, "MYS": 60,
  "PHL": 70, "MMR": 90, "KAZ": 65, "UZB": 75, "UKR": 50, "POL": 60, "ZWE": 45, "KEN": 55,
  "DZA": 65, "MAR": 55, "SDN": 70, "IRQ": 95, "SYR": 85, "YEM": 65, "AFG": 100, "NPL": 130,
  "LKA": 60, "ARE": 85, "KWT": 90, "QAT": 85, "OMN": 75, "ZMB": 40, "AGO": 50, "COD": 65,
  "TZA": 45, "UGA": 55, "GHA": 70, "CIV": 75, "CMR": 65, "SEN": 80, "MLI": 90, "NER": 85,
  "TCD": 90, "ETH": 65, "SOM": 75, "MDG": 40, "MOZ": 45, "MWI": 35, "BWA": 30, "NAM": 25,
  "SWE": 20, "NOR": 25, "FIN": 20, "DNK": 25, "ISL": 15, "IRL": 25, "PRT": 30, "GRC": 45,
  "CZE": 50, "HUN": 55, "ROU": 50, "BGR": 60, "SRB": 65, "HRV": 45, "SVK": 45, "AUT": 35,
  "CHE": 30, "BEL": 40, "NLD": 40, "CUB": 35, "HTI": 55, "DOM": 45, "JAM": 40, "TTO": 45,
  "CRI": 30, "PAN": 35, "GTM": 50, "HND": 45, "SLV": 55, "NIC": 40, "BOL": 45, "PRY": 35,
  "URY": 25, "NZL": 20, "PNG": 35, "FJI": 25, "SLB": 20, "VUT": 20, "NCL": 25, "PYF": 20
};

fs.writeFileSync('./public/countries_aqi.json', JSON.stringify(aqiData, null, 2));
console.log('Created countries_aqi.json with ' + Object.keys(aqiData).length + ' countries');
