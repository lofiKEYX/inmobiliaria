const renderProperties = (properties, containerId, limit = properties.length, pathPrefix = '') => {
  const container = document.getElementById(containerId);
  const showcase = properties.slice(0, limit);

  let html = '';
  showcase.forEach(prop => {
    html += `
      <div class="card">
        <img src="${pathPrefix}${prop.image || prop.imagen}" class="card-img" alt="${prop.titulo}">
        <div class="card-body">
          <h5 class="card-title">${prop.titulo}</h5>
          <p class="card-desc">${prop.descripcion}</p>
          <p class="card-address"><i class="fas fa-map-marker-alt"></i> ${prop.direccion}</p>
          <div class="card-features">
            <span><i class="fas fa-bed"></i> ${prop.habitaciones} Habitaciones</span>
            <span><i class="fas fa-bath"></i> ${prop.banos} Baños</span>
          </div>
          <p class="card-price">${prop.precio}</p>
          <div class="card-rules">
            <p class="rule ${prop.smoke ? 'allowed' : 'forbidden'}">
              <i class="fas ${prop.smoke ? 'fa-smoking' : 'fa-smoking-ban'}"></i> 
              ${prop.smoke ? 'Permitido fumar' : 'No se permite fumar'}
            </p>
            <p class="rule ${prop.pets ? 'allowed' : 'forbidden'}">
              <i class="fas ${prop.pets ? 'fa-paw' : 'fa-ban'}"></i> 
              ${prop.pets ? 'Mascotas permitidas' : 'No se permiten mascotas'}
            </p>
          </div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
};

renderProperties(propiedadesVenta, 'venta-container', 3);
renderProperties(propiedadesAlquiler, 'alquiler-container', 3);
