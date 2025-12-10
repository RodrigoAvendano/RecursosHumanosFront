import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import ListadoEmpleados from './empleados/ListadoEmpleados';
import Nav from './plantilla/Nav';
import AgregarEmpleado from './empleados/AgregarEmpleado';

function App() {
  return (
    <div className='container'>
      <BrowserRouter>
        <Nav/>
        <Routes>
          <Route exact path='/' element={<ListadoEmpleados/>}/>
          <Route exact path='/agregar' element={<AgregarEmpleado/>}/>
        </Routes>
      </BrowserRouter>
    </div>
    
  );
}

export default App;
