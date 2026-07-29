fetch('https://api.github.com/users/MauEme/repos')
    .then(response => response.json())
    .then(data => {
        console.log(data);
        const TARJETAS_PROYECTOS= data.map(repo => `
            <div class="tarjeta-proyectos">
                <h3>${repo.name}</h3>
                <p>${repo.description}</p>
                <a href="${repo.html_url}" class="btn" target="_blank">Ver en GitHub</a>
            </div>
            `).join('');

        document.querySelector('.contenedor-proyectos').innerHTML= TARJETAS_PROYECTOS;
        
    })
    .catch(error => {
        console.log(`se ha producido un error ${error}`);
        
    });

