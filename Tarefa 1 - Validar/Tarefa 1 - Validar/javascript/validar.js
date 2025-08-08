var Nome, Email, Senha, Telefone;

function criterios(){
    document.getElementById("nome").addEventListener("input",function(){
        //AQUI COLOCAR OS CARACTERES QUE DESEJA COLOCAR OU PROIBIR
        this.value = this.value.replace(/[^a-zA-ZÀ-ÿ\s]/g,"");
    });

    document.getElementById("email").addEventListener("input",function(){
        this.value = this.value.replace(/[^a-zA-Z0-9@._-]/g, "");
    });
    
    document.getElementById("senha");addEventListener("input",function(){
        this.value = this.value.replace(/[^a-zA-Z0-9!@#$%&*()_+=\-[\]{};':"\\|,.<>/?]/g, "");
    });

    document.getElementById("telefone").addEventListener("input",function(){
        this.value = this.value.replace(/[^0-9]/g, "");
    });
}

function validacao(){
    Nome = document.getElementById("nome").value;
    if(Nome == ""){
        alert("CAMPO NOME OBRIGATÓRIO!!!");
        document.getElementById("nome").style.borderColor="red";
        return false;
    }

    Email = document.getElementById("email").value;
    if(Email == ""){
        alert("CAMPO EMAIL OBRIGATÓRIO!!!");
            document.getElementById("email").style.borderColor="red";
            return false;
    }

    Senha = document.getElementById("senha").value;
    if(Senha == ""){
        alert("CAMPO SENHA OBRIGATÓRIO!!!");
        document.getElementById("senha").style.borderColor="red";
        return false;
    }

    return true;
}

/*function testar(){
Nome = document.getElementById("nome").value;
if(Nome == ""){
    alert("Campo NOME OBRIGATÓRIO!!!");
return false
}

Email = document.getElementById("email").value;
if(Email== ""){
    alert("CAMPO EMAIL OBRIGATÓRIO!!!");
    return false;
}

Senha = document.getElementById("senha").value;
if(Senha == ""){
    alert("CAMPO SENHA OBRIGATÓRIO!!!");
    return false;
}

Nascimento = document.getElementById("data").value;
if(Nascimento == ""){
    alert("CAMPO NASCIMENTO OBRIATÓRIO!!!");
    return false;
}

Idade = document.getElementById("idade").value;
if(Idade == ""){
    alert("")
}

}*/