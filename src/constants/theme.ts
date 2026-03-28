export const C = {
  bg:         '#09090a',
  bg2:        '#111013',
  bg3:        '#1a171d',
  gold:       '#c9a84c',
  gold2:      '#e8c97a',
  goldDim:    'rgba(201,168,76,0.11)',
  goldBorder: 'rgba(201,168,76,0.22)',
  text:       '#f0e8d8',
  textDim:    'rgba(240,232,216,0.45)',
  textFaint:  'rgba(240,232,216,0.22)',
  white:      '#ffffff',

  // Slide background colours (one per thematic mood)
  bgWater:  '#030810',
  bgDesert: '#0e0a04',
  bgGreen:  '#030e05',
  bgNight:  '#06060e',
  bgWarm:   '#0e0804',
  bgCool:   '#040810',
  bgPurple: '#08060e',
  bgDark:   '#080808',
} as const;

export const F = {
  serif:   'CormorantGaramond_400Regular',
  serifI:  'CormorantGaramond_400Regular_Italic',
  display: 'Cinzel_400Regular',
  displayB:'Cinzel_600SemiBold',
} as const;

export const S = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 40,
} as const;
