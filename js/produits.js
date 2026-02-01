fetch('config.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('products-list');
    data.forEach((product, index) => {
      const productDiv = document.createElement('div');
      productDiv.classList.add('product-container');

      // Info
      const infoDiv = document.createElement('div');
      infoDiv.classList.add('product-info');

      let poidsHtml = '';
      let prixHtml = '';

      if (Array.isArray(product.poids) && Array.isArray(product.prix)) {
        // Plusieurs options
        let optionsHtml = '';
        product.poids.forEach((p, i) => {
          optionsHtml += `<option value="${i}">${p} - ${product.prix[i]}</option>`;
        });
        poidsHtml = `<label for="options-${index}"><strong>Options:</strong></label>
                     <select id="options-${index}" class="product-options">${optionsHtml}</select>`;
      } else {
        // Une seule option
        poidsHtml = `<p><strong>Poids:</strong> ${product.poids}</p>`;
        prixHtml = `<p><strong>Prix:</strong> ${product.prix}</p>`;
      }

      infoDiv.innerHTML = `
        <h3>${product.nom}</h3>
        <p>${product.description}</p>
        ${poidsHtml}
        ${prixHtml}
        <a href="${product.lien}" class="cta">Voir le produit</a>
      `;

      // Image
      const imageDiv = document.createElement('div');
      imageDiv.classList.add('product-image');
      imageDiv.innerHTML = `<img src="${product.image}" alt="${product.nom}">`;

      // Alternance gauche-droite
      if (index % 2 === 0) {
        productDiv.appendChild(infoDiv);
        productDiv.appendChild(imageDiv);
      } else {
        productDiv.appendChild(imageDiv);
        productDiv.appendChild(infoDiv);
      }

      container.appendChild(productDiv);
    });
  });