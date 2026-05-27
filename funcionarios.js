const ref = db.ref("funcionarios");

let editando = null;

function atualizarBotao(){
    if(editando){
        $("#salvar")
        .text("Atualizar")
        .removeClass("btn-primary")
        .addClass("btn-warning");
    } else {
        $("#salvar")
        .text("Salvar")
        .removeClass("btn-warning")
        .addClass("btn-primary");
    }
}

$("#salvar").click(function () {

    let nome = $("#nome").val();
    let email = $("#email").val();
    let cargo = $("#cargo").val();

    if(nome === "" || email === "" || cargo === ""){
        alert("Preencha todos os campos!");
        return;
    }

    if(editando){
        ref.child(editando).update({
            nome,
            email,
            cargo
        });

        editando = null;
    } else {
        ref.push({
            nome,
            email,
            cargo
        });
    }

    limpar();
    atualizarBotao();
});

ref.on("value", dados => {

    $("#lista").html(`
        <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Cargo</th>
            <th colspan="2">Opções</th>
        </tr>
    `);

    dados.forEach(item => {

        let id = item.key;
        let reg = item.val();

        $("#lista").append(`
            <tr>
                <td>${id}</td>
                <td>${reg.nome}</td>
                <td>${reg.email}</td>
                <td>${reg.cargo}</td>

                <td>
                    <button class="btn btn-warning btn-sm editar"
                    data-id="${id}"
                    data-nome="${reg.nome}"
                    data-email="${reg.email}"
                    data-cargo="${reg.cargo}">
                    Editar
                    </button>
                </td>

                <td>
                    <button class="btn btn-danger btn-sm deletar"
                    data-id="${id}">
                    Excluir
                    </button>
                </td>
            </tr>
        `);
    });

    $(".deletar").click(function(){

        let id = $(this).data("id");
        ref.child(id).remove();

    });

    $(".editar").click(function(){

        editando = $(this).data("id");

        $("#nome").val($(this).data("nome"));
        $("#email").val($(this).data("email"));
        $("#cargo").val($(this).data("cargo"));

        atualizarBotao();

    });

});

function limpar(){
    $("#nome").val("");
    $("#email").val("");
    $("#cargo").val("");
}
