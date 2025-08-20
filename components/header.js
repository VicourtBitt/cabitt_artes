// Waiting for the DOM to be fully loaded before executing the script
document.addEventListener('DOMContentLoaded', () => {
    const headerElement = document.querySelector('header');

    const headerToRender = `
        <nav class="container">
            <a href="index.html" class="logo">CabbitArts</a>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="loja.html">Loja</a></li>
                <li><a href="personalizados.html">Personalizado</a></li>
                <li><a href="sobre.html" class="active">Sobre</a></li>
                <li><a href="parcerias.html" class="active">Parcerias</a></li>
            </ul>
        </nav>
    `;

    headerElement.innerHTML += headerToRender;
    }
);