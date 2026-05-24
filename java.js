/* =============================================
   TECHZONE - JAVASCRIPT PRINCIPAL
   Archivo: java.js
   ============================================= */

/* ============================================
   1. ANIMACIONES AL HACER SCROLL (fade-in)
   ============================================ */
function activarFadeIn() {
  // Seleccionamos todos los elementos con clase fade-in
  var elementos = document.querySelectorAll('.fade-in');

  // Revisamos la posicion de cada elemento
  elementos.forEach(function(elemento) {
    var posicion = elemento.getBoundingClientRect().top;
    var alturaVentana = window.innerHeight;

    // Si el elemento esta visible en pantalla, le agregamos la clase "visible"
    if (posicion < alturaVentana - 80) {
      elemento.classList.add('visible');
    }
  });
}

// Ejecutar cuando la pagina carga y cuando el usuario hace scroll
window.addEventListener('scroll', activarFadeIn);
window.addEventListener('load', activarFadeIn);


/* ============================================
   2. CARRITO DE COMPRAS
   ============================================ */
var carrito = [];

function agregarCarrito(nombre, precio) {
  // Buscamos si el producto ya esta en el carrito
  var encontrado = false;

  for (var i = 0; i < carrito.length; i++) {
    if (carrito[i].nombre === nombre) {
      carrito[i].cantidad = carrito[i].cantidad + 1;
      encontrado = true;
      break;
    }
  }

  // Si no estaba, lo agregamos nuevo
  if (!encontrado) {
    carrito.push({
      nombre: nombre,
      precio: precio,
      cantidad: 1
    });
  }

  actualizarBadgeCarrito();
  mostrarNotificacion('✅ "' + nombre + '" agregado al carrito');
}

function actualizarBadgeCarrito() {
  var badge = document.getElementById('carrito-badge');
  if (badge) {
    // Calculamos la cantidad total de productos
    var total = 0;
    for (var i = 0; i < carrito.length; i++) {
      total = total + carrito[i].cantidad;
    }
    badge.textContent = total;
  }
}

function verCarrito() {
  if (carrito.length === 0) {
    alert('El carrito está vacío.\nAgregar productos desde la sección "Nuestros Productos".');
    return;
  }

  // Construimos el texto del carrito
  var texto = '🛒 CARRITO DE COMPRAS\n';
  texto = texto + '─────────────────────\n';

  var total = 0;
  for (var i = 0; i < carrito.length; i++) {
    var subtotal = carrito[i].precio * carrito[i].cantidad;
    total = total + subtotal;
    texto = texto + '• ' + carrito[i].nombre;
    texto = texto + ' x' + carrito[i].cantidad;
    texto = texto + ' = S/ ' + subtotal + '\n';
  }

  texto = texto + '─────────────────────\n';
  texto = texto + 'TOTAL: S/ ' + total + '\n\n';
  texto = texto + '¿Desea vaciar el carrito?';

  var vaciar = confirm(texto);
  if (vaciar) {
    carrito = [];
    actualizarBadgeCarrito();
    mostrarNotificacion('🗑️ Carrito vaciado');
  }
}


/* ============================================
   3. NOTIFICACION FLOTANTE
   ============================================ */
function mostrarNotificacion(texto) {
  // Eliminar notificacion anterior si existe
  var anterior = document.getElementById('notif-flotante');
  if (anterior) {
    anterior.remove();
  }

  // Crear nueva notificacion
  var notif = document.createElement('div');
  notif.id = 'notif-flotante';
  notif.textContent = texto;

  // Estilos de la notificacion
  notif.style.cssText = [
    'position: fixed',
    'bottom: 100px',
    'right: 30px',
    'background: #111827',
    'border: 1px solid #00d4ff',
    'color: #f0f4ff',
    'padding: 12px 20px',
    'border-radius: 10px',
    'font-size: 14px',
    'z-index: 9999',
    'box-shadow: 0 4px 20px rgba(0,212,255,0.25)',
    'animation: notifEntrar 0.3s ease',
    'font-family: Inter, sans-serif'
  ].join(';');

  document.body.appendChild(notif);

  // Quitar automaticamente despues de 2.5 segundos
  setTimeout(function() {
    if (notif.parentNode) {
      notif.style.opacity = '0';
      notif.style.transition = 'opacity 0.4s';
      setTimeout(function() { notif.remove(); }, 400);
    }
  }, 2500);
}


/* ============================================
   4. ANIMACION CONTADORES (seccion presentacion)
   ============================================ */
