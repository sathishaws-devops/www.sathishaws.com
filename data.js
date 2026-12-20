// `image`: drop a file in /public/images and set e.g. '/images/groundnut-oil.jpg' to replace the illustration.
export const OILS = [
  { name: 'Groundnut Oil', accent: '#E67E22', tone: '#E3B04B', desc: 'Mild, nutty oil for everyday frying and cooking.' },
  { name: 'Sesame Oil', accent: '#C0392B', tone: '#C9892F', desc: 'Rich, aromatic oil for tempering, cooking and traditional recipes.' },
  { name: 'Coconut Oil', accent: '#12997F', tone: '#F1E3B0', desc: 'Light, fragrant oil for cooking and traditional use.' },
  { name: 'Sunflower Oil', accent: '#C77700', tone: '#EFC94C', desc: 'Light, neutral oil suited to daily cooking.' },
  { name: 'Other Oils', accent: '#2F80ED', tone: '#B9A24A', desc: 'Ask us on WhatsApp about other oils currently available.' },
].map(o => ({ ...o, kind: 'oil', sizes: ['500 ml', '1 litre', '5 litres'], price: 'Price on request' }))
export const SEEDS = [
  { name: 'Groundnut Seeds', accent: '#D35400', tone: '#B98954', desc: 'Raw groundnuts, selected for extraction or home use.' },
  { name: 'Sesame Seeds', accent: '#D81B7A', tone: '#E8D9B0', desc: 'Raw sesame seeds, cleaned and ready to use.' },
  { name: 'Sunflower Seeds', accent: '#1E9E4A', tone: '#5A5147', desc: 'Raw sunflower seeds, carefully handled.' },
  { name: 'Other Seeds', accent: '#6C4DE0', tone: '#8C9A52', desc: 'Ask us on WhatsApp about other seeds in stock.' },
].map(s => ({ ...s, kind: 'seed', sizes: ['1 kg', '5 kg', '10 kg'], price: 'Price on request' }))
export const STEPS = [
  ['Raw Seed Selection', 'Seeds are chosen by hand for quality before anything else happens.'],
  ['Seed Cleaning', 'Dust, husk and stones are removed so only clean seed goes in.'],
  ['Oil Extraction', 'Clean seeds are pressed in the mill to bring out the oil.'],
  ['Filtering and Packaging', 'The oil is filtered, then packed in bottles and cans.'],
]
export const FEATURES = [
  ['Quality Products', 'We check what we sell, oils and seeds alike.'],
  ['Fresh Oil Extraction', 'Oil is extracted at our mill, not sourced ready-made.'],
  ['Carefully Selected Seeds', 'Good oil starts with good seed.'],
  ['Traditional Processing', 'A time-tested method with careful handling throughout.'],
  ['Customer-Friendly Service', 'Ask, order and get answers directly on WhatsApp.'],
]
export const GALLERY = ['Oil extraction machinery', 'Groundnut seeds', 'Freshly extracted oil', 'Oil bottles', 'Our oil mill']
