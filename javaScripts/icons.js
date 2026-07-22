document.addEventListener("DOMContentLoaded", function() {
    const imagens = [
        "./imagens2/jaxIcon.jpg", 
        "./imagens2/pomniIcon.jpg",
        "./imagens2/caineIcon.jpg",
        "./imagens2/ragathaIcon.jpg",
        "./imagens2/gangleIcon.jpg",
        "./imagens2/zoobleIcon.jpg",
        "./imagens2/bolhaIcon.jpg",
        "./imagens2/kingerIcon.jpg",
        "./imagens2/quennieIcon.jpg",
        "./imagens2/kausmoIcon.jpg",
        "./imagens2/gummigooIcon.jpg",
    ];
    
    let indiceAtual = 0;

    function mudarImagem() {
        let img = document.getElementById("icons"); // O JS busca o id "icons" que você colocou no HTML
        if (img) {
            indiceAtual = (indiceAtual + 1) % imagens.length;
            img.src = imagens[indiceAtual];
        }
    }

    setInterval(mudarImagem, 1000); // Muda a foto a cada 1 segundos
});