function animarContador(idElemento, valorFinal, duracion) {
  var elemento = document.getElementById(idElemento);
  if (!elemento) return;

  var inicio = 0;
  var pasos = 40; // numero de pasos de la animacion
  var incremento = valorFinal / pasos;
  var intervalo = duracion / pasos;

  var temporizador = setInterval(function() {
    inicio = inicio + incremento;

    if (inicio >= valorFinal) {
      inicio = valorFinal;
      clearInterval(temporizador);
    }

    elemento.textContent = Math.floor(inicio) + (valorFinal > 10 ? '+' : '');
  }, intervalo);
}

// Activar contadores cuando el elemento es visible
function revisarContadores() {
  var seccion = document.getElementById('presentacion');
  if (!seccion) return;

  var posicion = seccion.getBoundingClientRect().top;
  var alturaVentana = window.innerHeight;

  if (posicion < alturaVentana - 100) {
    // Solo animamos una vez
    window.removeEventListener('scroll', revisarContadores);

    animarContador('contador-clientes', 500, 1800);
    animarContador('contador-productos', 120, 1600);
    animarContador('contador-anos', 8, 1400);
    animarContador('contador-marcas', 25, 1500);
  }
}

window.addEventListener('scroll', revisarContadores);
window.addEventListener('load', revisarContadores);


/* ============================================
   4.5 IMAGENES INTERACTIVAS
   ============================================ */
function inicializarImagenesInteractivas() {
  // Obtener todas las imagenes con clase 'img-interactiva'
  var imagenes = document.querySelectorAll('.img-interactiva, .caja-foto img, .foto-item img');
  
  imagenes.forEach(function(img) {
    // Efecto de brillo y zoom al pasar el mouse
    img.addEventListener('mouseenter', function() {
      this.style.filter = 'brightness(1.1) saturate(1.2)';
      this.style.transform = 'scale(1.08) rotate(1deg)';
    });
    
    img.addEventListener('mouseleave', function() {
      this.style.filter = 'brightness(1) saturate(1)';
      this.style.transform = 'scale(1) rotate(0deg)';
    });
    
    // Efecto de seguimiento del mouse (parallax)
    img.addEventListener('mousemove', function(e) {
      var rect = this.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width;
      var y = (e.clientY - rect.top) / rect.height;
      var moveX = (x - 0.5) * 10;
      var moveY = (y - 0.5) * 10;
      
      this.style.transform = 'scale(1.08) translate(' + moveX + 'px, ' + moveY + 'px) rotate(1deg)';
    });
  });
}

// Ejecutar cuando carga la pagina y cuando se agregan elementos dinamicamente
window.addEventListener('load', inicializarImagenesInteractivas);
var observer = new MutationObserver(inicializarImagenesInteractivas);
observer.observe(document.body, { childList: true, subtree: true });


/* ============================================
   4.6 BOTON FLOTANTE DE WHATSAPP
   ============================================ */
function crearBotonWhatsApp() {
  // Crear contenedor del boton
  var botonContainer = document.createElement('div');
  botonContainer.id = 'whatsapp-container';
  
  // Numero de WhatsApp - PERSONALIZAR CON TU NUMERO
  // Formato: codigo pais + numero (ej: 51 para Peru)
  var numeroWhatsApp = '51970409089'; // Cambiar por tu numero
  var mensaje = 'Hola TechZone, estoy interesado en sus productos de electrónica.';
  var urlWhatsApp = 'https://wa.me/' + numeroWhatsApp + '?text=' + encodeURIComponent(mensaje);
  
  // Logo de WhatsApp SVG - Logo oficial
  var logoSVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="28" height="28"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004c-2.759 0-5.411 1.025-7.384 2.885l-.522-.27C4.751 5.009 7.565 2.324 11.051 2.324c4.495 0 8.326 3.169 9.125 7.408l-.596.31c-.788-3.645-4.168-6.445-8.529-6.445M11.051 21.676c-2.676 0-5.19-.799-7.29-2.286l.462-.237c1.906 1.385 4.122 2.105 6.828 2.105 4.495 0 8.326-3.169 9.125-7.408l.596-.31c-.799 4.239-4.63 7.136-9.125 7.136"/></svg>';
  
  botonContainer.innerHTML = '<a href="' + urlWhatsApp + '" target="_blank" title="Escribir a WhatsApp - TechZone" class="whatsapp-btn" data-tooltip="Contáctanos por WhatsApp">' + logoSVG + '</a>';
  
  // Agregar al cuerpo
  document.body.appendChild(botonContainer);
  
  // Agregar evento de click con feedback
  var boton = document.querySelector('.whatsapp-btn');
  if (boton) {
    boton.addEventListener('click', function() {
      mostrarNotificacion('💬 Abriendo WhatsApp...');
    });
    
    // Agregar efecto de tooltip mejorado
    boton.addEventListener('mouseenter', function() {
      var tooltip = document.createElement('div');
      tooltip.className = 'whatsapp-tooltip';
      tooltip.textContent = '💬 Contáctanos por WhatsApp';
      tooltip.style.cssText = [
        'position: absolute',
        'bottom: 75px',
        'right: 0',
        'background: rgba(0, 0, 0, 0.95)',
        'color: #25d366',
        'padding: 8px 12px',
        'border-radius: 6px',
        'font-size: 12px',
        'white-space: nowrap',
        'border: 1px solid #25d366',
        'animation: tooltipAparece 0.3s ease'
      ].join(';');
      boton.appendChild(tooltip);
      
      setTimeout(function() {
        if (tooltip.parentNode) tooltip.remove();
      }, 3000);
    });
  }
}

