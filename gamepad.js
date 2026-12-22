/* Soporte DualShock 4 / DualSense mediante la Gamepad API. */
(function () {
  const zonaMuerta = 0.15;
  const calibradoApuntado = new Map();

  function eje(valor) {
    if (Math.abs(valor) < zonaMuerta) return 0;
    const signo = Math.sign(valor);
    return signo * (Math.abs(valor) - zonaMuerta) / (1 - zonaMuerta);
  }

  window.actualizarMando = function (indice = 0) {
    const mandos = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [];
    const mando = mandos[indice];
    if (!mando) return { conectado: false, dx: 0, dy: 0, apuntado: 0, apuntadoActivo: false, disparo: false, cohete: false, ojiva: false, escudo: false, aceptar: false };
    const arriba = !!mando.buttons[12]?.pressed, abajo = !!mando.buttons[13]?.pressed;
    const izquierda = !!mando.buttons[14]?.pressed, derecha = !!mando.buttons[15]?.pressed;
    const dx = Math.max(-1, Math.min(1, eje(mando.axes[0] || 0) + (derecha ? 1 : 0) - (izquierda ? 1 : 0)));
    const dy = Math.max(-1, Math.min(1, eje(mando.axes[1] || 0) + (abajo ? 1 : 0) - (arriba ? 1 : 0)));
    const puedeApuntar = mando.mapping === 'standard';
    const stickDerecho = puedeApuntar ? (mando.axes[2] || 0) : 0, absStick = Math.abs(stickDerecho);
    const id = mando.index + ':' + mando.id;
    if (!calibradoApuntado.has(id) && absStick <= .15) calibradoApuntado.set(id, true);
    const apuntadoActivo = puedeApuntar && calibradoApuntado.has(id) && absStick >= .35;
    const apuntado = apuntadoActivo ? (absStick < .65 ? Math.PI / 180 * 16 : Math.PI / 180 * 32) * Math.sign(stickDerecho) : 0;
    const disparo = !!mando.buttons[5]?.pressed;
    const r2 = mando.buttons[7], cohete = !!r2 && (r2.pressed || r2.value > .5);
    const ojiva = !!mando.buttons[6]?.pressed || !!mando.buttons[1]?.pressed;
    const aceptar = !!mando.buttons[0]?.pressed;
    const escudo = !!mando.buttons[4]?.pressed;
    return { conectado: true, dx, dy, apuntado, apuntadoActivo, disparo, cohete, ojiva, escudo, aceptar };
  };

  window.addEventListener('gamepadconnected', e => { console.info(`Mando conectado: ${e.gamepad.id}`); });
  window.addEventListener('gamepaddisconnected', e => { console.info(`Mando desconectado: ${e.gamepad.id}`); });
})();
