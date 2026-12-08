// All photography lives here so it can be swapped in one place.
// To use local files instead, drop them in /public/images and replace a URL with e.g. '/images/hero.jpg'.
const u = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  // Page heroes
  hero: u('photo-1486406146926-c627a92ad1ab', 2200), // glass corporate tower
  aboutHero: u('photo-1497366216548-37526070297c', 2000), // modern office
  servicesHero: u('photo-1454165804606-c3d57bc86b40', 2000), // desk with reports
  industriesHero: u('photo-1565008447742-97f6f38c985c', 2000), // industrial floor
  insightsHero: u('photo-1611974789855-9c2a0a7236a3', 2000), // market charts
  contactHero: u('photo-1521791136064-7986c2920216', 2000), // handshake
  legalHero: u('photo-1450101499163-c8848c66ca85', 2000), // signing documents

  // Sections
  aboutMain: u('photo-1600880292203-757bb62b4baf', 1200), // team meeting
  aboutSmall: u('photo-1554224155-6726b3ff858f', 800), // calculator & ledger
  whyUs: u('photo-1556761175-5973dc0f32e7', 1200), // client meeting
  statsBg: u('photo-1507679799987-c73779587ccf', 1600), // professional in suit
  ctaBg: u('photo-1497366811353-6870744d04b2', 1600), // office interior
  founderStudy: u('photo-1507679799987-c73779587ccf', 1200), // professional in suit

  // Services
  audit: u('photo-1454165804606-c3d57bc86b40', 1400),
  taxation: u('photo-1554224155-6726b3ff858f', 1400),
  gst: u('photo-1450101499163-c8848c66ca85', 1400),
  incomeTax: u('photo-1554224154-26032ffc0d07', 1400),
  accounting: u('photo-1460925895917-afdab827c52f', 1400),
  planning: u('photo-1611974789855-9c2a0a7236a3', 1400),
  registration: u('photo-1521791136064-7986c2920216', 1400),
  incorporation: u('photo-1486406146926-c627a92ad1ab', 1400),
  compliance: u('photo-1507679799987-c73779587ccf', 1400),
  startup: u('photo-1559136555-9303baea8ebd', 1400),
  risk: u('photo-1551288049-bebda4e38f71', 1400),
  diligence: u('photo-1579532537598-459ecdaf39cc', 1400),

  // Industries
  indStartups: u('photo-1522071820081-009f0129c71c', 1200),
  indCorporate: u('photo-1497366216548-37526070297c', 1200),
  indManufacturing: u('photo-1565008447742-97f6f38c985c', 1200),
  indRealEstate: u('photo-1560518883-ce09059eeffa', 1200),
  indHospitality: u('photo-1566073771259-6a8506099945', 1200),
  indRetail: u('photo-1441986300917-64674bd600d8', 1200),
  indHealthcare: u('photo-1576091160399-112ba8d25d1d', 1200),
  indSme: u('photo-1556761175-5973dc0f32e7', 1200),

  // People (stock portraits: replace with your team's photos)
  founder: u('photo-1560250097-0b93528c311a', 900),
  team1: u('photo-1573496359142-b8d87734a5a2', 700),
  team2: u('photo-1519085360753-af0119f7cbe7', 700),
  team3: u('photo-1580489944761-15a19d654956', 700),
  team4: u('photo-1472099645785-5658abf4ff4e', 700),

  // Articles
  post1: u('photo-1450101499163-c8848c66ca85', 1400),
  post2: u('photo-1554224155-6726b3ff858f', 1400),
  post3: u('photo-1559136555-9303baea8ebd', 1400),
  post4: u('photo-1579532537598-459ecdaf39cc', 1400),
  post5: u('photo-1460925895917-afdab827c52f', 1400),
  post6: u('photo-1454165804606-c3d57bc86b40', 1400),
};
