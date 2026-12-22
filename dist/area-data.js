'use strict';
(() => {
  // These are search areas, not jurisdiction or subdivision boundary records.
  // Keep related villages together and consolidate numbered plat phases.
  const group = (group, names) => names.map(name => ({ name, group }));
  window.coastalAreas = {
    flagler: [
      ...group('Beachside', [
        'Downtown Flagler Beach', 'North Flagler Beach', 'South Flagler Beach',
        'Atlanta Beach', 'Fuquay', 'George Moody', 'Ocean Palm', 'Silver Lake'
      ]),
      ...group('Intracoastal & canals', [
        'Cedar Island', 'Flagler Harbor', 'Morningside', 'Palm Island', 'Venice Park'
      ]),
      ...group('Condos & villas', [
        'Aliki Gold Coast', 'Bridgewater at Flagler Beach', 'Marina Bay', 'Ocean Beach Club',
        'Ocean Marina', 'Ocean Palm Villas', 'Ocean View Manor', 'South Beach', 'The Nautilus'
      ]),
      ...group('Mainland', [
        'Beach Park Village', 'Bulow Woods', 'Fairchild Oaks', 'Flagler Beach Polo Club',
        'Reserve East', 'Seaside Landings', 'Sugar Mill Plantation', 'Veranda Bay'
      ]),
      ...group('Nearby · Flagler County', ['Eagle Lakes', 'Painters Hill', 'Painters Walk']),
      ...group('Nearby · Beverly Beach', [
        'Beverly Beach', 'Osprey Point', 'Shelter Cove', 'Sunset Inlet', 'Surfside Estates'
      ])
    ],
    ormond: [
      ...group('Beachside', [
        'John Anderson Drive', 'Alden Shores', 'Ann Rustin Estates', 'Banyan Estates', 'Bellewood',
        'Bosarvey Estates', 'Cupola at Oceanside', 'Ellinor Village', 'Lauderdale Manor',
        'Ocean Village Villas', 'Oceanside Country Club', 'Ormond Heritage', 'Ormond Shores', 'Ortona Park',
        'Pinecrest Estates', 'Tanglewood', 'Triton Beach'
      ]),
      ...group('Mainland · 32174', [
        'Downtown Ormond Beach', 'Allanwood', 'Arroyo Oaks', 'Aston Park', 'Brooke Station',
        'Brookwood', 'Cameo Point', 'Capri Manor', 'Carrollwood', 'Charleston Square',
        'Cherrywood', 'Doehead Estates', 'Donald Heights', 'Fair Oaks', 'Fox Hollow',
        'Hammock Trace', 'Hickory Village', 'Hidden Hills', 'Il Villaggio', 'Indian Springs',
        'Kings Crossing', 'Lakebridge', 'Lake Walden Cove', 'Laurel Oaks', 'Liberia',
        'Lost Creek', 'Mallards Reach', 'Misner’s Branch', 'Moss Point', 'Oak Brook',
        'Ormond Forest Hills', 'Ormond Heights', 'Ormond Terrace', 'Park Place', 'Park Ridge',
        'Pine Creek Estates', 'Pine Hills', 'Reflections Village', 'Rio Vista Gardens',
        'Sailors Row', 'Sawtooth', 'Southern Pines', 'Southern Trace', 'Spring Meadows',
        'Stratford Place', 'Talaquah', 'Tidewater', 'Tuscany', 'Twin River Estates',
        'Wildwood Villas', 'Winding Woods', 'Woodmere'
      ]),
      ...group('The Trails & Tomoka', [
        'The Trails', 'Arrowhead Village', 'Cherokee Trails', 'Trails North Forty',
        'Trails South Forty', 'Tomoka Oaks', 'Baymeadows at Tomoka Oaks',
        'Escondido at Tomoka', 'Tomoka Oaks Country Club Estates', 'Tomoka Park'
      ]),
      ...group('North mainland', [
        'Archer’s Mill', 'Bradford Lakes', 'Bradford Park', 'Fountain View', 'Gardens at Addison Oaks',
        'National Gardens', 'Northbrook', 'Oak Forest', 'Ormond Grande', 'Ormond Lakes',
        'Lakes of Pine Run', 'Pineland', 'Pine Run', 'Plantation Oaks of Ormond Beach', 'Ridgehaven', 'River Oaks'
      ]),
      ...group('West Ormond', [
        'Breakaway Trails', 'Broadwater', 'Carriage Creek at Breakaway Trails', 'Chelsea Place',
        'Coquina Point', 'Creekside Preserve', 'Ormond Green', 'Pine Trails', 'Riverbend Acres',
        'Saddlers Run', 'Tattersall at Tymber Creek', 'Tymber Creek', 'Tymber Crossings'
      ]),
      ...group('Hunters Ridge · Volusia', [
        'Hunters Ridge', 'Briargate', 'Chelsford Heights', 'Deer Creek',
        'Forest Quest', 'Shadow Crossings', 'Westland Village'
      ]),
      ...group('Hunters Ridge · Flagler', [
        'Ashford Lakes Estates', 'Huntington Green', 'Huntington Villas', 'Huntington Woods',
        'Ormond Station', 'Gardenside at Ormond Station', 'Groveside at Ormond Station',
        'Sunside at Ormond Station', 'Woodside at Ormond Station'
      ]),
      ...group('Nearby · Ormond-by-the-Sea', [
        'Ormond-by-the-Sea', 'Avalon by the Sea', 'Bailey by the Sea', 'Beachview Cove',
        'Beau Rivage Shores', 'Brendale Heights', 'Capistrano by the Sea', 'Holland by the Sea',
        'Imperial Heights', 'Kingston Park', 'Neptune', 'O’Byrne’s Halifax Shores', 'Oakdale Park',
        'Oakview Heights', 'Ocean Breeze', 'Ocean Grove', 'Ormond Beach Manors',
        'Ormond Beach Plaza', 'Ormond Ocean Gardens', 'Ormond Oceanside Estates',
        'Raymonde Shores', 'River Breeze Estates', 'Rivocean', 'Sandpiper Forest', 'Seabreeze Shores',
        'Seabridge', 'Seaside Homes', 'Spanish Waters', 'Sunny Shores', 'Verona Oceanside'
      ]),
      ...group('Nearby · Volusia County', [
        'Country Acres', 'Plantation Pines', 'Tomoka Estates', 'Tomoka View Estates', 'Wexford Reserve'
      ]),
      ...group('Nearby · Halifax Plantation', [
        'Halifax Plantation', 'Bulow Creek Preserve', 'Halifax Plantation Villas', 'Scottsmoor',
        'The Estates at Halifax Plantation', 'Waterstone at Halifax Plantation'
      ]),
      ...group('Nearby · Plantation Bay', [
        'Plantation Bay', 'Prestwick Estates', 'Westlake at Plantation Bay'
      ]),
      ...group('Nearby · Flagler County', ['Eagle Rock Estates', 'Smokerise', 'Wexford Cove']),
      ...group('Coastal condos · 32176', [
        'Aliki Atrium', 'Aquarius Oceanfront', 'Atlantic 22', 'Capriana', 'Corinthian Villas',
        'Fairwind Shores', 'Gemini', 'Indies House', 'Kingston Shores', 'Leeward Winds',
        'Madeira Villa', 'Ocean House', 'Ocean Shores', 'Ocean Watch', 'Ormond Breakers',
        'Ormond Beach Surfside Club', 'Regency Plaza', 'Seabridge North', 'Seascape',
        'Seawinds', 'Starboard Light', 'The Ormondy', 'The Van Lee', 'Tidesfall', 'Windemere Shores'
      ])
    ],
    bunnell: [
      ...group('Bunnell', [
        'Downtown Bunnell', 'Grand Reserve', 'The Links at Grand Reserve', 'Palm Pointe'
      ]),
      ...group('Bunnell area · 32110', [
        'Bimini Gardens', 'Bratcher Estates', 'Colony Park', 'Keystone Heights', 'Sweetwater',
        'The Reserve at Plantation Bay'
      ]),
      ...group('Nearby · Flagler County', [
        'Daytona North (Mondex)', 'Bimini', 'Cody’s Corner', 'Dupont', 'Favoretta', 'Korona',
        'St. Johns Park'
      ])
    ],
    augustine: [
      ...group('Historic center', [
        'Historic Downtown', 'Abbott Tract', 'Flagler Model Land', 'Lincolnville',
        'Old City South', 'Spanish Quarter', 'Uptown'
      ]),
      ...group('North City', [
        'Fort Mose Gardens', 'Greater Fullerwood', 'Magnolia', 'Nelmar Terrace'
      ]),
      ...group('West of downtown', ['Oyster Creek', 'Ravenswood', 'San Sebastian', 'West Augustine']),
      ...group('Anastasia Island', [
        'North Davis Shores', 'South Davis Shores', 'Lighthouse Park', 'Anastasia Lakes', 'Pelican Reef'
      ]),
      ...group('Nearby · Island & beaches', [
        'St. Augustine Beach', 'Anastasia Dunes', 'Anastasia Hills', 'Biera Mar', 'Butler Beach',
        'Crescent Beach', 'Island Hammock', 'Magnolia Dunes', 'Marsh Creek', 'Ocean Palms',
        'Sea Colony', 'SeaGrove', 'Vilano Beach'
      ]),
      ...group('Nearby · South of town', [
        'St. Augustine Shores', 'St. Augustine South', 'Moultrie', 'Sabal Estates', 'Treaty Oaks', 'Villages of Valencia'
      ]),
      ...group('US 1 north & nearby', ['Madeira', 'Las Calinas', 'Palencia', 'Sebastian Oaks']),
      ...group('SR 16 & nearby', [
        'Grand Oaks', 'Heritage Park', 'San Salito', 'Sebastian Cove', 'Windward Ranch'
      ]),
      ...group('Nearby · St. Johns County', [
        'World Golf Village', 'Bannon Lakes', 'Heritage Landing', 'King and Bear', 'Markland',
        'Murabella', 'Parkside at Shearwater', 'Samara Lakes', 'Shearwater', 'SilverLeaf', 'TrailMark'
      ])
    ],
    daytona: [
      ...group('Beachside', [
        'Boardwalk area', 'Bellair', 'East Daytona', 'Main Street', 'Ortona Park',
        'Rogers Seabreeze', 'Seabreeze Historic District', 'South Atlantic', 'Surfside Village'
      ]),
      ...group('Downtown & Midtown', [
        'Downtown Daytona Beach', 'Historic Beach Street', 'Midtown', 'Caroline Village',
        'Marina District', 'Palmetto Park', 'South Beach Street'
      ]),
      ...group('Mainland', [
        'Biltmore Heights', 'Country Club Harbor', 'Daytona Gardens', 'Daytona Highlands',
        'Fairlawn', 'Fairway Estates', 'Georgetowne', 'Kingston', 'Kingston Hills',
        'Pelican Bay', 'Sunset Pines', 'Tuscany Woods'
      ]),
      ...group('Speedway & west Daytona', ['Grande Champion', 'Indigo Lakes', 'Indigo Woods']),
      ...group('LPGA Boulevard', [
        'LPGA International', 'Bayberry Lakes', 'Eagle Crest', 'Grand Preserve',
        'Ironwood', 'Latitude Margaritaville', 'Legends Preserve', 'Lionspaw', 'Mosaic', 'Preserve at LPGA'
      ]),
      ...group('Nearby cities', ['Daytona Beach Shores', 'Holly Hill', 'South Daytona'])
    ]
  };

  const flaglerMaps = { label: 'Flagler County maps', url: 'https://www.flaglercounty.gov/County-Services/Geographic-Information-Systems' };
  window.areaSources = {
    flagler: [
      { label: 'Flagler Beach subdivision map', url: 'https://www.cityofflaglerbeach.com/DocumentCenter/View/1537' },
      flaglerMaps
    ],
    ormond: [
      { label: 'Ormond Beach maps', url: 'https://www.ormondbeach.org/251/Zoning-Districts-Maps' },
      { label: 'City development projects', url: 'https://www.ormondbeach.org/247/Development-Projects' },
      { label: 'Volusia County maps', url: 'https://www.volusia.org/services/financial-and-administrative-services/finance-department/information-technology/geographic-information-services/interactive-mapping/' }
    ],
    bunnell: [flaglerMaps],
    augustine: [
      { label: 'City neighborhood maps', url: 'https://www.citystaug.com/208/Neighborhood-Zoning-Workbooks' },
      { label: 'St. Augustine area guide', url: 'https://www.visitstaugustine.com/regions/all' }
    ],
    daytona: [
      { label: 'Daytona Beach maps', url: 'https://www.daytonabeach.gov/277/Maps' },
      { label: 'Daytona Beach districts', url: 'https://www.daytonabeach.com/things-to-do/districts/' }
    ]
  };
})();
