window.onload = function (e) {

	var btnSenha = document.getElementById("btnSenha");
	var txtEmail = document.getElementById("txtEmail");

	txtEmail.focus();

	btnSenha.onclick = function (e) {

		e.preventDefault();
		var email = txtEmail.value;

		if (email == "") {
			exibirMensagemErro("Informe o e-mail.");
		}
		else {
			realizarLogin(email);
		}
	};

	function realizarLogin(email) {

		var data = JSON.stringify({
			"email": email
		});

		var xhr = new XMLHttpRequest();
		xhr.withCredentials = true;

		xhr.addEventListener("readystatechange", function () {
			if (this.readyState === 4) {

				var esqueceuSenhaResult = JSON.parse(this.responseText);

				if (esqueceuSenhaResult.sucesso) {
					alert("E-mail enviado com sucesso!");
				}
				else {
					exibirMensagemErro(esqueceuSenhaResult.mensagem);
				}
			}
		});

		xhr.open("POST", "https://localhost:44327/api/usuario/esqueceuSenha");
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