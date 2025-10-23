import { Router } from './router/Router.js';
import './styles/main.css';

/**
 * Punto de entrada de la aplicación
 */
class App {
  constructor() {
    this.router = new Router();
  }

  init() {
    // Inicializar el router
    this.router.init();
  }
}

// Iniciar la aplicación inmediatamente
const app = new App();
app.init();