// Crear el boton cuando carga la pagina
window.addEventListener('load', crearBotonWhatsApp);


/* ============================================
   4.7 EFECTOS ADICIONALES PARA IMAGENES
   ============================================ */
function agregarEfectosGaleria() {
  var fotosItems = document.querySelectorAll('.foto-item');
  
  fotosItems.forEach(function(item, index) {
    // Efecto de clic para ampliacion
    item.addEventListener('click', function() {
      var img = this.querySelector('img');
      if (img) {
        mostrarImagenAmpliada(img.src, img.alt);
      }
    });
    
    // Efecto de stagger en la animacion
    item.style.animationDelay = (index * 0.1) + 's';
  });
}

// Modal para ampliar imagen
function mostrarImagenAmpliada(src, alt) {
  // Verificar si ya existe un modal
  var modalExistente = document.getElementById('modal-imagen');
  if (modalExistente) modalExistente.remove();
  
  // Crear modal
  var modal = document.createElement('div');
  modal.id = 'modal-imagen';
  modal.style.cssText = [
    'position: fixed',
    'top: 0',
    'left: 0',
    'right: 0',
    'bottom: 0',
    'background: rgba(0, 0, 0, 0.95)',
    'display: flex',
    'align-items: center',
    'justify-content: center',
    'z-index: 10000',
    'animation: fadeInModal 0.3s ease'
  ].join(';');
  
  modal.innerHTML = '<div style="position: relative; max-width: 80vw; max-height: 80vh;"><img src="' + src + '" alt="' + alt + '" style="width: 100%; height: auto; border-radius: 10px; box-shadow: 0 0 40px rgba(0, 212, 255, 0.5);"><button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: -40px; right: 0; background: none; border: none; color: #00d4ff; font-size: 28px; cursor: pointer; transition: color 0.2s;">✕</button></div>';
  
  modal.addEventListener('click', function(e) {
    if (e.target === this) this.remove();
  });
  
  document.body.appendChild(modal);
}

window.addEventListener('load', agregarEfectosGaleria);


/* ============================================
   5. FILTRO DE PRODUCTOS (pagina index.html)
   ============================================ */
function filtrar(categoria, boton) {
  var cajas = document.querySelectorAll('.caja');

  // Actualizar boton activo
  var botones = document.querySelectorAll('.filtros .filtro-btn');
  botones.forEach(function(btn) {
    btn.classList.remove('activo');
  });
  if (boton) boton.classList.add('activo');

  // Mostrar u ocultar cajas segun categoria
  cajas.forEach(function(caja) {
    var cat = caja.getAttribute('data-categoria');

    if (categoria === 'todos' || cat === categoria) {
      caja.style.display = 'block';
    } else {
      caja.style.display = 'none';
    }
  });
}


/* ============================================
   6. FORMULARIO DE CONTACTO
   ============================================ */
function enviarFormulario() {
  var nombre = document.getElementById('nombre');
  var correo = document.getElementById('correo');
  var mensaje = document.getElementById('mensaje');
  var mensajeEnviado = document.getElementById('mensaje-enviado');

  // Validacion basica
  if (!nombre || nombre.value.trim() === '') {
    alert('Por favor ingresa tu nombre.');
    if (nombre) nombre.focus();
    return;
  }

  if (!correo || correo.value.trim() === '') {
    alert('Por favor ingresa tu correo electrónico.');
    if (correo) correo.focus();
    return;
  }

  // Validacion de formato de correo
  var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexCorreo.test(correo.value)) {
    alert('El correo no tiene un formato válido.');
    correo.focus();
    return;
  }

  if (!mensaje || mensaje.value.trim() === '') {
    alert('Por favor escribe tu mensaje.');
    if (mensaje) mensaje.focus();
    return;
  }

  // Si todo esta bien, mostrar mensaje de exito
  if (mensajeEnviado) {
    mensajeEnviado.style.display = 'block';
  }

  // Limpiar campos
  nombre.value = '';
  correo.value = '';
  mensaje.value = '';

  // Ocultar mensaje de exito despues de 4 segundos
  setTimeout(function() {
    if (mensajeEnviado) {
      mensajeEnviado.style.display = 'none';
    }
  }, 4000);
}


