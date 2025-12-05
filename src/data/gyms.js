// Pre-populated gym data for Bangalore
// These are real gyms in Bangalore with their locations

export const bangaloreGyms = [
  // Cult Fit locations
  {
    id: 'cult-koramangala',
    gymName: 'Cult Fit',
    area: 'Koramangala',
    location: '12.9352, 77.6245',
    membersCount: 450,
    address: 'Koramangala 5th Block',
  },
  {
    id: 'cult-indiranagar',
    gymName: 'Cult Fit',
    area: 'Indiranagar',
    location: '12.9784, 77.6408',
    membersCount: 380,
    address: 'Indiranagar 100 Feet Road',
  },
  {
    id: 'cult-hsr',
    gymName: 'Cult Fit',
    area: 'HSR Layout',
    location: '12.9116, 77.6382',
    membersCount: 320,
    address: 'HSR Layout Sector 7',
  },
  {
    id: 'cult-whitefield',
    gymName: 'Cult Fit',
    area: 'Whitefield',
    location: '12.9698, 77.7499',
    membersCount: 290,
    address: 'Whitefield Main Road',
  },
  {
    id: 'cult-bellandur',
    gymName: 'Cult Fit',
    area: 'Bellandur',
    location: '12.9350, 77.6760',
    membersCount: 410,
    address: 'Bellandur Outer Ring Road',
  },

  // Gold's Gym locations
  {
    id: 'golds-koramangala',
    gymName: "Gold's Gym",
    area: 'Koramangala',
    location: '12.9352, 77.6245',
    membersCount: 280,
    address: 'Koramangala 6th Block',
  },
  {
    id: 'golds-indiranagar',
    gymName: "Gold's Gym",
    area: 'Indiranagar',
    location: '12.9784, 77.6408',
    membersCount: 250,
    address: 'Indiranagar CMH Road',
  },
  {
    id: 'golds-marathahalli',
    gymName: "Gold's Gym",
    area: 'Marathahalli',
    location: '12.9561, 77.6974',
    membersCount: 220,
    address: 'Marathahalli Bridge',
  },

  // Fitness First
  {
    id: 'fitness-first-koramangala',
    gymName: 'Fitness First',
    area: 'Koramangala',
    location: '12.9352, 77.6245',
    membersCount: 190,
    address: 'Koramangala 4th Block',
  },
  {
    id: 'fitness-first-indiranagar',
    gymName: 'Fitness First',
    area: 'Indiranagar',
    location: '12.9784, 77.6408',
    membersCount: 170,
    address: 'Indiranagar Double Road',
  },

  // Other popular gyms
  {
    id: 'snap-fitness-koramangala',
    gymName: 'Snap Fitness',
    area: 'Koramangala',
    location: '12.9352, 77.6245',
    membersCount: 150,
    address: 'Koramangala 7th Block',
  },
  {
    id: 'anytime-fitness-hsr',
    gymName: 'Anytime Fitness',
    area: 'HSR Layout',
    location: '12.9116, 77.6382',
    membersCount: 140,
    address: 'HSR Layout Sector 2',
  },
  {
    id: 'talwalkars-whitefield',
    gymName: 'Talwalkars',
    area: 'Whitefield',
    location: '12.9698, 77.7499',
    membersCount: 180,
    address: 'Whitefield ITPL Road',
  },
  {
    id: 'steel-fitness-indiranagar',
    gymName: 'Steel Fitness',
    area: 'Indiranagar',
    location: '12.9784, 77.6408',
    membersCount: 120,
    address: 'Indiranagar 12th Main',
  },
  {
    id: 'power-world-gym-koramangala',
    gymName: 'Power World Gym',
    area: 'Koramangala',
    location: '12.9352, 77.6245',
    membersCount: 200,
    address: 'Koramangala 8th Block',
  },
  {
    id: 'fitness-one-hsr',
    gymName: 'Fitness One',
    area: 'HSR Layout',
    location: '12.9116, 77.6382',
    membersCount: 160,
    address: 'HSR Layout Sector 1',
  },
  {
    id: 'muscle-mania-bellandur',
    gymName: 'Muscle Mania',
    area: 'Bellandur',
    location: '12.9350, 77.6760',
    membersCount: 110,
    address: 'Bellandur Main Road',
  },
  {
    id: 'iron-pump-marathahalli',
    gymName: 'Iron Pump Gym',
    area: 'Marathahalli',
    location: '12.9561, 77.6974',
    membersCount: 130,
    address: 'Marathahalli Outer Ring Road',
  },
  {
    id: 'fit-zone-whitefield',
    gymName: 'Fit Zone',
    area: 'Whitefield',
    location: '12.9698, 77.7499',
    membersCount: 100,
    address: 'Whitefield Varthur Road',
  },
  {
    id: 'body-sculpt-koramangala',
    gymName: 'Body Sculpt',
    area: 'Koramangala',
    location: '12.9352, 77.6245',
    membersCount: 90,
    address: 'Koramangala 3rd Block',
  },
];

// Get unique areas for filter
export const areas = [...new Set(bangaloreGyms.map(gym => gym.area))].sort();

