/** Pesquemos · tailwind.config.js */
module.exports = {
  theme: {
    extend: {
      colors: {
        'azul-abismo': '#062532',
        'verde-campo': '#064D3C',
        'verde-cultivo': '#7FA480',
        'azul-montana': '#3E6B80',
        'tierra-cobriza': '#7A3A1E',
        'crema-arena': '#F6EDDA',
        marca: {
          'fondo': '#F6EDDA',
          'texto': '#062532',
          'primario': '#064D3C',
          'acento': '#7FA480',
        },
        primario: {
          '50': '#E6EDEC',
          '100': '#C8D8D4',
          '200': '#96B4AD',
          '300': '#56867A',
          '400': '#2E695B',
          '500': '#064D3C',
          '600': '#04372B',
          '700': '#03251D',
          '800': '#021611',
          '900': '#010907',
        },
      },
      fontFamily: {
        logo: ['"DM Serif Display"', 'Georgia', 'serif'],
        main: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
};
