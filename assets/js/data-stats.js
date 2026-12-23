/* OceanEdu MY — data visualisation datasets (educational, indicative figures) */
window.OE_STATS = {
  composition: {
    id: 'chart-composition',
    type: 'doughnut',
    title: 'What is littering Malaysian beaches?',
    subtitle: 'Composition of marine debris recorded on Malaysian beaches (indicative share by item type)',
    source: 'Adapted from Maritime Institute (2021) survey findings; Department of Environment Malaysia (2022). Shares rounded and indicative for educational use.',
    labels: ['Plastic bottles', 'Food packaging & wrappers', 'Fishing gear & ropes', 'Cigarette butts', 'Plastic bags', 'Other items'],
    values: [30, 24, 16, 10, 9, 11],
    colors: ['#0b7aa5', '#0fb5a6', '#3fe0d0', '#ffd166', '#ff7a59', '#b9c9d4'],
    notes: [
      'Plastic bottles are the single most common item recorded on Malaysian beaches. One reusable bottle can keep hundreds of them out of the waste stream each year.',
      'Food packaging and wrappers — the takeaway meal you finished in ten minutes — are the second biggest group.',
      'Fishing gear and ropes become “ghost gear” when lost at sea and keep trapping marine animals for decades.',
      'Cigarette butts are small but everywhere: their filters are made of plastic and take years to break down.',
      'Plastic bags are light enough to be blown out of bins and drains, and turtles can mistake them for jellyfish.',
      'The “other” group includes glass, metal, paper, rubber and textiles — litter is not only a plastic problem.'
    ]
  },
  trend: {
    id: 'chart-trend',
    type: 'line',
    title: 'The ocean is receiving more, not less',
    subtitle: 'Annual plastic waste entering the ocean worldwide, million tonnes per year (2016 estimate and business-as-usual projection)',
    source: 'UNEP (2021): ~11 Mt in 2016, projected to reach 29 Mt by 2040 under business as usual. Intermediate years are interpolated for visualisation.',
    labels: ['2016', '2022', '2028', '2034', '2040'],
    values: [11, 15.1, 19.3, 23.9, 29],
    notes: [
      'In 2016, about 11 million tonnes of plastic entered the ocean — the equivalent of a rubbish truck tipping a load every minute.',
      'Without action, this could rise to about 15 million tonnes a year by the early 2020s.',
      'Midway toward 2040, the business-as-usual projection is close to 19–20 million tonnes annually.',
      'By the mid-2030s the projection climbs toward 24 million tonnes a year — almost twice the 2016 level.',
      'UNEP warns that the amount of plastic entering the ocean could reach 29 million tonnes a year by 2040 unless systemic changes happen.'
    ]
  },
  sources: {
    id: 'chart-sources',
    type: 'hbar',
    title: 'Where does beach litter come from?',
    subtitle: 'Main contributing sources of marine litter in Malaysia (indicative share)',
    source: 'Indicative summary based on the sources discussed in the Department of Environment Malaysia (2022) and Maritime Institute (2021) materials; shares are approximate and for education.',
    labels: ['Food & drink takeaway', 'Household & personal care', 'Fishing & boating', 'Tourism & recreation', 'Other (construction, shipping…)'],
    values: [38, 22, 17, 13, 10],
    colors: ['#0b7aa5', '#0fb5a6', '#3fe0d0', '#ffd166', '#b9c9d4'],
    notes: [
      'Takeaway food and drink packaging is the biggest single source — cups, straws, bottles, wrappers and bags.',
      'Household products such as personal-care bottles, detergents and plastic bags are the next group.',
      'Fishing and boating activities contribute nets, lines, ropes and styrofoam boxes — the source of ghost gear.',
      'Tourism and recreation add single-use packaging, especially around popular beaches and islands.',
      'Construction debris, shipping waste and other sources make up the rest — harder to see but still damaging.'
    ]
  },
  decomp: {
    id: 'chart-decomp',
    type: 'hbar',
    title: 'How long does it stay in the sea?',
    subtitle: 'Estimated time for common items to break down in the marine environment (years — logarithmic axis)',
    source: 'NOAA and UNEP public education figures. Breakdown times vary with conditions; estimates only.',
    labels: ['Paper ticket', 'Cigarette butt', 'Plastic bag', 'Foam cup', 'Plastic bottle', 'Fishing line'],
    values: [0.1, 5, 20, 50, 450, 600],
    colors: ['#ffd166', '#ff9f6a', '#ff7a59', '#b9a3ff', '#0fb5a6', '#0b7aa5'],
    logarithmic: true,
    notes: [
      'Paper breaks down fastest — a few weeks to months — yet even paper is still litter while it is on the beach.',
      'Cigarette butts take around 1–5 years: small items with a plastic filter that lingers.',
      'Plastic bags are estimated to take about 20 years to break down.',
      'Foam cups and containers: about 50 years.',
      'A plastic bottle can take around 450 years — and even then it leaves microplastics behind.',
      'Fishing line can persist for about 600 years, trapping marine animals the whole time.'
    ]
  }
};
