import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import ListadoEmpleados from './empleados/ListadoEmpleados';
import Nav from './plantilla/Nav';

function App() {
  return (
    <div className='container'>
      <BrowserRouter>
        <Nav/>
        <Routes>
          <Route exact path='/' element={<ListadoEmpleados/>}/>
        </Routes>
      </BrowserRouter>
    </div>
    
  );
}

export default App;
