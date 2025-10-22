//imports dependencias
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//importar componentes
import Inicio from './componentes/inicio'
import Header from './componentes/header'
//importar estilos
import './css/general.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Inicio />
  </StrictMode>,
)
