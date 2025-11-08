const root = document.documentElement;
const btn = Document.getElementBydId("btnTema");
const ano = document.getElementById("ano")

ano.textContent = new Date().getFullYear();

btn.addEventListener("click", () => {
    const escuro = root.attribute("data-tema") === "escuro"

    if(escuro) {
        root.removeAttribute("data-tema")
    } else {
        root.setAttribute("data-tema", escuro)
    }
})
