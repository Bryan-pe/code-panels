import { HashRouter, Routes, Route } from 'react-router-dom'

import Inicio from './pages/Inicio'
import SobreMi from './pages/SobreMi'
import Proyectos from './pages/Proyectos'
import Habilidades from './pages/Habilidades'

function App() {
  	return (
		<HashRouter>
			<Routes>
				<Route path="/" element={<Inicio />} />
				<Route path="/SobreMi" element={<SobreMi />} />
				<Route path="/Proyectos" element={<Proyectos />} />
				<Route path="/Habilidades" element={<Habilidades />} />
			</Routes>
		</HashRouter>
  	)
}

export default App