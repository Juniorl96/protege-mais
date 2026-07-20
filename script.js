// ===============================
// PROJETO PROTEGE+
// JavaScript
// ===============================

// Formulário

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();

    let email = document.getElementById("email").value.trim();

    let mensagem = document.getElementById("mensagem").value.trim();

    if(nome === "" || email === "" || mensagem === ""){

        alert("Preencha todos os campos.");

        return;

    }

    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});


// ===============================
// Destacar menu conforme a rolagem
// ===============================

const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", ()=>{

    let scroll = window.scrollY;

    document.querySelectorAll("section").forEach(section=>{

        let top = section.offsetTop - 120;

        let height = section.offsetHeight;

        let id = section.getAttribute("id");

        if(scroll >= top && scroll < top + height){

            links.forEach(link=>{

                link.classList.remove("ativo");

            });

            let ativo = document.querySelector("nav a[href='#"+id+"']");

            if(ativo){

                ativo.classList.add("ativo");

            }

        }

    });

});