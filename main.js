function limparNumeros(s) {
    return s.replace(/\D/g, "")
}

function validarTelefone(num) {
    const n = limparNumero(num);
    return (n.length === 10 || n.length === 11)
}

function coletarIndicados() {
    const indicados = [];
    for (let i=1; i<=5; i++) {
        const nome = document.getElementById('nome_indicado_'+i).value.trim()
        const tel = document.getElementById('telefone_indicado_'+i).value.trim()

        if(!nome && !tel) continue; //ignora campo vazio
        indicados.push({nome, telefone: limparNumeros(tel)})
    }

    return indicados;
}

//no submit
const indicados = coletarIndicados();
