/* OceanEdu MY — local case gallery (illustrative educational summaries) */
window.OE_CASES = {
  regions: [
    { key: 'all', label: 'All regions' },
    { key: 'north', label: 'Northern' },
    { key: 'central', label: 'Central' },
    { key: 'south', label: 'Southern' },
    { key: 'eastcoast', label: 'East Coast' },
    { key: 'eastmy', label: 'Sabah & Sarawak' }
  ],
  types: [
    { key: 'all', label: 'All types' },
    { key: 'beach', label: 'Beaches' },
    { key: 'island', label: 'Islands' },
    { key: 'river', label: 'Rivers' },
    { key: 'mangrove', label: 'Mangroves' }
  ],
  cases: [
    {
      id: 'pantai-remis', title: 'Pantai Remis: The Beach That Keeps Filling Up', state: 'Selangor', region: 'central', regionLabel: 'Central',
      type: 'beach', typeLabel: 'Beach', emoji: '🏖️', color: 'linear-gradient(140deg,#0b7aa5,#2cc4b3)',
      summary: 'A favourite weekend beach in Kuala Selangor where river water meets the sea — and so does its litter.',
      tags: ['Beach', 'River mouth', 'Community clean-up'],
      issue: [
        'Pantai Remis sits near the mouth of the Selangor River, so debris carried down by the river and pushed in by monsoon currents tends to collect here.',
        'The beach is popular with families and day-trippers from the Klang Valley; on busy weekends, litter bins overflow and packaging is left on the sand.',
        'Fishing boats and nearby markets also add plastic and organic waste to the same shoreline.'
      ],
      action: [
        'Local councils empty bins more frequently during holidays and weekends.',
        'Volunteer groups and school clubs organise beach clean-ups, sometimes recording what they find to know which items to target.',
        'Signboards and events remind visitors to take their rubbish home.'
      ],
      takeaway: 'A day at the beach should end with a full stomach and an empty bag of rubbish — take everything you brought back to the car.',
      facts: ['State: Selangor', 'Type: Beach & river mouth', 'Focus: visitor litter']
    },
    {
      id: 'batu-ferringhi', title: 'Penang’s Tourist Coast vs. Takeaway Packaging', state: 'Pulau Pinang', region: 'north', regionLabel: 'Northern',
      type: 'beach', typeLabel: 'Beach', emoji: '🍹', color: 'linear-gradient(140deg,#0f8c9e,#53d2c2)',
      summary: 'Batu Ferringhi and Teluk Bahang host thousands of tourists — and the plastic their takeaway meals leave behind.',
      tags: ['Tourism', 'Food packaging', 'Beach'],
      issue: [
        'Resorts, food stalls and night markets along Batu Ferringhi generate large amounts of single-use packaging: straws, cups, bottles and plastic bags.',
        'Some of this packaging is dropped on the beach or escapes poorly managed bins and is blown into the sea.',
        'Teluk Bahang’s quieter beaches, close to fishing villages, receive debris that drifts along the coast.'
      ],
      action: [
        'Penang-based volunteer groups have run weekly beach clean-ups on the island for years, inviting tourists and locals to join.',
        'Hotels and restaurants are encouraged to use refill stations and reusable containers.',
        'The state has introduced restrictions on single-use plastic at some premises.'
      ],
      takeaway: 'When you travel, choose refill and dine-in options — and carry your own bottle and bag.',
      facts: ['State: Pulau Pinang', 'Type: Beach', 'Focus: tourism & takeaway packaging']
    },
    {
      id: 'port-dickson', title: 'Port Dickson: A Weekend Beach with a Weekday Litter Problem', state: 'Negeri Sembilan', region: 'south', regionLabel: 'Southern',
      type: 'beach', typeLabel: 'Beach', emoji: '🌅', color: 'linear-gradient(140deg,#0c6f93,#3bc9bf)',
      summary: 'Close to Kuala Lumpur, Port Dickson’s long beaches lose their clean look once the weekend crowds leave.',
      tags: ['Beach', 'Weekend crowds', 'Clean-up'],
      issue: [
        'Port Dickson’s beaches are a short drive from the Klang Valley, making them a top weekend escape — and a top spot for litter to build up.',
        'Food wrappers, drink containers and plastic bags are commonly found near picnic spots and in the sand.',
        'Litter left on a beach for days is more likely to be washed or blown out to sea.'
      ],
      action: [
        'Beach clean-ups are organised by local groups, universities and corporate volunteers, especially around public holidays.',
        'The district council has improved bin placement and clean-up schedules in some beach areas.',
        'A simple “carry-out” habit for every picnic can keep the sand clean until the next morning.'
      ],
      takeaway: 'Clean up before you leave: if you can carry it to the beach, you can carry it out.',
      facts: ['State: Negeri Sembilan', 'Type: Beach', 'Focus: weekend visitor litter']
    },
    {
      id: 'pantai-klebang', title: 'Melaka’s Reclaimed Shore: Where Plastic Rides the Tide', state: 'Melaka', region: 'south', regionLabel: 'Southern',
      type: 'beach', typeLabel: 'Beach', emoji: '⛵', color: 'linear-gradient(140deg,#0a6a8a,#44cfbf)',
      summary: 'Along Pantai Klebang’s reclaimed coastline, litter arrives with the tide and settles on the sand.',
      tags: ['Beach', 'Straits of Malacca', 'Tidal litter'],
      issue: [
        'Pantai Klebang is a major recreation spot along the Straits of Malacca, one of the sea areas where marine litter is most concentrated.',
        'Plastic bottles and wrappers drift in with tide and current, and become trapped on the reclaimed shore.',
        'Visitors add to the problem during busy weekends and festivals.'
      ],
      action: [
        'State agencies and community groups run clean-ups and awareness campaigns around the Melaka coast.',
        'Schools use the beach as a real-world classroom for geography and environmental projects.',
        'Fishermen and boat operators are encouraged not to discard gear or rubbish at sea.'
      ],
      takeaway: 'Keep the Straits clean: refuse single-use plastic and join a coastal clean-up near you.',
      facts: ['State: Melaka', 'Type: Beach', 'Focus: tidal debris from the Straits of Malacca']
    },
    {
      id: 'teluk-cempedak', title: 'Teluk Cempedak: Postcard Beaches with a Monsoon Litter Season', state: 'Pahang', region: 'eastcoast', regionLabel: 'East Coast',
      type: 'beach', typeLabel: 'Beach', emoji: '🌴', color: 'linear-gradient(140deg,#0e8a9d,#48d1c0)',
      summary: 'When the northeast monsoon arrives, Pahang’s east-coast beaches receive more than just big waves.',
      tags: ['Beach', 'Monsoon', 'East Coast'],
      issue: [
        'Teluk Cempedak, near Kuantan, is one of Pahang’s most-loved beaches; crowds bring litter in the holiday season.',
        'During the northeast monsoon, strong winds and waves can carry floating debris from offshore and along the coast onto the beach.',
        'Plastic bags and wrappers get buried in the sand and are hard to see after the tide drops.'
      ],
      action: [
        'Local authorities carry out clean-ups after the peak monsoon and holiday periods.',
        'Volunteers and youth groups run awareness campaigns for visitors.',
        'Businesses around the beach are encouraged to reduce single-use plastic packaging.'
      ],
      takeaway: 'After a monsoon, a beach can look clean on the surface — but small plastic is buried under the sand.',
      facts: ['State: Pahang', 'Type: Beach', 'Focus: monsoon-season debris']
    },
    {
      id: 'pulau-redang', title: 'Redang Island: When Paradise Hosts More Than Tourists', state: 'Terengganu', region: 'eastcoast', regionLabel: 'East Coast',
      type: 'island', typeLabel: 'Island', emoji: '🐠', color: 'linear-gradient(140deg,#05708f,#39cfd4)',
      summary: 'One of Malaysia’s most famous marine parks — whose coral reefs and beaches have to absorb tourist-season waste.',
      tags: ['Island', 'Coral reef', 'Tourism'],
      issue: [
        'Resorts and dive boats on Redang and nearby islands produce packaging, bottles and food waste during the busy season.',
        'Waste generated on islands is harder and costlier to manage than on the mainland; some escapes into the sea.',
        'Plastic on reefs smothers coral and harms the marine life that visitors come to see.'
      ],
      action: [
        'Marine conservation groups work with dive operators to remove ghost nets and record reef debris.',
        'Resorts increasingly offer refill stations and encourage guests to reduce single-use plastic.',
        'Clean-up dives and beach clean-ups by dive centres and volunteers are growing in popularity.'
      ],
      takeaway: 'An island trip is a chance to practise “zero-waste travel”: bring a reusable bottle, refuse straws, take everything back.',
      facts: ['State: Terengganu', 'Type: Island', 'Focus: tourism waste & coral reefs']
    },
    {
      id: 'pulau-mabul', title: 'Mabul Island: Ghost Nets in the Diving Capital', state: 'Sabah', region: 'eastmy', regionLabel: 'Sabah & Sarawak',
      type: 'island', typeLabel: 'Island', emoji: '🤿', color: 'linear-gradient(140deg,#0b6f9c,#2ec7c0)',
      summary: 'Near Semporna, Mabul is famous for its marine biodiversity — and for the lost fishing nets that drift onto its reefs.',
      tags: ['Island', 'Ghost gear', 'Reefs'],
      issue: [
        'Mabul and the Semporna islands sit in one of the world’s richest marine biodiversity areas.',
        'Lost or abandoned fishing nets and lines — ghost gear — can entangle turtles, fish and corals on the reefs.',
        'Plastic bottles and wrappers from nearby settlements and island operations add to the debris on beaches and in the water.'
      ],
      action: [
        'Dive operators and conservation volunteers organise ghost-net removal dives and reef clean-ups.',
        'Local communities and NGOs promote better waste management on the islands.',
        'Visitors are asked to choose sustainable operators and never take or leave anything in the reef.'
      ],
      takeaway: 'Ghost gear is dangerous for decades after it is lost. Reporting a lost net matters.',
      facts: ['State: Sabah', 'Type: Island', 'Focus: ghost gear & coral reefs']
    },
    {
      id: 'tanjung-aru', title: 'Tanjung Aru: Sunset Crowds & the After-Hours Clean-Up', state: 'Sabah', region: 'eastmy', regionLabel: 'Sabah & Sarawak',
      type: 'beach', typeLabel: 'Beach', emoji: '🌇', color: 'linear-gradient(140deg,#0f7c9e,#49d0c7)',
      summary: 'Kota Kinabalu’s sunset beach fills every evening — and the morning tide finds what the evening left behind.',
      tags: ['Beach', 'City beach', 'Evening crowds'],
      issue: [
        'Tanjung Aru is one of Kota Kinabalu’s most popular sunset spots, with hawker food and crowds every evening.',
        'Food wrappers, plastic cups and straws are commonly left on the sand or spill out of bins.',
        'Overnight tides and wind can take the litter from the beach straight into the sea.'
      ],
      action: [
        'City hall clean-up teams and volunteers clear the beach regularly.',
        'Local communities and universities organise youth clean-ups and awareness events.',
        'Food hawkers are encouraged to use refillable containers and to keep their own waste in check.'
      ],
      takeaway: 'Watch the sunset, and leave the sand exactly as you found it — bins fill up, pockets do not.',
      facts: ['State: Sabah', 'Type: Beach', 'Focus: evening food packaging']
    },
    {
      id: 'damai-bako', title: 'Sarawak’s Mangroves: Roots That Trap More Than Leaves', state: 'Sarawak', region: 'eastmy', regionLabel: 'Sabah & Sarawak',
      type: 'mangrove', typeLabel: 'Mangrove', emoji: '🌿', color: 'linear-gradient(140deg,#0c7f76,#58d5a9)',
      summary: 'At Damai and Bako, mangrove roots slow the tides — and catch plastic before it can drift back out to sea.',
      tags: ['Mangrove', 'Boardwalk', 'River mouth'],
      issue: [
        'Mangroves line parts of Sarawak’s coast, including near Kuching’s popular Damai and Bako National Park areas.',
        'Tide and rivers bring plastic bags, bottles and wrappers into the tangled roots, where they stay and break down slowly.',
        'Litter in mangroves is hard to reach and easy to overlook, but it can smother seedlings and creatures living there.'
      ],
      action: [
        'Protected-area rangers and volunteers carry out clean-ups in accessible mangrove areas.',
        'Environmental education programmes introduce students to mangrove biodiversity.',
        'Reducing plastic use upstream keeps it from ever reaching the roots.'
      ],
      takeaway: 'Mangroves are a nursery for marine life — keeping them litter-free is part of protecting the sea.',
      facts: ['State: Sarawak', 'Type: Mangrove', 'Focus: trapped plastic in roots']
    },
    {
      id: 'sungai-klang', title: 'Klang River: The City’s Litter Before It Reaches the Sea', state: 'Selangor & KL', region: 'central', regionLabel: 'Central',
      type: 'river', typeLabel: 'River', emoji: '🌉', color: 'linear-gradient(140deg,#08648a,#35b7cf)',
      summary: 'The Klang River flows through one of Malaysia’s busiest metropolitan areas and carries its rubbish to the coast.',
      tags: ['River', 'City', 'Waste interception'],
      issue: [
        'The Klang River catchment hosts millions of residents, businesses and construction sites — all sources of litter.',
        'Rubbish that enters storm drains and riverbanks can travel downstream to the sea.',
        'Floating logs, plastic bags and food containers harm river life and the river’s appearance.'
      ],
      action: [
        'River-cleaning and waste-interception projects collect floating litter before it reaches the sea.',
        'Local councils, NGOs and volunteers organise river clean-ups and educational walks.',
        'Better waste collection and storm-drain awareness in city neighbourhoods reduce the flow of litter.'
      ],
      takeaway: 'Every drain leads somewhere. Keeping streets litter-free keeps the sea cleaner downstream.',
      facts: ['State: Selangor & Kuala Lumpur', 'Type: River', 'Focus: urban litter flow to the sea']
    }
  ]
};
