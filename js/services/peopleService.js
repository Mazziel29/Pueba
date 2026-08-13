const API_URL = 'https://retoolapi.dev/MzkbyX/Mantenimiento';


export async function obtenerMantenimiento() {
    try {
        const respuesta = await fetch(API_URL); if (!respuesta.ok) { throw new Error('Error al obtener las mantenimiento'); }
        const mantenimiento = await respuesta.json(); return mantenimiento;
    } catch (error) { console.error('Error en obtenerMantenimiento:', error); throw error; }
}

export async function obtenerMantenimientoId(id) { try { const respuesta = await fetch(`${API_URL}/${id}`); if (!respuesta.ok) { throw new Error('Error al obtener el mantenimiento'); } const mantenimiento = await respuesta.json(); return mantenimiento; } catch (error) { console.error('Error en obtenerMantenimientoId:', error); throw error; } }


export async function crearMantenimiento(mantenimiento) { try { const respuesta = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(mantenimiento) }); if (!respuesta.ok) { throw new Error('Error al crear la solicitud de mantenimiento'); } const nuevoMantenimiento = await respuesta.json(); return nuevoMantenimiento; } catch (error) { console.error('Error en solicitud de mantenimiento:', error); throw error; } }

export async function actualizarMantenimiento(id, mantenimiento) { try { const respuesta = await fetch(`${API_URL}/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(mantenimiento) }); if (!respuesta.ok) { throw new Error('Error al actualizar su solicitud'); } const mantenimetoActualizada = await respuesta.json(); return mantenimetoActualizada; } catch (error) { console.error('Error en actualizarsolicitud de mantenimiento:', error); throw error; } }

export async function eliminarMantenimiento(id) { try { const respuesta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' }); if (!respuesta.ok) { throw new Error('Error al eliminar solicitud de manteniemito'); } return true; } catch (error) { console.error('Error al eliminar solicitud de manteniemito:', error); throw error; } }