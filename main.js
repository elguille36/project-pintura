 const track = document.getElementById("track");
        const imagens = track.querySelectorAll("img");
        const legenda = document.getElementById("legenda");
        let indice = 0;

        function mudarSlide(direcao) {
            indice = indice + direcao;

            // volta para o começo/fim quando passa do limite
            if (indice < 0) {
                indice = imagens.length - 1;
            }
            if (indice >= imagens.length) {
                indice = 0;
            }

            track.style.transform = "translateX(" + (-indice * 100) + "%)";
            legenda.textContent = imagens[indice].alt;
        }

        // troca automática a cada 4 segundos
        setInterval(function () {
            mudarSlide(1);
        }, 5000);