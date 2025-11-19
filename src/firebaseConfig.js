// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Base de Datos de FireBase
const firebaseConfig = {
  apiKey: "AIzaSyCcGPIhd8o73pK4y2HGeiDzI8GbRkwiaqQ",
  authDomain: "formulario-de-contacto-97a1d.firebaseapp.com",
  projectId: "formulario-de-contacto-97a1d",
  storageBucket: "formulario-de-contacto-97a1d.firebasestorage.app",
  messagingSenderId: "522484975540",
  appId: "1:522484975540:web:07cdf704eb60c7533294e1"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);