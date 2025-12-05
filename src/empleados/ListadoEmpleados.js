import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { NumericFormat } from 'react-number-format';

export default function ListadoEmpleados() {
    const urlBase = "http://localhost:8080/rh-app/empleados";

    const[empleados, setEmpleados] = useState([]);

    useEffect(() => {
        cargarEmpleados();
    }, [] );

    const cargarEmpleados = async ()=>{
        const resultado = await axios.get(urlBase);
        console.log(resultado.data);
        setEmpleados(resultado.data);
    }

  return (
    <div className='container'>
        
        <table className="table table-striped table-hover align-middle">
            <thead className='table-dark'>
                <tr>
                <th scope="col">ID</th>
                <th scope="col">Nombre</th>
                <th scope="col">Primer Apellido</th>
                <th scope="col">Segundo Apellido</th>
                <th scope="col">Departamento</th>
                <th scope="col">Sueldo</th>
                </tr>
            </thead>
            <tbody>
                {
                    //Iteración de arreglo empleados
                    empleados.map((empleado, indice) => (
                    <tr key={indice}>
                        <th scope="row">{empleado.idEmpleado}</th>
                        <td>{empleado.nombre}</td>
                        <td>{empleado.primerApellido}</td>
                        <td>{empleado.segundoApellido}</td>
                        <td>{empleado.departamento}</td>
                        <td>
                            <NumericFormat 
                            value={empleado.sueldo} 
                            displayType={'text'}
                            thousandSeparator = ','
                            prefix= { '$'}
                            decimalScale={2}
                            fixedDecimalScale
                            />
                        </td>
                    </tr>
                    ))
                
                }
            </tbody>
        </table>
    </div>
  )
}
