const API_AUTORES = 'http://66.175.217.102:3001/autores';

function agregarAutor() {
    let nombreInput = $('#nombre').val();
    let nacionalidadInput = $('#nacionalidad').val();
    let anioNacimientoInput = $('#anio_nacimiento').val();

    if (!nombreInput) {
        alert("Por favor, llena al menos el nombre.");
        return;
    }

    let nuevoAutor = {
        nombre: nombreInput,
        nacionalidad: nacionalidadInput || null,
        anio_nacimiento: anioNacimientoInput ? parseInt(anioNacimientoInput) : null
    };

    $.ajax({
        url: API_AUTORES,
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(nuevoAutor),
        success: function (resultado) {
            alert('Autor agregado con éxito');
            $('#nombre').val('');
            $('#nacionalidad').val('');
            $('#anio_nacimiento').val('');
            getAutores();
        },
        error: function () {
            alert('Error al conectar con el servidor.');
        }
    });
}

function limpiar() {
    $('#autores').html("");
}

function eliminarAutor(autorId) {
    let url = API_AUTORES + '/' + autorId;
    $.ajax({
        url: url,
        type: 'DELETE',
        success: function (resultado) {
            limpiar();
            getAutores();
        },
        error: function (error) {
            console.error('Hubo un error al eliminar:', error);
            alert('No se pudo eliminar el autor.');
        }
    });
}

function getAutores() {
    limpiar();
    $.ajax({
        url: API_AUTORES,
        cache: false,
        success: function (result) {
            $.each(result, function (index, autor) {
                var itemHtml = "<div class='col-12 col-sm-6 col-md-3'> <div class='card mb-4 shadow'><div class='card-body'><h5>" +
                    autor.nombre +
                    "</h5><h6 class='text-muted'>" +
                    (autor.nacionalidad ?? '-') +
                    "</h6><h6 class='text-muted'>Nac.: " +
                    (autor.anio_nacimiento ?? '-') +
                    "</h6></div><div class='card-footer bg-white d-flex justify-content-end'><button class='btn btn-sm btn-outline-danger' onclick='eliminarAutor(" +
                    autor.id +
                    ");'>Eliminar</button></div></div></div>";

                $('#autores').append(itemHtml);
            });
        },
        error: function () {
            alert('Error al obtener los autores.');
        }
    });
}
