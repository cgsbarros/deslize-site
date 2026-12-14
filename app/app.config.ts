export default defineAppConfig({
  ui: {
    colors: {
      primary: 'deslize',
      neutral: 'zinc',
    },
  },
  loja: {
    // Quando o app sair na Google Play, troque para true: o QR code e o botão passam a valer.
    publicado: false,
    playUrl: 'https://play.google.com/store/apps/details?id=dev.deslize',
  },
})
