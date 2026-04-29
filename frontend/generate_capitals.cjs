const fs = require('fs');

async function fetchCapitals() {
  const res = await fetch('https://restcountries.com/v3.1/all?fields=cca3,capital,latlng,capitalInfo,name');
  const data = await res.json();
  const capitals = {};
  
  data.forEach(c => {
    if (c.cca3 && c.capital && c.capital.length > 0 && c.capitalInfo && c.capitalInfo.latlng) {
      capitals[c.cca3] = {
        name: c.capital[0],
        state: c.name.common,
        lat: c.capitalInfo.latlng[0],
        lon: c.capitalInfo.latlng[1]
      };
    }
  });

  fs.writeFileSync('./public/country_capitals.json', JSON.stringify(capitals, null, 2));
  console.log('Created country_capitals.json with ' + Object.keys(capitals).length + ' capitals');
}

fetchCapitals().catch(console.error);
