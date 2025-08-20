// Waiting for the DOM to be fully loaded before executing the script
document.addEventListener('DOMContentLoaded', () => {
    const footerElement = document.querySelector('footer');

    const footerToRender = `
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>CabbitArts</h3>
                    <p>Transformando paredes em obras de arte desde 2024. Cada desenho conta uma história única.</p>
                </div>
                <div class="footer-section">
                    <h3>Navegação</h3>
                    <a href="index.html">Home</a>
                    <a href="#colecoes">Coleções</a>
                    <a href="#personalizado">Personalizado</a>
                    <a href="sobre.html">Sobre</a>
                </div>
                <div class="footer-section">
                    <h3>Contato</h3>
                    <a href="mailto:contato@cabbitarts.com">contato@cabbitarts.com</a>
                    <a href="tel:+5511999999999">(11) 99999-9999</a>
                    <a href="#">WhatsApp</a>
                </div>
                <div class="footer-section">
                    <h3>Redes Sociais</h3>
                    <a href="#">Instagram</a>
                    <a href="#">Facebook</a>
                    <a href="#">Pinterest</a>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 CabbitArts. Todos os direitos reservados.</p>
            </div>
        </div>
    `;

    footerElement.innerHTML += footerToRender;
    }
);