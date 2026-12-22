/* Menú principal y selección cooperativa local. */
window.configurarMenuPrincipal = function (escenario) {
  const actualizarMouseX = e => {
    const rect = escenario.canvas.getBoundingClientRect();
    window.apuntadoMouseX = (e.clientX - rect.left) * escenario.canvas.width / rect.width;
  };
  escenario.canvas.addEventListener('mousemove', actualizarMouseX);
  escenario.canvas.addEventListener('mousedown', e => { if (e.button === 0) { actualizarMouseX(e); window.mouseApuntando = true; } });
  escenario.canvas.addEventListener('mouseup', e => { if (e.button === 0) window.mouseApuntando = false; });
  escenario.canvas.addEventListener('mouseleave', () => { window.mouseApuntando = false; });
  escenario.canvas.addEventListener('pointercancel', () => { window.mouseApuntando = false; });
  escenario.canvas.addEventListener('contextmenu', () => { window.mouseApuntando = false; });
  window.addEventListener('mouseup', e => { if (e.button === 0) window.mouseApuntando = false; });
  window.addEventListener('blur', () => { window.mouseApuntando = false; });
  window.mouseApuntando = false;
  window.inmortalActivo = false;
  const menu = document.querySelector('#menu-principal');
  const multi = document.querySelector('#menu-multijugador');
  const botonMulti = document.querySelector('#boton-multijugador');
  const botonInicioMulti = document.querySelector('#iniciar-multijugador');
  const botonVolver = document.querySelector('#volver-menu-multi');
  const aviso = document.querySelector('#aviso-multijugador');
  const estadoMandos = document.querySelector('#estado-mandos');
  const botonesJugadores = [...document.querySelectorAll('[data-jugadores]')];
  const botonesJ1 = [...document.querySelectorAll('[data-j1]')];
  const codigo = document.querySelector('#codigo-inmortalidad');
  const estadoCodigo = document.querySelector('#estado-codigo');
  let cantidad = 2;
  let j1Teclado = true;
  const limpiarCodigo = () => { if (codigo) codigo.value = ''; if (estadoCodigo) estadoCodigo.textContent = ''; };
  window.limpiarCodigoInmortalidad = limpiarCodigo;
  if (codigo) {
    const bloquearAtajo = e => e.stopPropagation();
    codigo.addEventListener('keydown', bloquearAtajo);
    codigo.addEventListener('keyup', bloquearAtajo);
    codigo.addEventListener('input', () => {
      const valor = codigo.value.trim().toLowerCase();
      if (valor !== 'zbels' && valor !== 'final' && valor !== 'majake') return;
      codigo.value = '';
      window.audioFX?.reproducirClickUI();
      if (valor === 'zbels') {
        window.inmortalActivo = !window.inmortalActivo;
        estadoCodigo.textContent = window.inmortalActivo ? 'Inmortalidad ACTIVADA' : 'Inmortalidad DESACTIVADA';
      } else if (valor === 'final') {
        escenario.saltarAlJefeFinal?.();
        estadoCodigo.textContent = 'Salto a Jefe Final (enemigo12) ACTIVADO';
      } else if (valor === 'majake') {
        escenario.maxearAvion?.();
        estadoCodigo.textContent = 'Nave al MÁXIMO (Fase 7 + Bala ES) ACTIVADA';
      }
    });
  }
  const clic = () => window.audioFX?.reproducirClickUI();
  const mandosConectados = () => navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean).length : 0;
  const requeridos = () => j1Teclado ? cantidad - 1 : cantidad;
  const actualizarEstado = () => {
    const conectados = mandosConectados(), minimo = requeridos(), suficiente = conectados >= minimo;
    estadoMandos.textContent = `Mandos conectados: ${conectados}`;
    aviso.textContent = suficiente ? `Configuración lista: ${cantidad} jugadores.` : `Conecta al menos ${minimo} mando(s) PS4/PS5 y pulsa un botón.`;
    aviso.classList.toggle('valido', suficiente); botonInicioMulti.disabled = !suficiente;
    botonesJugadores.forEach(b => b.classList.toggle('seleccionado', Number(b.dataset.jugadores) === cantidad));
    botonesJ1.forEach(b => b.classList.toggle('seleccionado', (b.dataset.j1 === 'teclado') === j1Teclado));
  };
  const mostrarMulti = () => { clic(); window.menuMultiplayerActivo = true; menu.hidden = true; multi.hidden = false; actualizarEstado(); };
  const iniciarMulti = () => { actualizarEstado(); if (botonInicioMulti.disabled) return; clic(); window.apuntadoMouseX = undefined; window.mouseApuntando = false; escenario.jugadores.forEach(p => p.teclas = {}); window.menuMultiplayerActivo = false; multi.hidden = true; escenario.iniciarMultijugador(cantidad, j1Teclado); };
  window.iniciarPartida = () => { clic(); window.apuntadoMouseX = undefined; window.mouseApuntando = false; escenario.jugadores.forEach(p => p.teclas = {}); if (escenario.jugador) escenario.jugador.teclas = {}; window.menuMultiplayerActivo = false; multi.hidden = true; escenario.iniciarPartida(); menu.hidden = true; };
  window.menuMandoAceptar = () => { if (window.menuMultiplayerActivo) iniciarMulti(); else window.iniciarPartida?.(); };
  document.querySelector('#iniciar-partida').addEventListener('click', window.iniciarPartida);
  botonMulti.addEventListener('click', mostrarMulti);
  botonInicioMulti.addEventListener('click', iniciarMulti);
  botonVolver.addEventListener('click', () => { clic(); window.menuMultiplayerActivo = false; multi.hidden = true; menu.hidden = false; });
  botonesJugadores.forEach(b => b.addEventListener('click', () => { clic(); cantidad = Number(b.dataset.jugadores) === 3 ? 3 : 2; actualizarEstado(); }));
  botonesJ1.forEach(b => b.addEventListener('click', () => { clic(); j1Teclado = b.dataset.j1 === 'teclado'; actualizarEstado(); }));
  window.addEventListener('gamepadconnected', actualizarEstado); window.addEventListener('gamepaddisconnected', actualizarEstado);
  window.setInterval(() => { if (!multi.hidden) actualizarEstado(); }, 250); actualizarEstado();
};
