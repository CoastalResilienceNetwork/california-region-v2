import './assets/main.css';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { Quasar } from 'quasar';
import App from './App.vue';
import { useMapStore } from './store';
import quasarUserOptions from './quasar-user-options';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);

const mapStore = useMapStore(pinia);
mapStore.initCurrentTabWatcher();

app.use(Quasar, quasarUserOptions);
app.mount('#app');