/* ============================================
   7. BUSCADOR DE TABLA (pagina catalogo.html)
   ============================================ */
var filtroActivo = 'Todos';

function buscarProducto() {
  var buscador = document.getElementById('buscador');
  var textoInput = buscador ? buscador.value.toLowerCase() : '';

  var filas = document.querySelectorAll('#tabla-body tr');
  var cuenta = 0;

  filas.forEach(function(fila) {
    var textoCelda = fila.textContent.toLowerCase();
    var categoriaFila = fila.getAttribute('data-categoria');

    var coincideTexto = textoCelda.includes(textoInput);
    var coincideCategoria = filtroActivo === 'Todos' || categoriaFila === filtroActivo;

    if (coincideTexto && coincideCategoria) {
      fila.style.display = '';
      cuenta = cuenta + 1;
    } else {
      fila.style.display = 'none';
    }
  });

  // Actualizar contador
  var contador = document.getElementById('resultado-cuenta');
  if (contador) {
    contador.textContent = cuenta + ' producto' + (cuenta !== 1 ? 's' : '');
  }
}

function filtrarTabla(categoria, boton) {
  filtroActivo = categoria;

  // Actualizar boton activo
  var botones = document.querySelectorAll('.buscador-area .filtro-btn');
  botones.forEach(function(btn) {
    btn.classList.remove('activo');
  });
  if (boton) boton.classList.add('activo');

  // Re-aplicar busqueda con el nuevo filtro
  buscarProducto();
}


/* ============================================
   8. ORDENAR TABLA POR COLUMNA
   ============================================ */
var ordenAscendente = true;

function ordenarTabla(columna) {
  var tabla = document.getElementById('tabla');
  if (!tabla) return;

  var cuerpo = tabla.querySelector('tbody');
  var filas = Array.from(cuerpo.querySelectorAll('tr'));

  filas.sort(function(filaA, filaB) {
    var celdasA = filaA.querySelectorAll('td');
    var celdasB = filaB.querySelectorAll('td');

    if (!celdasA[columna] || !celdasB[columna]) return 0;

    var textoA = celdasA[columna].textContent.trim();
    var textoB = celdasB[columna].textContent.trim();

    // Si es precio, extraemos el numero
    if (columna === 3) {
      textoA = parseFloat(textoA.replace(/[^0-9.]/g, '')) || 0;
      textoB = parseFloat(textoB.replace(/[^0-9.]/g, '')) || 0;
      return ordenAscendente ? textoA - textoB : textoB - textoA;
    }

    // Si es stock (numero)
    if (columna === 4) {
      return ordenAscendente
        ? parseInt(textoA) - parseInt(textoB)
        : parseInt(textoB) - parseInt(textoA);
    }

    // Texto normal
    return ordenAscendente
      ? textoA.localeCompare(textoB, 'es')
      : textoB.localeCompare(textoA, 'es');
  });

  // Voltear el orden para el proximo clic
  ordenAscendente = !ordenAscendente;

  // Re-insertar las filas ordenadas
  filas.forEach(function(fila) {
    cuerpo.appendChild(fila);
  });
}


/* ============================================
   9. RESALTAR ENLACE ACTIVO EN NAVBAR
   ============================================ */
function marcarSeccionActiva() {
  var secciones = document.querySelectorAll('section[id]');
  var enlaces = document.querySelectorAll('.navbar-links a');
  var scrollActual = window.scrollY + 100;

  secciones.forEach(function(seccion) {
    var inicio = seccion.offsetTop;
    var fin = inicio + seccion.offsetHeight;

    if (scrollActual >= inicio && scrollActual < fin) {
      enlaces.forEach(function(enlace) {
        enlace.classList.remove('activo');
        // Comparamos el href con el id de la seccion
        if (enlace.getAttribute('href') === '#' + seccion.id) {
          enlace.classList.add('activo');
        }
      });
    }
  });
}

window.addEventListener('scroll', marcarSeccionActiva);


/* ============================================
   10. INICIALIZACION
   ============================================ */
document.addEventListener('DOMContentLoaded', function() {
  console.log('TechZone cargado correctamente ✓');
  activarFadeIn();
  revisarContadores();
});