import { createTheme } from '@mui/material/styles'

export const muiTheme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#203e33' },
        background: { default: '#f8f6f0', paper: '#fffefa' },
        text: { primary: '#203e33', secondary: '#4a5b50' },
        divider: '#d9ddd3',
        error: { main: '#922f25' },
        shop: { panel: '#e9ede4', photo: '#eeeee6', focus: '#9b6836', control: '#7d8c80' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#c2dab7', contrastText: '#172b1e' },
        background: { default: '#131a16', paper: '#19241e' },
        text: { primary: '#f0efe5', secondary: '#bcc9bd' },
        divider: '#435449',
        shop: { panel: '#243128', photo: '#e0e5db', focus: '#edca89', control: '#839587' },
      },
    },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
    h5: { fontFamily: 'Cormorant Garamond, Georgia, serif', fontWeight: 600, fontSize: '1.85rem', lineHeight: 1.05 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 44, borderRadius: '2rem' } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&:not(.Mui-focused):not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderColor: 'var(--mui-palette-shop-control)',
          },
        },
      },
    },
  },
})
