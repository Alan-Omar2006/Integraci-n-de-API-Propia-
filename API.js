const urlApi = "https://api.allorigins.win/raw?url=https://prestamosequipos.grupoahost.com/api/cata.php";

const cargarEquipos = () => {
   
    fetch(urlApi)
        .then(respuesta => respuesta.json()) 
        .then(data => {
            
            const equipos = data;
            console.log("Datos recibidos:", equipos); 
            mostrarEquipos(equipos);
        })
        .catch(error => {
           
            console.error("Error al cargar los personajes:", error);
            alert("Hubo un error al cargar los datos. Revisa la consola.");
        })
}

const mostrarEquipos = (equipos) => {
   
    const contenedorEquipos = document.getElementById("contenedor-equipos");
    contenedorEquipos.innerHTML = "";

    equipos.forEach(equipos => {
        
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("practice-card");
       
        tarjeta.innerHTML = `
            <img src="${equipos.imagen_url}" alt="${equipos.nombre}" width="100%" style="object-fit: contain; height: 300px;">
            <h3 class="practice-title">${equipos.nombre}</h3>
            <p class="practice-description">${equipos.descripcion}</p>
            <p><strong>Cantidad:</strong> ${equipos.cantidad}</p>
        `;

        contenedorEquipos.appendChild(tarjeta);
    })
}
    
        

