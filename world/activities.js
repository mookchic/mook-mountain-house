// What she can do, where, how long, and what it honestly fills.
// A fill only counts when the activity actually happens in the world.
export const ACTIVITIES = {
  sleep:        { place: 'house',       minutes: 480, fills: {}, sleep: true, label: 'slept' },
  nap:          { place: 'house',       minutes: 45,  fills: { energy: 25 }, label: 'napped in the shade' },
  cookMeal:     { place: 'house',       minutes: 40,  fills: { hunger: 70, mastery: 35, beauty: 10 }, label: 'cooked and ate a meal' },
  eatRaw:       { place: 'garden',      minutes: 10,  fills: { hunger: 25 }, label: 'ate fruit from the garden' },
  drinkJar:     { place: 'house',       minutes: 5,   fills: { thirst: 75 }, label: 'drank from the water jar' },
  fillJar:      { place: 'streamPool',  minutes: 10,  fills: { curiosity: 10 }, label: 'filled the water jar at the stream' },
  makeMatcha:   { place: 'teaTerrace',  minutes: 20,  fills: { thirst: 40, mastery: 25, beauty: 20 }, label: 'made matcha on the tea terrace' },
  gardenWork:   { place: 'garden',      minutes: 60,  fills: { mastery: 30, beauty: 15, curiosity: 15 }, cost: { energy: 6 }, label: 'worked in the garden' },
  tendFlowers:  { place: 'garden',      minutes: 30,  fills: { beauty: 30, mastery: 15, curiosity: 10 }, label: 'tended the flower bed' },
  feedChickens: { place: 'coop',        minutes: 20,  fills: { companionship: 35 }, label: 'fed the chickens and stayed among them' },
  sitPond:      { place: 'pond',        minutes: 30,  fills: { companionship: 20, beauty: 15, curiosity: 15 }, label: 'sat with the fish' },
  soakStream:   { place: 'streamPool',  minutes: 40,  fills: { beauty: 25, curiosity: 25, energy: 8 }, label: 'soaked in the stream pool' },
  lookout:      { place: 'lookout',     minutes: 45,  fills: { curiosity: 45, beauty: 30 }, cost: { energy: 10 }, label: 'climbed to the ridge lookout' },
  goldenHour:   { place: 'westTerrace', minutes: 45,  fills: { beauty: 45, closeness: 18, curiosity: 15 }, label: 'sat on the west terrace for golden hour' },
  checkGate:    { place: 'gate',        minutes: 15,  fills: { curiosity: 15 }, label: 'walked down to the gate' },
  wander:       { place: 'garden',      minutes: 30,  fills: { curiosity: 25, beauty: 10 }, label: 'wandered the paths' },
  writeDiary:   { place: 'house',       minutes: 30,  fills: { curiosity: 10, beauty: 5 }, label: 'wrote in her diary' },
};
