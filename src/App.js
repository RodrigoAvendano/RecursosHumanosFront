import './App.css';
import ListadoEmpleados from './empleados/ListadoEmpleados';
import Nav from './plantilla/Nav';

function App() {
  return (
    <div className='container'>
      <Nav/>
      <ListadoEmpleados/>
    </div>
    
  );
}

export default App;
