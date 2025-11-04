let trilho = document.getElementById('trilho')
let body = document.querySelector('body')

trilho.addEventListener('click', ()=>{
    trilho.classList.toggle('dark')
    body.classList.toggle('dark')
})

document.getElementById("formularioContato").addEventListener("submit", function(event) {
    event.preventDefault(); // impede o reload da página

    // pegar os valores
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let assunto = document.getElementById("assunto").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();
    let retorno = document.getElementById("retorno");

    // validação simples
    if (!nome || !email || !assunto || !mensagem) {
      retorno.textContent = "⚠️ Por favor, preencha todos os campos.";
      retorno.style.color = "red";
      return;
    }

    // regex para validar email
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      retorno.textContent = "⚠️ Digite um email válido.";
      retorno.style.color = "red";
      return;
    }

    // se passar na validação
    retorno.textContent = "✅ Mensagem enviada com sucesso!";
    retorno.style.color = "green";

    // limpar os campos
    document.getElementById("formularioContato").reset();
  });



    window.revelar = ScrollReveal({reset:true})

    // topo do site
    revelar.reveal('.efeitosofia',{
      duration: 2000,
      distance: '90px'
    })

    revelar.reveal('.efeitotxtsofia',{
      duration: 2000,
      distance: '90px'
    })

    revelar.reveal('.efeitosobremim',{
      duration: 2000,
      distance: '90px',
    })

    revelar.reveal('.efeito-mysql',{
      duration: 2000,
      distance: '90px',
      delay: 500,
      origin: 'left'
    })


    
    revelar.reveal('.efeito-C',{
      duration: 2000,
      distance: '90px',
      delay: 500,
      origin: 'right'
    })

    revelar.reveal('.efeito-Amb',{
      duration: 2000,
      distance: '90px',
      delay: 500,
      origin: 'left'
    })


revelar.reveal('.efeitosobremim2',{
      duration: 2000,
      distance: '90px',
      delay: 500
    })