window.onload = function (e) {

	var btnEntrar = document.getElementById("btnEntrar");
	var txtEmail = document.getElementById("txtEmail");
	var txtSenha = document.getElementById("txtSenha");

	txtEmail.focus();

	btnEntrar.onclick = function (e) {

		e.preventDefault();
		var email = txtEmail.value;
		var senha = txtSenha.value;

		if (email == "") {
			exibirMensagemErro("Informe o e-mail.");
		}
		else if (senha == "") {
			exibirMensagemErro("Informe a senha.");
		}
		else {
			realizarLogin(email, senha);
		}
	};

	function realizarLogin(email, senha) {

		//criando variável login para JSON
		//apenas exemplo - pode deixar como vem do Postman
		var login = {
			"email": email,
			"senha": senha
		};

		var data = JSON.stringify(login);

		var xhr = new XMLHttpRequest();
		xhr.withCredentials = true;

		xhr.addEventListener("readystatechange", function() {
			if (this.readyState === 4) {
				
				var loginResult = JSON.parse(this.responseText);

				if (loginResult.sucesso)
				{
					localStorage.setItem("usuarioGuid", loginResult.usuarioGuid);

					window.location.href = "home.html";

				}
				else
				{
					exibirMensagemErro(loginResult.mensagem);
				}
			}
		});

		xhr.open("POST", "https://localhost:44327/api/usuario/login");
		xhr.setRequestHeader("Content-Type", "application/json");

		xhr.send(data);
	}

	function exibirMensagemErro(mensagem) {

	var spnErro = document.getElementById("spnErro");

	spnErro.innerText = mensagem;

	spnErro.style.display = "block";

	setTimeout(function () {
			spnErro.style.display = "none";
		}, 5000)
	}
}