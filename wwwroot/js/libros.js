const API_LIBROS = 'http://66.175.217.102:3000/libros';

function agregarLibro() {
    let tituloInput = $('#titulo').val();
    let autorIdInput = $('#autor_id').val();
    let anioInput = $('#anio').val();

    if (!tituloInput || !autorIdInput) {
        alert("Por favor, llena al menos título y autor_id.");
        return;
    }

    let nuevoLibro = {
        titulo: tituloInput,
        autor_id: parseInt(autorIdInput),
        anio: anioInput ? parseInt(anioInput) : null
    };

    $.ajax({
        url: API_LIBROS,
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(nuevoLibro),
        success: function (resultado) {
            alert('Libro agregado con éxito');
            $('#titulo').val('');
            $('#autor_id').val('');
            $('#anio').val('');
            getLibros();
        },
        error: function () {
            alert('Error al conectar con el servidor.');
        }
    });
}

function limpiar() {
    $('#libros').html("");
}

function eliminarLibro(libroId) {
    let url = API_LIBROS + '/' + libroId;
    $.ajax({
        url: url,
        type: 'DELETE',
        success: function (resultado) {
            limpiar();
            getLibros();
        },
        error: function (error) {
            console.error('Hubo un error al eliminar:', error);
            alert('No se pudo eliminar el libro.');
        }
    });
}

function getLibros() {
    limpiar();
    $.ajax({
        url: API_LIBROS,
        cache: false,
        success: function (result) {
            $.each(result, function (index, libro) {
                var itemHtml = "<div class='col-12 col-sm-6 col-md-3'> <div class='card mb-4 shadow border-primary'><div class='card-body'><h5>" +
                    libro.titulo +
                    "</h5><h6 class='text-muted'>Autor ID: " +
                    libro.autor_id +
                    "</h6><h6 class='text-muted'>Año: " +
                    (libro.anio ?? '-') +
                    "</h6></div><div class='card-footer bg-white d-flex justify-content-end'><button class='btn btn-sm btn-outline-danger' onclick='eliminarLibro(" +
                    libro.id +
                    ");'>Eliminar</button></div></div></div>";

                $('#libros').append(itemHtml);
            });
        },
        error: function () {
            alert('Error al obtener los libros.');
        }
    });
}
