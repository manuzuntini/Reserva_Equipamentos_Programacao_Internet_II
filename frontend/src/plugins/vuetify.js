import 'vuetify/styles'
import { createVuetify } from 'vuetify'

const darkCustom = {
  dark: true,
  colors: {
    background: '#0F1115',
    surface:    '#151821',
    primary:    '#5B8CFF',
    secondary:  '#7C3AED',
    success:    '#22C55E',
    warning:    '#F59E0B',
    error:      '#EF4444',
    info:       '#14B8A6',
  },
}

const lightCustom = {
  dark: false,
  colors: {
    background: '#F7F8FB',
    surface:    '#FFFFFF',
    primary:    '#1E66F5',
    secondary:  '#7C3AED',
    success:    '#16A34A',
    warning:    '#F59E0B',
    error:      '#EF4444',
    info:       '#0891B2',
  },
}

export default createVuetify({
  theme: {
    defaultTheme: 'darkCustom', // 👈 começa no dark bonito
    themes: { darkCustom, lightCustom },
  },
  defaults: {
    VCard:      { rounded: 'xl', elevation: 2 },
    VBtn:       { rounded: 'lg', height: 44, class: 'text-button' },
    VTextField: { variant: 'solo', flat: true, density: 'comfortable' },
    VSelect:    { variant: 'solo', flat: true, density: 'comfortable' },
    VTextarea:  { variant: 'solo', flat: true, density: 'comfortable' },
    VChip:      { pill: true, variant: 'tonal' },
    VDialog:    { scrollable: true },
    VSnackbar:  { location: 'bottom right', rounded: 'lg', timeout: 2200 },
    VTable:     { class: 'elevated-table' },
  },
})
