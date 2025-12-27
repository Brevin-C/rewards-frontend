module.exports = {
  content: [
    './src/**/*.vue',
    './src/**/*.js'
  ],
  theme: {
    extend: {}
  },
  darkMode: 'class',
        theme: {
          extend: {
            colors: {
              titan: {
                primary: '#007AFF', // The requested blue
                dark: '#0B0C10',
                card: '#13151A',
                border: '#1F2229',
                text: '#E2E8F0',
                muted: '#94A3B8'
              }
            },
            fontFamily: {
              sans: ['Inter', 'system-ui', 'sans-serif'],
            }
          }
        },
  plugins: []
}