
document.addEventListener("DOMContentLoaded", () => {

    // ANIMAÇÕES DE ENTRADA

    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });


    elements.forEach((element) => {
        observer.observe(element);
    });


    // ANIMAÇÃO INICIAL DO HERO

    document.querySelectorAll(".hero .reveal").forEach((element, index) => {

        setTimeout(() => {
            element.classList.add("visible");
        }, 200 + index * 250);

    });


    // COPIAR CHAVE PIX

    const copyButton = document.getElementById("copyPix");

    copyButton.addEventListener("click", async () => {

        const pixKey = "04517470032";

        try {
            await navigator.clipboard.writeText(pixKey);

            copyButton.textContent = "PIX COPIADO!";

            setTimeout(() => {
                copyButton.textContent = "COPIAR PIX";
            }, 2000);

        } catch (error) {
            copyButton.textContent = "NÃO FOI POSSÍVEL COPIAR";

            setTimeout(() => {
                copyButton.textContent = "COPIAR PIX";
            }, 2000);
        }

    });

});
