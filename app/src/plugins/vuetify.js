import Vue from "vue";
import Vuetify from "vuetify/lib/framework";
// Translation provided by Vuetify (javascript)
import it from "vuetify/es5/locale/it";
import es from "vuetify/es5/locale/es";

Vue.use(Vuetify);

export default new Vuetify({
  theme: {
    options: {
      customProperties: true,
    },
    themes: {
      light: {
        // primary: "#003050",
        // secondary: "#C8004B",
        // accent: "#A0B1BE",
        // error: "#F44336",
        // info: "#3d8ecc",
        // success: "#4CAF50",
        // warning: "#ea6d07",
      },
    },
  },
  lang: {
    locales: { it, es },
    current: "en",
  },
});
