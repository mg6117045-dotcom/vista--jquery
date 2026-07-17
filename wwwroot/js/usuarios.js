const API_USUARIOS = 'http://66.175.217.102:3002/usuarios';

function agregarUsuario() {
    let nombreInput = $('#nombre').val();
    let emailInput = $('#email').val();
    let telefonoInput = $('#telefono').val();

    if (!nombreInput || !emailInput) {
        alert("Por favor, llena al menos nombre y email.");
        return;
    }

    let nuevoUsuario = {
        nombre: nombreInput,
        email: emailInput,
        telefono: telefonoInput || null
    };

    $.ajax({
        url: API_USUARIOS,
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(nuevoUsuario),
        success: function (resultado) {
            alert('Usuario agregado con éxito');
            $('#nombre').val('');
            $('#email').val('');
            $('#telefono').val('');
            getUsuarios();
        },
        error: function () {
            alert('Error al conectar con el servidor.');
        }
    });
}

function limpiar() {
    $('#usuarios').html("");
}

function eliminarUsuario(usuarioId) {
    let url = API_USUARIOS + '/' + usuarioId;
    $.ajax({
        url: url,
        type: 'DELETE',
        success: function (resultado) {
            limpiar();
            getUsuarios();
        },
        error: function (error) {
            console.error('Hubo un error al eliminar:', error);
            alert('No se pudo eliminar el usuario.');
        }
    });
}

function getUsuarios() {
    limpiar();
    $.ajax({
        url: API_USUARIOS,
        cache: false,
        success: function (result) {
            $.each(result, function (index, usuario) {
                var itemHtml = "<div class='col-12 col-sm-6 col-md-3'> <div class='card mb-4 shadow'><div class='card-body'><h5>" +
                    usuario.nombre +
                    "</h5><h6 class='text-muted'>" +
                    usuario.email +
                    "</h6><h6 class='text-muted'>" +
                    (usuario.telefono ?? '-') +
                    "</h6></div><div class='card-footer bg-white d-flex justify-content-end'><button class='btn btn-sm btn-outline-danger' onclick='eliminarUsuario(" +
                    usuario.id +
                    ");'>Eliminar</button></div></div></div>";

                $('#usuarios').append(itemHtml);
            });
        },
        error: function () {
            alert('Error al obtener los usuarios.');
        }
    });
}
