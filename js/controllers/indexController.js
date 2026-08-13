 //siempre importar cada funcion de servis 

import{obtenerMantenimiento, obtenerMantenimientoId, crearMantenimiento, actualizarMantenimiento, eliminarMantenimiento  } from "../services/peopleService.js";

const tablaMantenimiento = document.getElementById("tablaMantenimiento");
const formMantenimiento = document.getElementById("formMantenimiento");
const txtArea = document.getElementById("txtArea");
const txtDescripcion = document.getElementById("txtDescripcion");
const txtfechaSolicitud = document.getElementById("txtfechaSolicitud");
const prioridad = document.getElementById("prioridad");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");

const idMantenimiento = document.getElementById("idMantenimiento");

async function mostrarMantenimiento(){
    try{

        const mantenimiento = await obtenerMantenimiento();

        tablaMantenimiento.innerHTML="";

        mantenimiento.forEach((mantenimiento) => {
            tablaMantenimiento.innerHTML+=`
            <tr>
                <td>${mantenimiento.id}</td>
                <td>${mantenimiento.area}</td>
                <td>${mantenimiento.descripcion}</td>
                <td>${mantenimiento.fechaSolicitud}</td>
                <td>${mantenimiento.prioridad}</td>
                <td>
                    <button class= "btn btn-danger btn-sm" onclick="borrarMantenimiento(${mantenimiento.id})">Eliminar🗑️</button>
                    <button class= "btn btn-warning btn-sm" onclick="colocarDatosFormulario(${mantenimiento.id})">Editar✏️</button>
                </td>
            </tr>
            `
            
        });
    }
    catch(error){
        alert("No se cargaro solicitud: "+error);
    }
}
   //segunda  
   // ///cargar tabla 
document.addEventListener("DOMContentLoaded", async function(){
    await mostrarMantenimiento() });

    //Funcion para agregar un nuevo registro paso 8
    formMantenimiento.addEventListener("submit", async function(e){
        e.preventDefault(); //Evita que el formulario se envie
   
        
        /// hacer la conexion paso 9
        //la parte de la izquierda no se puede llamar como la de la derecha
        // solo aplica para la ultima para la desplegable  izquierda plurar y derecha singular
        const id= idMantenimiento.value.trim();//<--
        const area = txtArea.value.trim();
        const descripcion = txtDescripcion.value.trim();
        const fechaSolicitud = txtfechaSolicitud.value.trim();
        const prioridades = prioridad.value;

         //validacion
        if(area == "" || descripcion == ""|| fechaSolicitud == "" || prioridad == ""){
            alert("Debes llenar todos los campos");
            return; //Para evitar el envío de los datos
        }

        //Objeto que se enviará a la API
        //listado arriba paso 12 
        const mantenimiento = {
            area: area ,
            descripcion: descripcion,
            fechaSolicitud: fechaSolicitud,
            prioridad: prioridades
        };

        try{
            //Si el ID no esta vacio, estamo1s editando
            if(id !=""){
                //se tiene que importar la funcion
                await actualizarMantenimiento(id,mantenimiento);
                alert("el proceso de su mantenimiento se ha actualizado correctamente")
            }
            //Si el ID esta vacio parte del servis 
            else{
                await crearMantenimiento(mantenimiento); //Se envia el objeto al service para ir a la API
                alert("su mantenimiento se ha sido agregado")
            }

            //Resetear el formulario
            limpiarFormulario();


            //Recargar la lista
            await mostrarMantenimiento();
        }
        catch(error){
            alert("No se pudo guardar a los Mantenimiento: "+ error);
        }

        //Recargar la lista con el nuevo registro
        await mostrarProductos();

        limpiarFormulario();
    }
); ///aqui termina el mas largo
 //nombre del formulario hasta arriba
 function limpiarFormulario(){
    formMantenimiento.reset();
    idMantenimiento.value="";
    btnGuardar.textContent="Guardar restaurante"
    btnCancelar.classList.add("d-none")
}    ///solo el get

btnCancelar.addEventListener("click",limpiarFormulario);

///metodo borrar
async function borrarMantenimiento(id) {
    const confirmar = confirm("¿Desea eliminar su solicitud de mantenimiento?")

    if(!confirmar){
        return; 
    }

    try{
        await eliminarMantenimiento(id);
        alert("Se ha eliminado su solicitud de mantenimeto exitosamente");
        limpiarFormulario();
        await mostrarMantenimiento();
    }
    catch(error){
        alert("No se pudo eliminar el servicio de mantenimiento");
    }
}////aqui termina


///////// actualizar formulario los datos que quiero editar se meustren en el formulario
async function colocarDatosFormulario(id) {
    try{
        const mantenimeto = await obtenerMantenimientoId(id); //Traemos los datos de la persona

        //colocamos los valores que vienen  en el JSON dentro de los campos
        idMantenimiento.value = mantenimeto.id;
        txtArea.value = mantenimeto.area;
        txtDescripcion.value = mantenimeto.descripcion;
        txtfechaSolicitud.value = mantenimeto.fechaSolicitud;
        prioridad.value = mantenimeto.prioridades;

        btnGuardar.textContent = "Actualizar solicitud"; 
        btnCancelar.classList.remove("d-none"); //El boton cancelar aparece
    }
    catch(error){
        alert("Error al cargar los datos de su solicitud: "+ error)
        console.error(error);
    }
    
}

window.borrarMantenimiento = borrarMantenimiento;
window.colocarDatosFormulario = colocarDatosFormulario