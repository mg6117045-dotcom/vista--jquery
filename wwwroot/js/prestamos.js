const API_PRESTAMOS = 'http://66.175.217.102:3003/prestamos';

function agregarPrestamo() {
    let usuarioIdInput = $('#usuario_id').val();
    let libroIdInput = $('#libro_id').val();
    let fechaInput = $('#fecha_prestamo').val();

    if (!usuarioIdInput || !libroIdInput) {
        alert("Por favor, llena usuario_id y libro_id.");
        return;
    }

    let nuevoPrestamo = {
        usuario_id: parseInt(usuarioIdInput),
        libro_id: parseInt(libroIdInput)
    };

    if (fechaInput) {
        nuevoPrestamo.fecha_prestamo = fechaInput;
    }

    $.ajax({
        url: API_PRESTAMOS,
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(nuevoPrestamo),
        success: function (resultado) {
            alert('Préstamo agregado con éxito');
            $('#usuario_id').val('');
            $('#libro_id').val('');
            $('#fecha_prestamo').val('');
            getPrestamos();
        },
        error: function () {
            alert('Error al conectar con el servidor.');
        }
    });
}

function limpiar() {
    $('#prestamos').html("");
}

function eliminarPrestamo(prestamoId) {
    let url = API_PRESTAMOS + '/' + prestamoId;
    $.ajax({
        url: url,
        type: 'DELETE',
        success: function (resultado) {
            limpiar();
            getPrestamos();
        },
        error: function (error) {
            console.error('Hubo un error al eliminar:', error);
            alert('No se pudo eliminar el préstamo.');
        }
    });
}

function getPrestamos() {
    limpiar();
    $.ajax({
        url: API_PRESTAMOS,
        cache: false,
        success: function (result) {
            $.each(result, function (index, prestamo) {
                var itemHtml = "<div class='col-12 col-sm-6 col-md-3'> <div class='card mb-4 shadow'><div class='card-body'><h6>Usuario ID: " +
                    prestamo.usuario_id +
                    "</h6><h6>Libro ID: " +
                    prestamo.libro_id +
                    "</h6><h6 class='text-muted'>Fecha: " +
                    prestamo.fecha_prestamo +
                    "</h6></div><div class='card-footer bg-white d-flex justify-content-end'><button class='btn btn-sm btn-outline-danger' onclick='eliminarPrestamo(" +
                    prestamo.id +
                    ");'>Eliminar</button></div></div></div>";

                $('#prestamos').append(itemHtml);
            });
        },
        error: function () {
            alert('Error al obtener los préstamos.');
        }
    });
}
