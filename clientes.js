const ref = db.ref("clientes");

let editando = null;

$("#salvar").click(function (e) {
    e.preventDefault();

    let nome = $("#nome").val().toUpperCase();
    let email = $("#email").val().toLowerCase();

    if (nome === "" || email === "") {
        alert('Preencha todos os campos');
        return;
    }

    if(editando){
        ref.child(editando).update({ nome, email });
        editando = null;

        $("#salvar")
        .text("Salvar")
        .removeClass("btn-warning")
        .addClass("btn-primary");
    } else {
        ref.push({ nome, email });
    }

    limpar();
});

ref.on("value", dados_tabela => {
    $("#lista").empty();

    $("#lista").append(`
        <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>E-mail</th>
            <th colspan="2">Opções</th>
        </tr>
    `);

    dados_tabela.forEach(registro => {
        let reg = registro.val();
        let id = registro.key;

        $("#lista").append(`
            <tr>
                <td>${id}</td>
                <td>${reg.nome}</td>
                <td>${reg.email}</td>
                <td>
                    <button class="btn btn-danger btn-sm deletar" data-id="${id}">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
                <td>
                    <button class="btn btn-warning btn-sm editar" 
                    data-id="${id}" 
                    data-nome="${reg.nome}" 
                    data-email="${reg.email}">
                        <i class="bi bi-pencil"></i>
                    </button>
                </td>
            </tr>
        `);
    });

    $(".deletar").click(function() {
        let id = $(this).data("id");
        ref.child(id).remove();
    });

    $(".editar").click(function() {
        editando = $(this).data("id");

        $("#nome").val($(this).data("nome"));
        $("#email").val($(this).data("email"));

        $("#salvar")
        .text("Atualizar")
        .removeClass("btn-primary")
        .addClass("btn-warning");
    });
});

function limpar() {
    $("#nome").val("");
    $("#email").val("");
}
