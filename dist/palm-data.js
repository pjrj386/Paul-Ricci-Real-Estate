// Letter codes follow City of Palm Coast IT/GIS, Neighborhood Letter Sections, layer 27.
// Community names also cover the Palm Coast mailing area, including the barrier island.
(() => {
  const sections = [
    ['B',  'Indian Trails',      'Belle Terre Parkway Indian Trails Sports Complex'],
    ['BL', 'Woodlands',          'The Woodlands Blare Drive Old Kings Road'],
    ['C',  'Palm Harbor (C)',    'Country Club Cove Clubhouse Drive saltwater canals'],
    ['E',  'Cypress Knoll',      'Cypress Knolls Easthampton Boulevard golf'],
    ['F',  'Palm Harbor (F)',    'Florida Park Drive Forest Grove Drive'],
    ['K',  'Quail Hollow (K)',   'Karas Trail US 1'],
    ['L',  'Matanzas Woods',     'Matanzas Woods Parkway Lakeview Boulevard'],
    ['LL', 'Quail Hollow (LL)',  'Llama Trail Belle Terre Boulevard'],
    ['P1', 'Belle Terre',        'P section north P north Palm Coast Parkway'],
    ['P2', 'Pine Grove',         'P section south P south Royal Palms Parkway'],
    ['R',  'Lehigh Woods',       'Lehigh Trail Rymfire Drive Ralph Carter Park'],
    ['S',  'Seminole Woods (S)', 'Seminole Woods Boulevard Sesame Boulevard'],
    ['U',  'Seminole Woods (U)', 'Seminole Woods Boulevard Ulysses Trail'],
    ['W',  'Pine Lakes',         'Pine Lakes Parkway golf'],
    ['Z',  'Quail Hollow (Z)',   'Zollinger Place Belle Terre Boulevard']
  ].map(([code, name, aliases]) => ({
    code, name, group: code + ' section',
    aliases: 'Section ' + code + ' ' + code + '-section ' + aliases
  }));

  const groups = {
    'Palm Coast Park': [
      'Freedom at Sawmill Branch', 'Reverie at Palm Coast', 'Sawmill Branch',
      'Sawmill Creek', 'Somerset at Palm Coast Park'
    ],
    'Palm Coast': [
      'American Village', 'Country Club Harbor', 'Flagler Village',
      'Enclave at Seminole Palms', 'Grand Landings', 'Lakeview Estates', 'Matanzas Cove', 'Matanzas Lakes',
      'Palm Coast Park', 'Park Place', 'Resilience at Palm Coast', 'RiverGate',
      'Sabal Preserve', 'Sailboat Country', 'Seminole Palms', 'Seminole Trace', 'SummerTide',
      'The Conservatory at Hammock Beach', 'The Hammock at Palm Harbor',
      'Town Center', 'Whiteview Village'
    ],
    'Pine Lakes': ['Arlington', 'The Hamptons'],
    'Town Center': ['Coastal Gardens at Town Center', 'Retreat at Town Center'],
    'Colbert Lane': [
      'Colbert Landings', 'Grand Haven', 'Hidden Lakes', 'Marina del Palma',
      'Palm Coast Plantation'
    ],
    // https://grandhavenmhoa.com/Villages/Villages.htm
    'Grand Haven': [
      'Bluffs', 'Creekside', 'East Lake', 'Fairways Edge', 'Front Street', 'Grand Vista',
      'Heritage Oaks', 'Hidden Lake', 'Lake Haven', 'Lakeside', 'Linkside', 'Marsh Crossing',
      'North Park', 'North Park Estates', 'Osprey Lakes', 'Pine Harbor', 'Reserve', 'River Club',
      'Rivers Edge', 'Riverview', 'Riverwalk', 'South Park', 'Southridge', 'The Crossings',
      'Village Oaks', 'Wild Oaks'
    ].map(village => village + ' at Grand Haven'),
    'Palm Coast area': [
      'Artesia', 'Bon Terra Estates', 'The Sanctuary', 'Tidelands', 'Toscana'
    ],
    'Palm Coast condos': [
      'Arbor Trace', 'Bella Harbor', 'Canopy Walk', 'European Village', 'Fairways',
      'Harbor Side Village', 'Lake Forest', 'Marina Cove', 'Palm Coast Resort',
      'Pine Lakes Villas', 'Shangri-La', 'The Palm Club', 'Waterside', 'Woodhaven'
    ],
    'The Hammock & A1A': [
      'Armand Beach', 'Beach Haven', 'Cinnamon Grove Village',
      'Hammock Beach', 'Hammock Dunes', 'Island Estates', 'Johnson Beach',
      'Marineland Acres', 'Matanzas Shores', 'Ocean Hammock', 'Sea Colony',
      'The Hammock', 'Yacht Harbor Village'
    ],
    'Matanzas Shores': ['Las Brisas', 'Las Casitas', 'Los Lagos', 'Surf Club'],
    'Ocean Hammock': [
      'Blue Heron Pointe', 'Cinnamon Beach', 'Cypress Hammock', 'Las Palmas Way',
      'Northshore Estates', 'Ocean Breeze', 'Ocean Crest', 'Ocean Pointe Estates',
      'Ocean Reserve Estates', 'Ocean Ridge', 'Ocean Walk', 'Osprey Cove', 'Sandpiper Pointe'
    ],
    'Hammock Beach': ['Hammock Beach Club', 'Ocean Towers at Hammock Beach', 'Villas at Hammock Beach'],
    // https://hammockdunes.com/neighborhood-info.html
    'Hammock Dunes': [
      'Cambria', 'Carino La Mer', 'Casa Bella', 'Del Mar', 'Di Capri', 'Granada Estates',
      'Grande Mer', 'La Costa', 'La Grande Provence', 'Le Jardin', 'Marbella', 'Monterrey',
      'Montilla', 'Oasis at Hammock Dunes', 'Ocean Estates', 'Playa del Sur',
      'Portofino', 'Savona', 'Tuscany', 'Viscaya'
    ]
  };
  const communities = Object.entries(groups).flatMap(([group, names]) =>
    names.map(name => ({ name, group, aliases: '' }))
  );
  window.palmAreas = sections.concat(communities.sort((a, b) => a.name.localeCompare(b.name)));
})();
