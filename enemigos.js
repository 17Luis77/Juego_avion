/* Enemigos y combate: configuraciones separadas para ampliar el catálogo fácilmente. */
const TIPOS_ENEMIGO = {
  enemigo1: { src: 'assets/enemigo1.png', ancho: 64, alto: 41, vida: 30, velocidad: 72, cadencia: 2.2, puntos: 100 },
  enemigo2: { src: 'assets/enemigo2.png', ancho: 86, alto: 54, vida: 80, velocidad: 38, cadencia: 3.1, puntos: 300 },
  enemigo3: { src: 'assets/enemigo3.png', ancho: 92, alto: 91, vida: 150, velocidad: 25, cadencia: 3.6, puntos: 550, bala: 'bala2' },
  enemigo4: { src: 'assets/enemigo4.png', ancho: 76, alto: 75, vida: 220, velocidad: 62, cadencia: 2.4, puntos: 800, bala: 'bala2', cohete: true },
  enemigo5: { src: 'assets/enemigo5.png', ancho: 82, alto: 70, vida: 300, velocidad: 78, cadencia: 2.1, puntos: 1100, bala: 'bala3', cohete: 'cohete2' }
  ,enemigo6: { src: 'assets/enemigo6.png', ancho: 76, alto: 106, vida: 450, velocidad: 92, cadencia: 2.5, puntos: 1600, bala: 'bala4', cohete: 'cohete3' },
  enemigo7: { src: 'assets/enemigo7.png', ancho: 115, alto: 96, vida: 5000, velocidad: 185, cadencia: .55, puntos: 25000, jefe: true },
  enemigo8: { src: 'assets/enemigo8.png', ancho: 88, alto: 56, vida: 650, velocidad: 112, cadencia: 1.55, puntos: 2400, bala: 'bala5', cohete: 'cohete3', rotacion: 0 },
  enemigo9: { src: 'assets/enemigo9.png', ancho: 138, alto: 129, vida: 8400, velocidad: 215, cadencia: .40, puntos: 50000, jefe: true },
  enemigo10: { src: 'assets/enemigo10.png', ancho: 78, alto: 78, vida: 850, velocidad: 138, cadencia: 1.35, puntos: 3000, bala: 'bala6' },
  enemigo11: { src: 'assets/enemigo11.png', ancho: 84, alto: 84, vida: 1100, velocidad: 128, cadencia: 1.65, puntos: 4200, bala: 'bala6' }
  ,enemigo12: { src: 'assets/enemigo12.png', ancho: 165, alto: 163, vida: 17100, velocidad: 235, cadencia: .42, puntos: 100000, jefe: true, rotacion: Math.PI }
};

class ProyectilEnemigo {
  constructor(x, y, tipo = 'bala1', opciones = {}) { this.imagen = cargarSprite(`assets/${tipo}.png`); this.x = x; this.y = y; this.tipo = tipo; this.vivo = true; this.impacto = false; this.fueraDePantalla = false; this.velocidad = tipo === 'cohete1' ? 175 : tipo === 'cohete2' ? 200 : tipo === 'cohete3' ? 220 : tipo === 'energia1' ? 285 : tipo === 'energia2' ? 330 : tipo === 'ojiva1' ? 284 : tipo === 'bala2' ? 310 : tipo === 'bala3' ? 350 : tipo === 'bala4' ? 390 : tipo === 'bala5' ? 470 : tipo === 'bala6' ? 540 : tipo === 'bala7' ? 600 : 250; this.dano = tipo === 'cohete1' ? 35 : tipo === 'cohete2' ? 45 : tipo === 'cohete3' ? 60 : tipo === 'energia1' ? 70 : tipo === 'energia2' ? 105 : tipo === 'ojiva1' ? 95 : tipo === 'bala2' ? 20 : tipo === 'bala3' ? 30 : tipo === 'bala4' ? 45 : tipo === 'bala5' ? 40 : tipo === 'bala6' ? 55 : tipo === 'bala7' ? 65 : 10; this.vx = opciones.vx || 0; this.angulo = opciones.angulo ?? 0; this.guiado = opciones.guiado || 0; this.objetivo = opciones.objetivo || null; this.canvasWidth = opciones.canvasWidth || 480; this.canvasHeight = opciones.canvasHeight || 800; this.edad = 0; }
  actualizar(dt) { this.edad += dt; if (this.guiado && this.objetivo && this.edad >= .18 && this.edad < 1.2) { const deseado = Math.atan2(this.objetivo.x - this.x, this.objetivo.y - this.y); let delta = ((deseado - this.angulo + Math.PI * 3) % (Math.PI * 2)) - Math.PI; delta = Math.max(-this.guiado * dt, Math.min(this.guiado * dt, delta)); this.angulo += delta; } this.velocidad += this.tipo.startsWith('cohete') ? 18 * dt : 0; this.vxMovimiento = Math.sin(this.angulo) * this.velocidad + this.vx; this.vyMovimiento = Math.cos(this.angulo) * this.velocidad; this.x += this.vxMovimiento * dt; this.y += this.vyMovimiento * dt; if (this.y > this.canvasHeight + 70 || this.x < -60 || this.x > this.canvasWidth + 60) { this.vivo = false; this.fueraDePantalla = true; } }
    dibujar(ctx) {
      if (!this.imagen.complete) return;
      /* Estos tres proyectiles conservan el PNG original, sin filtros ni opacidad. */
      const fielAlSprite = this.tipo === 'bala7' || this.tipo === 'energia1' || this.tipo === 'energia2';
      const img = fielAlSprite ? this.imagen : (this.imagen.procesada || this.imagen);
      const energia2 = this.tipo === 'energia2';
      const ancho = this.tipo === 'bala7' ? 18 : energia2 ? 46 : this.tipo === 'energia1' ? 34 : this.tipo === 'bala6' ? 16 : this.tipo === 'cohete1' ? 44 : this.tipo === 'cohete2' ? 46 : this.tipo === 'cohete3' ? 50 : this.tipo === 'ojiva1' ? 65 : this.tipo === 'bala5' ? 14 : this.tipo === 'bala4' ? 16 : this.tipo === 'bala3' ? 14 : this.tipo === 'bala2' ? 12 : 10;
      const alto = this.tipo === 'bala7' ? 36 : energia2 ? 46 : this.tipo === 'energia1' ? 34 : this.tipo === 'bala6' ? 32 : this.tipo === 'cohete1' ? 24 : this.tipo === 'cohete2' ? 26 : this.tipo === 'cohete3' ? 28 : this.tipo === 'ojiva1' ? 34 : this.tipo === 'bala5' ? 24 : this.tipo === 'bala4' ? 22 : this.tipo === 'bala3' ? 20 : this.tipo === 'bala2' ? 18 : 16;
      ctx.save(); ctx.translate(this.x, this.y);
      if (this.tipo === 'bala6' || this.tipo === 'bala7') {
        /* El PNG apunta hacia arriba: lo alineamos con atan2(vy, vx). */
        const direccion = Math.atan2(this.vyMovimiento ?? Math.cos(this.angulo), this.vxMovimiento ?? Math.sin(this.angulo));
        ctx.rotate(direccion + Math.PI / 2);
      } else if (this.tipo.startsWith('cohete') || this.tipo === 'ojiva1') ctx.rotate(Math.atan2(this.vyMovimiento ?? Math.cos(this.angulo), this.vxMovimiento ?? Math.sin(this.angulo)));
      else ctx.rotate(Math.PI / 2 + this.angulo);
      const sinFiltro = fielAlSprite || this.tipo === 'bala5';
      if (!sinFiltro) ctx.filter = this.tipo.startsWith('cohete') || this.tipo === 'ojiva1' ? 'saturate(1.4)' : 'sepia(1) saturate(4) hue-rotate(300deg)';
      ctx.drawImage(img, -ancho / 2, -alto / 2, ancho, alto); ctx.restore();
    }
}

function aplicarDanioOndasOjiva(gestor, equipo = gestor.modoCooperativo ? gestor.jugadores : [gestor.jugador], tiempo = gestor.tiempoActual || 0) {
  gestor.explosiones.filter(e => e.kind === 'ojiva' && e.t <= 1.5).forEach(e => {
    const origen = e.origen || (e.golpeados instanceof Set ? 'enemigo' : 'jugador');
    e.golpeados ||= new Set();
    const radio = Math.min(110, 20 + Math.max(0, e.t) / .2 * 90);
    if (origen === 'enemigo') {
      equipo.filter(Boolean).forEach(jugador => { if (jugador.vida > 0 && !e.golpeados.has(jugador) && Math.hypot(jugador.x - e.x, jugador.y - e.y) <= radio) { e.golpeados.add(jugador); jugador.recibirDanio(95); } });
      return;
    }
    gestor.enemigos.forEach(enemigo => {
      if (!enemigo.murio && !e.golpeados.has(enemigo) && Math.hypot(enemigo.x - e.x, enemigo.y - e.y) <= radio) {
        e.golpeados.add(enemigo);
        if (enemigo.recibirDanio(300)) gestor.registrarDestruccion(enemigo, equipo, tiempo);
      }
    });
  });
}

class Enemigo {
  constructor(canvas, tipo, x) { this.canvas = canvas; this.tipo = tipo; this.config = TIPOS_ENEMIGO[tipo]; this.imagen = cargarSprite(this.config.src); this.x = x; this.y = -35; this.vida = this.config.vida; this.maxVida = this.vida; this.fase = Math.random() * 7; this.tiempo = 0; this.destello = 0; this.esquivaTimer = 0; this.esquivaDir = 1; this.ultimoDisparo = 0; this.ataqueAlterno = 0; this.burstRemaining = 0; this.burstNext = 0; this.objetivoX = x; this.objetivoY = 80; this.nuevoObjetivo(); }
  nuevoObjetivo() { const margen = this.config.ancho / 2 + 8; this.objetivoX = margen + Math.random() * (this.canvas.width - margen * 2); this.objetivoY = 35 + Math.random() * (this.canvas.height * .48 - 35); }
  actualizar(dt, tiempo, jugador) {
    this.tiempo = tiempo; this.destello = Math.max(0, this.destello - dt); const dx = this.objetivoX - this.x, dy = this.objetivoY - this.y, distancia = Math.hypot(dx, dy); if (distancia < 8 || tiempo - (this.cambioObjetivo || 0) > 4) { this.nuevoObjetivo(); this.cambioObjetivo = tiempo; } else { this.x += dx / distancia * this.config.velocidad * dt; this.y += dy / distancia * this.config.velocidad * dt; }
    this.x = Math.max(this.config.ancho / 2, Math.min(this.canvas.width - this.config.ancho / 2, this.x)); this.y = Math.max(35, Math.min(this.canvas.height * .48, this.y));
    const disparos = [];
    if (this.tipo === 'enemigo9' && this.burstRemaining > 0) {
      this.ultimoDisparo = tiempo;
      if (tiempo >= this.burstNext) {
        this.burstRemaining--;
        this.burstNext = tiempo + .09;
        const anguloJugador = Math.atan2(jugador.x - this.x, jugador.y - this.y);
        disparos.push(new ProyectilEnemigo(this.x, this.y + this.config.alto / 2, 'bala5', { angulo: anguloJugador }));
        if (window.audioFX) window.audioFX.disparoEnemigo();
      }
      return disparos;
    }
    if (this.y > 15 && this.burstRemaining === 0 && tiempo - this.ultimoDisparo > this.config.cadencia) {
      const origenY = this.y + this.config.alto / 2;
      if (this.tipo === 'enemigo9') {
        const roll = Math.random();
        const anguloJugador = Math.atan2(jugador.x - this.x, jugador.y - this.y);
        if (roll < .30) {
          const cantidad = 1 + Math.floor(Math.random() * 3);
          for (let i = 0; i < cantidad; i++) {
            const angulo = anguloJugador + (cantidad === 1 ? 0 : (i - (cantidad - 1) / 2) * .24);
            disparos.push(new ProyectilEnemigo(this.x, origenY, 'bala5', { angulo }));
          }
        } else if (roll < .58) {
          const rafaga = 3 + Math.floor(Math.random() * 3);
          disparos.push(new ProyectilEnemigo(this.x, origenY, 'bala5', { angulo: anguloJugador }));
          this.burstRemaining = rafaga - 1;
          this.burstNext = tiempo + .09;
        } else if (roll < .80) {
          disparos.push(new ProyectilEnemigo(this.x - 44, origenY, 'cohete3', { objetivo: jugador, guiado: .7, angulo: 0 }));
          disparos.push(new ProyectilEnemigo(this.x + 44, origenY, 'cohete3', { objetivo: jugador, guiado: .7, angulo: 0 }));
        } else {
          disparos.push(new ProyectilEnemigo(this.x, origenY, 'ojiva1', { angulo: anguloJugador }));
          if (window.audioFX) window.audioFX.ojivaJugador();
        }
      } else if (this.config.jefe) {
        const patron = Math.floor(Math.random() * 2); if (patron === 0) { const cantidad = 1 + Math.floor(Math.random() * 3); for (let i = 0; i < cantidad; i++) { const angulo = cantidad === 1 ? 0 : (i - (cantidad - 1) / 2) * .22; disparos.push(new ProyectilEnemigo(this.x, origenY - i * 10, 'bala5', { angulo })); } } else { disparos.push(new ProyectilEnemigo(this.x - 36, origenY, 'cohete3', { objetivo: jugador, guiado: .7, angulo: 0 })); disparos.push(new ProyectilEnemigo(this.x + 36, origenY, 'cohete3', { objetivo: jugador, guiado: .7, angulo: 0 })); }
      } else if (this.tipo === 'enemigo8') {
        const tipo = Math.random() < .5 ? 'bala5' : 'cohete3'; const dobles = Math.random() < .5; const separacion = 25; disparos.push(new ProyectilEnemigo(this.x, origenY, tipo, { objetivo: jugador, guiado: tipo === 'cohete3' ? .5 : 0, angulo: 0 })); if (dobles) disparos.push(new ProyectilEnemigo(this.x - separacion, origenY, tipo, { objetivo: jugador, guiado: tipo === 'cohete3' ? .5 : 0, angulo: 0 }));
      } else {
        let tipo = this.config.bala || 'bala1'; if (this.config.cohete === 'cohete3') { tipo = this.ataqueAlterno ? 'cohete3' : 'bala4'; this.ataqueAlterno = 1 - this.ataqueAlterno; } else if (this.config.cohete === 'cohete2') { tipo = this.ataqueAlterno ? 'cohete2' : 'bala3'; this.ataqueAlterno = 1 - this.ataqueAlterno; } else if (this.config.cohete) { tipo = this.ataqueAlterno ? 'cohete1' : 'bala2'; this.ataqueAlterno = 1 - this.ataqueAlterno; } disparos.push(new ProyectilEnemigo(this.x, origenY, tipo));
      }
      if (disparos.length && window.audioFX) { window.audioFX.disparoEnemigo(); if (disparos.some(p => p.tipo.startsWith('cohete'))) window.audioFX.misilEnemigo(); }
      this.ultimoDisparo = tiempo;
    }
    return disparos;
  }
  recibirDanio(dano) { this.vida -= dano; this.destello = .1; return this.vida <= 0; }
  dibujarSombra(ctx, altitud) { const cercania = 1 - Math.min(1, altitud / 3500); ctx.save(); ctx.globalAlpha = .2 * cercania; ctx.translate(this.x + 7 + (1 - cercania) * 8, this.y + this.config.alto * .45 + 7); ctx.scale(1, .45); ctx.fillStyle = '#07111d'; ctx.beginPath(); ctx.ellipse(0, 0, this.config.ancho * .36, 10, 0, 0, 7); ctx.fill(); ctx.restore(); }
  dibujar(ctx, altitud) { this.dibujarSombra(ctx, altitud); if (!this.imagen.complete) return; const img = this.imagen.procesada || this.imagen; ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.config.rotacion ?? Math.PI); if (this.destello) ctx.filter = 'brightness(3)'; ctx.drawImage(img, -this.config.ancho / 2, -this.config.alto / 2, this.config.ancho, this.config.alto); ctx.restore(); if (this.vida < this.maxVida) { const w = this.config.ancho, p = Math.max(0, this.vida / this.maxVida); ctx.fillStyle = 'rgba(5,10,18,.75)'; ctx.fillRect(this.x - w / 2, this.y + this.config.alto / 2 + 5, w, 4); ctx.fillStyle = this.tipo === 'enemigo2' ? '#f1a44c' : '#65e07b'; ctx.fillRect(this.x - w / 2, this.y + this.config.alto / 2 + 5, w * p, 4); } }
}

const dibujarEnemigoBase = Enemigo.prototype.dibujar;
Enemigo.prototype.dibujar = function (ctx, altitud) {
  if (this.tipo === 'enemigo12' && this.esquivaTimer > 0) {
    const pulso = Math.sin((this.esquivaTimer / .26) * Math.PI);
    const rotacionOriginal = this.config.rotacion;
    this.config.rotacion = (rotacionOriginal ?? Math.PI) + this.esquivaDir * .22 * pulso;
    ctx.save(); ctx.globalAlpha = .16 + pulso * .2; ctx.strokeStyle = this.esquivaDir < 0 ? '#72eaff' : '#d58cff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(this.x - this.esquivaDir * 18, this.y + 12, 28 + pulso * 12, 9, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    dibujarEnemigoBase.call(this, ctx, altitud);
    this.config.rotacion = rotacionOriginal;
    return;
  }
  dibujarEnemigoBase.call(this, ctx, altitud);
};

/* Ataques avanzados: cola de ráfaga para bala6 y elección exclusiva de energía en enemigo11. */
const actualizarEnemigoBase = Enemigo.prototype.actualizar;
function objetivoEnemigo(enemigo, jugador) {
  const gestor = enemigo.gestor;
  if (!gestor?.modoCooperativo) return jugador;
  const vivos = (gestor.jugadores || []).filter(j => j && j.vida > 0);
  if (!vivos.length) return jugador;
  /* El objetivo más cercano evita que todos los enemigos se concentren siempre en J1. */
  return vivos.reduce((candidato, actual) => {
    const dc = Math.hypot(candidato.x - enemigo.x, candidato.y - enemigo.y);
    const da = Math.hypot(actual.x - enemigo.x, actual.y - enemigo.y);
    return da < dc ? actual : candidato;
  });
}
Enemigo.prototype.actualizar = function (dt, tiempo, jugador) {
  jugador = objetivoEnemigo(this, jugador);
  if (this.tipo === 'enemigo12') {
    const disparos = [];
    this.destello = Math.max(0, this.destello - dt);
    this.esquivaTimer = Math.max(0, this.esquivaTimer - dt);
    const dx = jugador.x - this.x, dy = jugador.y - this.y;
    /* Navegación libre 2D: el jefe puede avanzar, retroceder y desplazarse
       en diagonal dentro de toda su zona superior. */
    const mitadAncho = this.config.ancho / 2, mitadAlto = this.config.alto / 2;
    const minX = 22, maxX = Math.max(minX + 40, this.canvas.width - 22);
    const minY = 34, maxY = Math.max(minY + 40, this.canvas.height * .46);
    const distanciaObjetivo = Math.hypot(this.objetivoX - this.x, this.objetivoY - this.y);
    const enBorde = this.x <= minX + 1 || this.x >= maxX - 1 || this.y <= minY + 1 || this.y >= maxY - 1;
    if (!this.objetivoJefe12 || distanciaObjetivo < 12 || enBorde || tiempo - (this.cambioObjetivo || 0) > 2.8) {
      if (Math.random() < .35) {
        const esquinas = [[minX, minY], [maxX, minY], [minX, maxY], [maxX, maxY]];
        const esquina = esquinas[Math.floor(Math.random() * esquinas.length)];
        this.objetivoX = esquina[0]; this.objetivoY = esquina[1];
      } else {
        this.objetivoX = minX + Math.random() * (maxX - minX);
        this.objetivoY = minY + Math.random() * (maxY - minY);
      }
      this.cambioObjetivo = tiempo;
      this.objetivoJefe12 = true;
    }
    const mx = this.objetivoX - this.x, my = this.objetivoY - this.y, md = Math.hypot(mx, my) || 1;
    const velocidad = this.config.velocidad * (0.82 + Math.sin(tiempo * 1.7) * .08);
    this.vxJefe12 = mx / md * velocidad;
    this.vyJefe12 = my / md * velocidad;
    this.x += this.vxJefe12 * dt;
    this.y += this.vyJefe12 * dt;
    const jugadoresObjetivo = this.gestor?.modoCooperativo ? this.gestor.jugadores : [jugador];
    const proyectilesJugador = jugadoresObjetivo.flatMap(p => p?.proyectiles || []);
    const amenaza = proyectilesJugador.find(p => p.vivo && p.y < this.y + 210 && p.y > this.y - 20 && Math.abs(p.x - this.x) < 95);
    if (amenaza && this.esquivaTimer <= 0 && tiempo - (this.ultimoEsquive || 0) > .42) {
      const direccion = amenaza.x <= this.x ? 1 : -1;
      this.esquivaTimer = .26; this.esquivaDir = direccion;
      this.objetivoJefe12 = false;
      this.ultimoEsquive = tiempo;
    }
    if (this.esquivaTimer > 0) this.x += Math.sin((this.esquivaTimer / .26) * Math.PI) * 260 * this.esquivaDir * dt;
    if (this.x <= minX) { this.x = minX; this.objetivoJefe12 = false; }
    else if (this.x >= maxX) { this.x = maxX; this.objetivoJefe12 = false; }
    if (this.y <= minY) { this.y = minY; this.objetivoJefe12 = false; }
    else if (this.y >= maxY) { this.y = maxY; this.objetivoJefe12 = false; }
    if (this.burstRemaining > 0 && tiempo >= this.burstNext) {
      this.burstRemaining--;
      this.burstNext = tiempo + .085;
      const bala = new ProyectilEnemigo(this.x, this.y + this.config.alto / 2, 'bala7', { angulo: this.burstAngle });
      if (window.audioFX) window.audioFX.bala6();
      return [bala];
    }
    if (this.y > 15 && tiempo - this.ultimoDisparo > this.config.cadencia) {
      const patron = Math.floor(Math.random() * 3), angulo = Math.atan2(dx, dy), origenY = this.y + this.config.alto / 2;
      if (Math.random() < .2) {
        this.burstRemaining = 6;
        this.burstNext = tiempo + .085;
        this.burstAngle = angulo;
        disparos.push(new ProyectilEnemigo(this.x, origenY, 'bala7', { angulo }));
        if (window.audioFX) window.audioFX.bala6();
        this.ultimoDisparo = tiempo;
        return disparos;
      }
      if (patron === 0) [angulo - .18, angulo + .18].forEach(a => disparos.push(new ProyectilEnemigo(this.x, origenY, 'bala7', { angulo: a })));
      else if (patron === 1) for (let i = 0; i < 4; i++) disparos.push(new ProyectilEnemigo(this.x, origenY, 'bala7', { angulo: angulo + (i - 1.5) * .22 }));
      else { const tipo = Math.random() < .5 ? 'energia1' : 'energia2'; disparos.push(new ProyectilEnemigo(this.x, origenY, tipo, { objetivo: jugador, guiado: .35, angulo })); if (window.audioFX) tipo === 'energia2' ? window.audioFX.energia2() : window.audioFX.energia1(); }
      if (disparos.some(p => p.tipo === 'bala7') && window.audioFX) window.audioFX.bala6();
      this.ultimoDisparo = tiempo;
    }
    return disparos;
  }
  if ((this.tipo === 'enemigo10' || this.tipo === 'enemigo11') && this.burstRemaining > 0 && tiempo >= this.burstNext) {
    this.burstRemaining--; this.burstNext = tiempo + .12;
    const angulo = Math.random() < .35 ? Math.atan2(jugador.x - this.x, jugador.y - this.y) : 0;
    const bala = new ProyectilEnemigo(this.x, this.y + this.config.alto / 2, 'bala6', { angulo });
    if (window.audioFX) window.audioFX.bala6();
    return [bala];
  }
  if (this.tipo === 'enemigo11') this.config.bala = this.ataqueAlterno ? 'bala6' : 'energia1';
  const disparos = actualizarEnemigoBase.call(this, dt, tiempo, jugador);
  if (this.tipo === 'enemigo9') {
    disparos.filter(p => p.tipo === 'cohete3').forEach(p => { p.angulo = 0; });
  }
  if (this.tipo === 'enemigo10' || this.tipo === 'enemigo11') {
    if (disparos.some(p => p.tipo === 'bala6')) {
      if (window.audioFX) window.audioFX.bala6();
      this.burstRemaining = 2 + Math.floor(Math.random() * 3); this.burstNext = tiempo + (.11 + Math.random() * .03);
    } else if (disparos.some(p => p.tipo === 'energia1')) {
      if (window.audioFX) window.audioFX.energia1();
    }
    this.ataqueAlterno = 1 - this.ataqueAlterno;
  }
  return disparos;
};

class GestorEnemigos {
  constructor(canvas) { this.canvas = canvas; this.enemigos = []; this.proyectilesEnemigos = []; this.enemigosDestruidos = 0; this.puntaje = 0; this.tiempoProximaAparicion = 1; this.explosiones = []; this.explosionImagen = cargarSprite('assets/explosion1.png'); this.explosionJefe = cargarSprite('assets/explosion2.png'); this.explosionOjiva = cargarSprite('assets/exp_ojiva1.png'); this.explosionEnergia = cargarSprite('assets/exp_energia.png'); this.explosionEnergia2 = cargarSprite('assets/exp_energia2.png'); this.screenShake = 0; this.modoJefe = false; this.modoCooperativo = false; this.jugadores = []; this.limiteEnemigos = 5; this.jefeInvocado = false; this.jefeDerrotado = false; this.jefe9Invocado = false; this.jefe9Derrotado = false; this.jefe12Invocado = false; this.jefe12Derrotado = false; this.portalPendiente = false; this.portalActivo = false; this.victoria = false; this.gameOver = false; window.addEventListener('keydown', e => { if (this.gameOver && (e.code === 'KeyR' || e.code === 'Enter')) this.reiniciar(); }); }
  reiniciar() { this.enemigos = []; this.proyectilesEnemigos = []; this.enemigosDestruidos = 0; this.puntaje = 0; this.explosiones = []; this.screenShake = 0; this.modoJefe = false; this.modoCooperativo = false; this.jugadores = []; this.poolCooperativo = null; this.multiplicador = 1; this.umbralJefe7 = undefined; this.umbralJefe9 = undefined; this.umbralJefe12 = undefined; this.limiteEnemigos = 5; this.jefeInvocado = false; this.jefeDerrotado = false; this.jefe9Invocado = false; this.jefe9Derrotado = false; this.jefe12Invocado = false; this.jefe12Derrotado = false; this.portalPendiente = false; this.portalActivo = false; this.victoria = false; this.gameOver = false; this.tiempoProximaAparicion = 1; if (this.jugador) this.jugador.reiniciar(); }
  crearEnemigo() { if (this.portalPendiente || this.portalActivo || this.victoria || this.enemigos.length >= (this.limiteEnemigos || 5)) return; const d = this.enemigosDestruidos; const pool = this.poolCooperativo ? this.poolCooperativo(d) : (this.jefe12Derrotado ? ['enemigo10','enemigo11'] : this.jefe9Derrotado ? ['enemigo10','enemigo11'] : this.jefeDerrotado ? d >= 105 ? ['enemigo5','enemigo6','enemigo8'] : ['enemigo5','enemigo6'] : d < 5 ? ['enemigo1'] : d < 10 ? ['enemigo1','enemigo2'] : d < 15 ? ['enemigo1','enemigo2','enemigo3'] : d < 25 ? ['enemigo2','enemigo3','enemigo4'] : d < 70 ? ['enemigo3','enemigo4','enemigo5'] : d < 90 ? ['enemigo3','enemigo4','enemigo5','enemigo6'] : d < 105 ? ['enemigo4','enemigo5','enemigo6'] : ['enemigo5','enemigo6','enemigo8']); const tipo = pool[Math.floor(Math.random() * pool.length)]; this.enemigos.push(new Enemigo(this.canvas, tipo, 35 + Math.random() * (this.canvas.width - 70))); }
  actualizar(dt, tiempo, jugador) {
    this.jugador = jugador;
    this.tiempoActual = tiempo;
    if (this.jefe9Derrotado) jugador.desbloquearEscudo?.();
    if (this.enemigos.some(e => e.tipo === 'enemigo12')) jugador.mejorarEscudoFinal?.();
    jugador.derribos = this.enemigosDestruidos;
    const umbralJefe7 = this.umbralJefe7 ?? 99, umbralJefe9 = this.umbralJefe9 ?? 170, umbralJefe12 = this.umbralJefe12 ?? 300;
    this.esperaJefeTimer ??= 0; this.jefeEsperando ??= false; this.jefeEsperaCumplida ??= false;
    this.actualizarMusicaEtapa?.(tiempo, umbralJefe7, umbralJefe9, umbralJefe12);
    this.screenShake = Math.max(0, this.screenShake - dt);
    if (this.gameOver) { this.explosiones.forEach(e => e.t += dt); this.explosiones = this.explosiones.filter(e => e.t < (e.kind === 'ojiva' ? 1.5 : e.kind === 'energia2' ? 1.1 : .5)); return; }
    if (this.portalPendiente || this.portalActivo || this.victoria) { this.enemigos = this.enemigos.filter(e => !e.murio); this.explosiones.forEach(e => e.t += dt); return; }
    if (this.esperaJefeTimer > 0) this.esperaJefeTimer = Math.max(0, this.esperaJefeTimer - dt);
    if (this.esperaJefeTimer === 0 && this.jefeEsperando) { this.jefeEsperando = false; this.jefeEsperaCumplida = true; if (this.enemigosDestruidos >= umbralJefe12 && !this.jefe12Derrotado) this.jefe12Invocado = false; else if (this.enemigosDestruidos >= umbralJefe9 && !this.jefe9Derrotado) this.jefe9Invocado = false; else if (this.enemigosDestruidos >= umbralJefe7 && !this.jefeDerrotado) this.jefeInvocado = false; }
    const jefePendiente = (this.enemigosDestruidos >= umbralJefe12 && !this.jefe12Invocado && !this.jefe12Derrotado) || (this.enemigosDestruidos >= umbralJefe9 && !this.jefe9Invocado && !this.jefe9Derrotado) || (this.enemigosDestruidos >= umbralJefe7 && !this.jefeInvocado);
    if (jefePendiente && this.enemigos.length === 0 && !this.jefeEsperando && !this.jefeEsperaCumplida) { this.esperaJefeTimer = 5; this.jefeEsperando = true; if (this.enemigosDestruidos >= umbralJefe12) this.jefe12Invocado = true; else if (this.enemigosDestruidos >= umbralJefe9) this.jefe9Invocado = true; else this.jefeInvocado = true; }
    if (this.enemigosDestruidos >= umbralJefe12 && !this.jefe12Invocado && !this.jefe12Derrotado && this.enemigos.length === 0) { const equipo = this.modoCooperativo ? this.jugadores : [jugador]; if (this.modoCooperativo) this._invocarJefes('enemigo12', equipo, this.multiplicador); else { jugador.vida = jugador.vidaMaxima; this.enemigos.push(this.crearJefe('enemigo12', 1, 1)); window.audioFX?.reproducirMusica('tema_final'); this.jefe12Invocado = true; this.jefeEsperaCumplida = false; this.modoJefe = true; } }
    else if (this.enemigosDestruidos >= umbralJefe9 && !this.jefe9Invocado && !this.jefe9Derrotado && this.enemigos.length === 0) { const equipo = this.modoCooperativo ? this.jugadores : [jugador]; if (this.modoCooperativo) this._invocarJefes('enemigo9', equipo, this.multiplicador); else { jugador.vida = jugador.vidaMaxima; this.enemigos.push(this.crearJefe('enemigo9', 1, 1)); window.audioFX?.reproducirMusica('jefe2'); this.jefe9Invocado = true; this.jefeEsperaCumplida = false; this.modoJefe = true; } }
    else if (this.enemigosDestruidos >= umbralJefe7 && !this.jefeInvocado && this.enemigos.length === 0) { const equipo = this.modoCooperativo ? this.jugadores : [jugador]; if (this.modoCooperativo) this._invocarJefes('enemigo7', equipo, this.multiplicador); else { jugador.vida = jugador.vidaMaxima; this.enemigos.push(this.crearJefe('enemigo7', 1, 1)); window.audioFX?.reproducirMusica('jefe1'); this.jefeInvocado = true; this.jefeEsperaCumplida = false; this.modoJefe = true; } }
    if (!this.modoCooperativo && !this.modoJefe && this.esperaJefeTimer === 0 && ((this.enemigosDestruidos < umbralJefe7) || (this.jefeDerrotado && this.enemigosDestruidos < umbralJefe9) || (this.jefe9Derrotado && this.enemigosDestruidos < umbralJefe12) || this.jefe12Derrotado) && this.enemigos.length < this.limiteEnemigos && tiempo > this.tiempoProximaAparicion) { this.crearEnemigo(); this.tiempoProximaAparicion = tiempo + Math.max(.8, 2.4 - this.enemigosDestruidos * .04); }
    this.enemigos.forEach(e => { e.gestor = this; this.proyectilesEnemigos.push(...e.actualizar(dt, tiempo, jugador)); });
    this.proyectilesEnemigos.forEach(p => { p.canvasWidth = this.canvas.width; p.canvasHeight = this.canvas.height; p.actualizar(dt); });
    this.proyectilesEnemigos.forEach(p => { const radio = p.tipo === 'ojiva1' ? 65 : p.tipo === 'energia2' ? 80 : p.tipo.startsWith('cohete') ? 34 : 28; if (p.vivo && Math.hypot(p.x - jugador.x, p.y - jugador.y) < radio) { p.vivo = false; p.impacto = true; jugador.recibirDanio(p.dano); if (p.tipo === 'ojiva1') { this.explosiones.push({ x: p.x, y: p.y, t: 0, kind: 'ojiva', golpeados: new Set() }); if (window.audioFX) window.audioFX.explosionCohete(); this.screenShake = .45; } else if (p.tipo === 'energia2') { this.explosiones.push({ x: p.x, y: p.y, t: 0, kind: 'energia2' }); this.screenShake = .32; } else if (p.tipo.startsWith('cohete')) { this.explosiones.push({ x: jugador.x, y: jugador.y, t: 0, kind: p.tipo === 'cohete1' ? 'normal' : 'jefe' }); this.screenShake = .18; } } });
    this.proyectilesEnemigos.forEach(p => { if (!p.vivo && p.impacto && p.tipo.startsWith('cohete') && !p.sonidoExplosion) { if (window.audioFX) window.audioFX.explosionCohete(); p.sonidoExplosion = true; } });
    this.proyectilesEnemigos.forEach(p => { if (!p.vivo && p.impacto && (p.tipo === 'energia1' || p.tipo === 'energia2') && !p.sonidoExplosion) { this.explosiones.push({ x: p.x, y: p.y, t: 0, kind: p.tipo === 'energia2' ? 'energia2' : 'energia' }); if (window.audioFX) window.audioFX.explosionCohete(); p.sonidoExplosion = true; this.screenShake = .2; } });
    this.proyectilesEnemigos = this.proyectilesEnemigos.filter(p => p.vivo);
    const proyectilesCooperativos = this.modoCooperativo ? jugador.proyectiles : null;
    if (this.modoCooperativo) jugador.proyectiles = [];
    if (jugador.vida > 0) jugador.proyectiles.forEach(p => { if (!p.vivo) return; const radio = p.esOjiva ? 65 : Math.max(25, 38); const enemigo = this.enemigos.find(e => Math.hypot(p.x - e.x, p.y - e.y) < Math.max(radio, e.config.ancho * .38)); if (enemigo) { p.vivo = false; const impactoX = p.x, impactoY = p.y; if (p.esOjiva || p.esCohete) { this.explosiones.push({ x: impactoX, y: impactoY, t: 0, kind: p.esOjiva ? 'ojiva' : p.tipo === 'coheteJugador' ? 'normal' : 'jefe' }); this.screenShake = p.esOjiva ? .45 : .18; this.enemigos.forEach(otro => { if (Math.hypot(otro.x - impactoX, otro.y - impactoY) < (p.esOjiva ? 80 : 70)) otro.recibirDanio(Math.round(p.config.dano * .55)); }); } if (enemigo.recibirDanio(p.config.dano)) { this.puntaje += enemigo.config.puntos; const kind = enemigo.config.jefe || ['enemigo4', 'enemigo5', 'enemigo6', 'enemigo7', 'enemigo8', 'enemigo9', 'enemigo10', 'enemigo11'].includes(enemigo.tipo) ? 'jefe' : 'normal'; this.explosiones.push({ x: enemigo.x, y: enemigo.y, t: 0, kind }); if (enemigo.config.jefe) { if (enemigo.tipo === 'enemigo9') this.jefe9Derrotado = true; else if (enemigo.tipo !== 'enemigo12') this.jefeDerrotado = true; this.modoJefe = false; if (enemigo.tipo !== 'enemigo12') jugador.vida = jugador.vidaMaxima; this.screenShake = .4; for (let i = 0; i < 2; i++) this.explosiones.push({ x: enemigo.x + (i ? 28 : -28), y: enemigo.y + (i ? -18 : 16), t: -.12, kind: 'jefe' }); } else { this.enemigosDestruidos++; } enemigo.murio = true; } } });
    if (this.modoCooperativo) jugador.proyectiles = proyectilesCooperativos;
    this.proyectilesEnemigos.forEach(p => { if (!p.vivo && p.impacto && p.tipo.startsWith('cohete') && !p.sonidoExplosion) { if (window.audioFX) window.audioFX.explosionCohete(); p.sonidoExplosion = true; } });
    jugador.proyectiles.forEach(p => { if (!p.vivo && !p.fueraDePantalla && (p.esCohete || p.esOjiva) && !p.sonidoExplosion) { p.impacto = true; if (window.audioFX) window.audioFX.explosionCohete(); p.sonidoExplosion = true; } });
    this.enemigos.forEach(e => { if (e.murio && !e.sonidoExplosion) { if (window.audioFX) window.audioFX.explosionAvion(); e.sonidoExplosion = true; } });
    this.enemigos.forEach(e => { if (e.murio && e.tipo === 'enemigo12' && !this.jefe12Derrotado) { this.jefe12Derrotado = true; this.activarPortalFinal([jugador]); this.screenShake = .5; } });
    this.enemigos.forEach(e => { if (!e.murio && e.vida <= 0) this.registrarDestruccion(e, this.modoCooperativo ? this.jugadores : [jugador], tiempo); });
    this.enemigos.forEach(e => { if (!e.murio || !e.config.jefe || e.tipo === 'enemigo12') return; this.tiempoProximaAparicion = tiempo + 5; if (e.tipo === 'enemigo7') window.audioFX?.reproducirMusica('parte2'); else if (e.tipo === 'enemigo9') window.audioFX?.reproducirMusica('parte3'); });
    this.enemigos = this.enemigos.filter(e => !e.murio); if (window.sincronizarProgresionJugador) window.sincronizarProgresionJugador(jugador, this.enemigosDestruidos, this.modoCooperativo ? this.multiplicador : 1); if (!this.modoCooperativo) { this.explosiones.forEach(e => e.t += dt); aplicarDanioOndasOjiva(this, [jugador], tiempo); this.explosiones = this.explosiones.filter(e => e.t < (e.kind === 'ojiva' ? 1.5 : e.kind === 'energia2' ? 1.1 : .5)); } if (!this.modoCooperativo && jugador.vida <= 0) { this.gameOver = true; window.audioFX?.detenerMusica(); }
  }
  dibujarEnemigos(ctx, altitud) { this.enemigos.forEach(e => e.dibujar(ctx, altitud)); this.explosiones.forEach(e => { const esOjiva = e.kind === 'ojiva', esEnergia = e.kind === 'energia', esEnergia2 = e.kind === 'energia2'; const p = esOjiva ? Math.min(1, e.t / 1.5) : e.t / .45; ctx.save(); if (esOjiva) { const expansion = Math.min(1, e.t / .2); const disipacion = e.t > 1.1 ? Math.min(1, (e.t - 1.1) / .4) : 0; const pulso = 1 + Math.sin(e.t * 12) * .035; const alpha = e.t < .2 ? 1 : e.t < 1.1 ? 1 : 1 - disipacion; ctx.globalAlpha = alpha; ctx.fillStyle = 'rgba(190,90,255,.16)'; ctx.beginPath(); ctx.arc(e.x, e.y, (38 + expansion * 67) * pulso, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(226,142,255,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.x, e.y, (30 + expansion * 75) * pulso, 0, 7); ctx.stroke(); } else ctx.globalAlpha = 1 - p; const fuente = esOjiva ? this.explosionOjiva : esEnergia2 ? this.explosionEnergia2 : esEnergia ? this.explosionEnergia : e.kind === 'jefe' ? this.explosionJefe : this.explosionImagen; if (fuente.complete) { const img = fuente.procesada || fuente; const size = esOjiva ? (e.t < .2 ? 16 + e.t / .2 * 90 : e.t < 1.1 ? 110 * (1 + Math.sin(e.t * 5) * .025) : 110 + (e.t - 1.1) * 25) : esEnergia || esEnergia2 ? 70 + p * 55 : (e.kind === 'jefe' ? 30 : 16) + p * 100; ctx.translate(e.x, e.y); ctx.rotate(esOjiva ? e.t * .35 : esEnergia || esEnergia2 ? e.t * 2 : 0); ctx.drawImage(img, -size / 2, -size / 2, size, size); } else { ctx.fillStyle = esOjiva ? '#bf64ff' : esEnergia || esEnergia2 ? '#52c9ff' : p < .5 ? '#ffe98a' : '#f05a32'; ctx.beginPath(); ctx.arc(e.x, e.y, esOjiva ? 55 : esEnergia || esEnergia2 ? 35 : 10 + p * 35, 0, 7); ctx.fill(); } ctx.restore(); }); }
  dibujarProyectiles(ctx) { this.proyectilesEnemigos.forEach(p => p.dibujar(ctx)); }
  dibujarHUD(ctx, jugador) { ctx.save(); ctx.font = '11px ui-monospace,monospace'; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(245,250,255,.8)'; ctx.fillText(`VIDA ${Math.max(0, jugador.vida)}/${jugador.vidaMaxima}`, 14, 24); ctx.fillStyle = 'rgba(5,10,18,.6)'; ctx.fillRect(14, 30, 105, 5); ctx.fillStyle = jugador.vida > 30 ? '#64df84' : '#f05a5a'; ctx.fillRect(14, 30, 105 * Math.max(0, jugador.vida / jugador.vidaMaxima), 5); ctx.fillStyle = 'rgba(245,250,255,.72)'; ctx.fillText(`PUNTOS ${this.puntaje}`, 14, 53); ctx.fillText(`DERRIBOS ${this.enemigosDestruidos}`, 14, 69); ctx.fillStyle = jugador.fase !== 'fase1' ? '#62f1e6' : 'rgba(245,250,255,.55)'; const rec = jugador.tiempo - jugador.ultimoCohete >= 3 ? 'LISTO' : 'RECARGANDO'; const oj = jugador.tiempo - jugador.ultimaOjiva >= 7 ? 'LISTO' : 'RECARGANDO'; const fase = jugador.fase === 'fase7' ? `FASE 7 · 230/230 · COHETE [F]: ${rec} · OJIVA [V]: ${oj}` : jugador.fase === 'fase6' ? `FASE 6 · ${Math.min(169, this.enemigosDestruidos)}/169` : jugador.fase === 'fase5' ? `FASE 5 · ${Math.min(99, this.enemigosDestruidos)}/99` : jugador.fase === 'fase4' ? `FASE 4 · ${Math.min(60, this.enemigosDestruidos)}/60` : jugador.fase === 'fase3' ? `FASE 3 · ${Math.min(30, this.enemigosDestruidos)}/30` : jugador.fase === 'fase2' ? `FASE 2 · ${Math.min(10, this.enemigosDestruidos)}/10` : `FASE 1 · ${Math.min(10, this.enemigosDestruidos)}/10`; ctx.fillText(fase, 14, 85); if (jugador.escudoDesbloqueado) { const escudoTexto = jugador.escudoActivo ? `ESCUDO [G]: ACTIVO ${Math.ceil(jugador.escudoTimer)}s · ${Math.ceil(jugador.escudoVida)}/${jugador.escudoVidaMaxima}` : jugador.escudoCooldown > 0 ? `ESCUDO [G]: ${Math.ceil(jugador.escudoCooldown)}s` : `ESCUDO [G]: LISTO (${jugador.escudoVidaMaxima})`; ctx.fillStyle = jugador.escudoActivo || jugador.escudoCooldown <= 0 ? '#ffe27a' : 'rgba(255,226,122,.65)'; ctx.fillText(escudoTexto, 14, 101); if (jugador.escudoActivo) { ctx.fillStyle = 'rgba(5,10,18,.7)'; ctx.fillRect(14, 106, 105, 4); ctx.fillStyle = '#e9b84f'; ctx.fillRect(14, 106, 105 * Math.max(0, jugador.escudoVida / jugador.escudoVidaMaxima), 4); } } const jefe = this.enemigos.find(e => e.config.jefe); if (jefe) { ctx.fillStyle = '#f06b78'; ctx.fillText(jefe.tipo === 'enemigo9' ? 'JEFE: ENEMIGO 9' : 'JEFE: RELÁMPAGO', 14, 120); ctx.fillStyle = 'rgba(5,10,18,.75)'; ctx.fillRect(14, 126, 210, 8); ctx.fillStyle = '#e64d68'; ctx.fillRect(14, 126, 210 * Math.max(0, jefe.vida / jefe.maxVida), 8); } if (jugador.evolucionTimer > 0) { ctx.textAlign = 'center'; ctx.font = 'bold 16px ui-monospace,monospace'; ctx.fillStyle = '#ffe27a'; ctx.fillText(jugador.evolucionTexto, this.canvas.width / 2, this.canvas.height / 2 - 75); } if (this.gameOver) { ctx.fillStyle = 'rgba(3,6,16,.78)'; ctx.fillRect(0, 0, this.canvas.width, this.canvas.height); ctx.textAlign = 'center'; ctx.fillStyle = '#ffdf76'; ctx.font = 'bold 30px ui-monospace,monospace'; ctx.fillText('GAME OVER', this.canvas.width / 2, this.canvas.height / 2 - 25); ctx.font = '13px ui-monospace,monospace'; ctx.fillStyle = '#fff'; ctx.fillText(`Puntaje final: ${this.puntaje}`, this.canvas.width / 2, this.canvas.height / 2 + 8); ctx.fillStyle = '#a9c7ed'; ctx.fillText('Pulsa R o Enter para reiniciar', this.canvas.width / 2, this.canvas.height / 2 + 34); } ctx.restore(); }
}

/* Refuerzo visual de energia2: expansión propia, más grande y de duración larga. */
const dibujarEnemigosBase = GestorEnemigos.prototype.dibujarEnemigos;
GestorEnemigos.prototype.dibujarEnemigos = function (ctx, altitud) {
  dibujarEnemigosBase.call(this, ctx, altitud);
  this.explosiones.filter(e => e.kind === 'energia2' && e.t < 1.1).forEach(e => {
    const progreso = Math.min(1, e.t / 1.1);
    const alpha = e.t < .2 ? 1 : 1 - Math.max(0, (e.t - .7) / .4);
    const radio = 22 + progreso * 72;
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha) * .7;
    ctx.strokeStyle = '#72d9ff';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(e.x, e.y, radio, 0, Math.PI * 2); ctx.stroke();
    if (this.explosionEnergia2.complete) {
      const img = this.explosionEnergia2.procesada || this.explosionEnergia2;
      const size = 54 + progreso * 92;
      ctx.translate(e.x, e.y); ctx.rotate(e.t * .8);
      ctx.drawImage(img, -size / 2, -size / 2, size, size);
    }
    ctx.restore();
  });
};

const reiniciarGestorBase = GestorEnemigos.prototype.reiniciar;
GestorEnemigos.prototype.reiniciar = function () { reiniciarGestorBase.call(this); this.esperaJefeTimer = 0; this.jefeEsperando = false; this.jefeEsperaCumplida = false; };

GestorEnemigos.prototype.actualizarMusicaEtapa = function (tiempo, umbralJefe7, umbralJefe9, umbralJefe12) {
  const d = this.enemigosDestruidos, audio = window.audioFX;
  if (!audio) return;
  const n = this.modoCooperativo ? Math.max(1, this.multiplicador || this.jugadores.length) : 1;
  if (this.esperaJefeTimer > 0 && !this.modoJefe) { audio.atenuarMusica(0); return; }
  if (d >= umbralJefe12 - 12 * n && d < umbralJefe12) audio.atenuarMusica((umbralJefe12 - d) / (12 * n));
  else if (d >= umbralJefe9 - 12 * n && d < umbralJefe9) audio.atenuarMusica((umbralJefe9 - d) / (12 * n));
  else if (d >= umbralJefe7 - 10 * n && d < umbralJefe7) audio.atenuarMusica((umbralJefe7 - d) / (10 * n));
};

GestorEnemigos.prototype.activarPortalFinal = function (jugadores = this.jugadores) { this.modoJefe = false; this.portalPendiente = true; this.portalActivo = false; this.victoria = false; this.proyectilesEnemigos = []; this.tiempoProximaAparicion = Infinity; window.audioFX?.detenerMusica(); (jugadores || []).filter(Boolean).forEach(p => { p.vida = Math.max(0, p.vida); p.proyectiles = []; }); };

GestorEnemigos.prototype.saltarAlJefeFinal = function (jugadores, derribosFinales) {
  const equipo = (jugadores || []).filter(Boolean);
  const cantidad = equipo.length > 1 ? equipo.length : 1;
  this.enemigos = [];
  this.proyectilesEnemigos = [];
  this.explosiones = [];
  this.enemigosDestruidos = derribosFinales;
  this.jefeDerrotado = true;
  this.jefe9Derrotado = true;
  this.jefe12Derrotado = false;
  this.jefeInvocado = true;
  this.jefe9Invocado = true;
  this.jefe12Invocado = true;
  window.audioFX?.reproducirMusica('tema_final');
  this.modoJefe = true;
  this.portalPendiente = false;
  this.portalActivo = false;
  this.victoria = false;
  this.gameOver = false;
  this.tiempoProximaAparicion = Infinity;
  this.enemigos.push(...Array.from({ length: cantidad === 3 ? 2 : 1 }, (_, i) => this.crearJefe('enemigo12', i + 1, cantidad)));
  equipo.forEach(p => { p.vida = p.vidaMaxima; });
  this.jugadores = equipo;
  this.modoCooperativo = cantidad > 1;
  this.multiplicador = cantidad;
  this.limiteEnemigos = cantidad > 1 ? 5 * cantidad : 5;
};

/*
 * Extensión cooperativa. El gestor original sigue siendo el camino exclusivo
 * del modo individual; este método sólo se invoca cuando hay 2 o 3 naves.
 */
GestorEnemigos.prototype.actualizarCooperativo = function (dt, tiempo, jugadores) {
  const equipo = jugadores.filter(Boolean).slice(0, 3);
  const n = equipo.length === 3 ? 3 : 2;
  const d = this.enemigosDestruidos;
  this.tiempoActual = tiempo;
  const metaFase5Equipo = 99 * n;
  const metaJefe7 = 99 * n, metaJefe9 = 170 * n, metaJefe12 = 300 * n;
  this.multiplicador = n;
  this.limiteEnemigos = 5 * n;
  this.modoCooperativo = true;
  this.umbralJefe7 = metaJefe7; this.umbralJefe9 = metaJefe9; this.umbralJefe12 = metaJefe12;
  this.jugadores = equipo;
  if (this.jefe9Derrotado) equipo.forEach(p => p?.desbloquearEscudo?.());
  if (this.enemigos.some(e => e.tipo === 'enemigo12')) equipo.forEach(p => p?.mejorarEscudoFinal?.());
  if (this.portalPendiente || this.portalActivo || this.victoria) {
    this.enemigos = this.enemigos.filter(e => !e.murio);
    this.proyectilesEnemigos = [];
    return;
  }
  this.poolCooperativo = derribos => {
    if (this.jefe12Derrotado || this.jefe9Derrotado) return ['enemigo10', 'enemigo11'];
    if (this.jefeDerrotado) return derribos >= 105 * n ? ['enemigo5', 'enemigo6', 'enemigo8'] : ['enemigo5', 'enemigo6'];
    if (derribos < 5 * n) return ['enemigo1'];
    if (derribos < 10 * n) return ['enemigo1', 'enemigo2'];
    if (derribos < 15 * n) return ['enemigo1', 'enemigo2', 'enemigo3'];
    if (derribos < 25 * n) return ['enemigo2', 'enemigo3', 'enemigo4'];
    if (derribos < 70 * n) return ['enemigo3', 'enemigo4', 'enemigo5'];
    if (derribos < 90 * n) return ['enemigo3', 'enemigo4', 'enemigo5', 'enemigo6'];
    if (derribos < 105 * n) return ['enemigo4', 'enemigo5', 'enemigo6'];
    return ['enemigo5', 'enemigo6', 'enemigo8'];
  };

  /* La espera de cinco segundos y la invocación se resuelven en actualizar(). */
  const todosFuera = equipo.every(p => p.vida <= 0);
  if (todosFuera) {
    this.gameOver = true;
    this.actualizar(dt, tiempo, equipo.find(p => p.vida > 0) || equipo[0]);
    return;
  }
  this.gameOver = false;
  equipo.forEach(p => { p.derribos = d; });
  this.actualizar(dt, tiempo, equipo.find(p => p.vida > 0) || equipo[0]);

  /* Los proyectiles que no chocaron con J1 también pueden alcanzar a J2/J3. */
  this.proyectilesEnemigos.forEach(p => {
    if (!p.vivo) return;
    const objetivo = equipo.find(j => j.vida > 0 && Math.hypot(p.x - j.x, p.y - j.y) < (p.tipo === 'ojiva1' ? 65 : p.tipo === 'energia2' ? 80 : p.tipo.startsWith('cohete') ? 34 : 28));
    if (!objetivo) return;
    p.vivo = false; p.impacto = true;
    objetivo.recibirDanio(p.dano);
    if (p.tipo === 'ojiva1') { this.explosiones.push({ x: p.x, y: p.y, t: 0, kind: 'ojiva', origen: 'enemigo', golpeados: new Set() }); if (window.audioFX) window.audioFX.explosionCohete(); }
    else if (p.tipo.startsWith('cohete')) this.explosiones.push({ x: p.x, y: p.y, t: 0, kind: p.tipo === 'cohete1' ? 'normal' : 'jefe' });
    else if (p.tipo === 'energia1' || p.tipo === 'energia2') this.explosiones.push({ x: p.x, y: p.y, t: 0, kind: p.tipo === 'energia2' ? 'energia2' : 'energia' });
    if (window.audioFX && (p.tipo.startsWith('cohete') || p.tipo === 'energia1' || p.tipo === 'energia2')) window.audioFX.explosionCohete();
  });
  this.proyectilesEnemigos = this.proyectilesEnemigos.filter(p => p.vivo);

  /* Colisiones de las armas de todo el equipo, incluso naves caídas. */
  equipo.forEach(jugador => {
    jugador.proyectiles.forEach(p => {
      if (!p.vivo) return;
      const enemigo = this.enemigos.find(e => !e.murio && Math.hypot(p.x - e.x, p.y - e.y) < Math.max(p.esOjiva ? 65 : 38, e.config.ancho * .38));
      if (!enemigo) return;
      p.vivo = false;
      const explosiva = p.esOjiva || p.esCohete;
      if (explosiva) {
        const tipoExplosion = p.esOjiva ? 'ojiva' : p.tipo === 'coheteJugador' ? 'normal' : 'jefe';
        this.explosiones.push({ x: p.x, y: p.y, t: 0, kind: tipoExplosion, ...(p.esOjiva ? { origen: 'jugador', golpeados: new Set([enemigo]) } : {}) });
        this.screenShake = p.esOjiva ? .45 : .18;
        if ((p.esCohete || p.esOjiva) && window.audioFX) window.audioFX.explosionCohete();
        if (p.esCohete) this.enemigos.forEach(otro => { if (!otro.murio && Math.hypot(otro.x - p.x, otro.y - p.y) < 70 && otro.recibirDanio(Math.round(p.config.dano * .55))) this.registrarDestruccion(otro, equipo, tiempo); });
      }
      if (enemigo.recibirDanio(p.config.dano)) this.registrarDestruccion(enemigo, equipo, tiempo);
    });
    jugador.proyectiles = jugador.proyectiles.filter(p => p.vivo);
  });

  this.enemigos = this.enemigos.filter(e => !e.murio);
  this.explosiones.forEach(e => e.t += dt);
  aplicarDanioOndasOjiva(this, equipo, tiempo);
  this.explosiones = this.explosiones.filter(e => e.t < (e.kind === 'ojiva' ? 1.5 : e.kind === 'energia2' ? 1.1 : .5));

  /* Evolución sincronizada: el equipo comparte derribos y todas las naves suben juntas. */
  equipo.forEach(p => { if (window.sincronizarProgresionJugador) window.sincronizarProgresionJugador(p, this.enemigosDestruidos, n); });

  const esperandoJefe = (d >= metaJefe12 && !this.jefe12Derrotado) || (d >= metaJefe9 && !this.jefe9Derrotado) || (d >= metaJefe7 && !this.jefeDerrotado);
  if (!this.modoJefe && !esperandoJefe && this.enemigos.length < this.limiteEnemigos && tiempo >= this.tiempoProximaAparicion) {
    this.crearEnemigo();
    this.tiempoProximaAparicion = tiempo + Math.max(.55, 1.55 - this.enemigosDestruidos * .006);
  }
  this.gameOver = equipo.every(p => p.vida <= 0); if (this.gameOver) window.audioFX?.detenerMusica();
};

GestorEnemigos.prototype.registrarDestruccion = function (enemigo, equipo, tiempo = this.tiempoActual || 0) {
  if (enemigo._registrado) return;
  enemigo._registrado = true;
  enemigo.murio = true;
  this.puntaje += enemigo.config.puntos;
  const tipoFuerte = enemigo.config.jefe || ['enemigo4', 'enemigo5', 'enemigo6', 'enemigo7', 'enemigo8', 'enemigo9', 'enemigo10', 'enemigo11', 'enemigo12'].includes(enemigo.tipo);
  this.explosiones.push({ x: enemigo.x, y: enemigo.y, t: 0, kind: tipoFuerte ? 'jefe' : 'normal' });
  if (window.audioFX) window.audioFX.explosionAvion();
  if (enemigo.config.jefe) {
    const jefes = this.enemigos.filter(e => e.tipo === enemigo.tipo), restantes = jefes.filter(e => !e.murio);
    if (restantes.length) {
      this.modoJefe = true;
      if (!jefes.some(e => e._recompensaParcial)) {
        enemigo._recompensaParcial = true;
        equipo.filter(p => p && p.vida > 0).forEach(p => { p.vida = Math.min(p.vidaMaxima, p.vida + Math.round(p.vidaMaxima * .20)); });
      }
      return;
    }
    this.modoJefe = false;
    if (enemigo.tipo === 'enemigo7') this.jefeDerrotado = true;
    if (enemigo.tipo === 'enemigo9') this.jefe9Derrotado = true;
    if (enemigo.tipo === 'enemigo12') { this.jefe12Derrotado = true; this.activarPortalFinal(equipo); }
    this.tiempoProximaAparicion = (this.tiempoActual || 0) + 5;
    if (enemigo.tipo === 'enemigo7') window.audioFX?.reproducirMusica('parte2');
    else if (enemigo.tipo === 'enemigo9') window.audioFX?.reproducirMusica('parte3');
    else if (enemigo.tipo === 'enemigo12') window.audioFX?.detenerMusica();
    if (enemigo.tipo !== 'enemigo12') equipo.filter(Boolean).forEach(p => { p.vida = p.vidaMaxima; });
    this.screenShake = .5;
  } else {
    this.enemigosDestruidos++;
  }
};

GestorEnemigos.prototype.crearJefe = function (tipo, indice = 1, cantidad = 1) {
  const posiciones = cantidad === 3 ? [this.canvas.width / 3, this.canvas.width * 2 / 3] : [this.canvas.width / 2];
  const jefe = new Enemigo(this.canvas, tipo, posiciones[Math.max(0, indice - 1)] ?? this.canvas.width / 2);
  if (cantidad > 1) { jefe.maxVida = Math.round(jefe.config.vida * 1.5); jefe.vida = jefe.maxVida; jefe._vidaCoopAplicada = true; }
  jefe._indiceJefe = indice; jefe.gestor = this; return jefe;
};

GestorEnemigos.prototype._invocarJefes = function (tipo, equipo, n) {
  const cantidad = n === 3 ? 2 : 1;
  this.enemigos.push(...Array.from({ length: cantidad }, (_, i) => this.crearJefe(tipo, i + 1, n)));
  this.modoJefe = true; this.jefeEsperaCumplida = false;
  if (tipo === 'enemigo7') this.jefeInvocado = true;
  else if (tipo === 'enemigo9') this.jefe9Invocado = true;
  else this.jefe12Invocado = true;
  equipo.filter(Boolean).forEach(p => { p.vida = p.vidaMaxima; });
  window.audioFX?.reproducirMusica(tipo === 'enemigo7' ? 'jefe1' : tipo === 'enemigo9' ? 'jefe2' : 'tema_final');
};

GestorEnemigos.prototype.dibujarHUDCooperativo = function (ctx, jugadores) {
  const equipo = (jugadores || []).filter(Boolean), n = equipo.length, d = this.enemigosDestruidos;
  const fase = d >= 220 * n ? 'FASE 7' : d >= 169 * n ? 'FASE 6' : d >= 99 * n ? 'FASE 5' : d >= 60 * n ? 'FASE 4' : d >= 30 * n ? 'FASE 3' : d >= 10 * n ? 'FASE 2' : 'FASE 1';
  ctx.save(); ctx.font = '11px ui-monospace,monospace'; ctx.textAlign = 'left';
  equipo.forEach((p, i) => { const y = 24 + i * 34, color = ['#62b9ff', '#ff7182', '#72e890'][i] || '#d9e7f7'; ctx.fillStyle = 'rgba(245,250,255,.85)'; ctx.fillText(`J${i + 1} VIDA ${Math.max(0, p.vida)}/${p.vidaMaxima}`, 14, y); ctx.fillStyle = 'rgba(5,10,18,.65)'; ctx.fillRect(14, y + 6, 125, 5); ctx.fillStyle = color; ctx.fillRect(14, y + 6, 125 * Math.max(0, p.vida / p.vidaMaxima), 5); if (p.vida <= 0) { ctx.fillStyle = '#ff8a8a'; ctx.fillText('FUERA DE COMBATE', 148, y + 11); } if (p.vida > 0 && p.escudoDesbloqueado) { const tecla = p.control?.tipo === 'mando' ? '[L1]' : '[G]'; const texto = p.escudoActivo ? `ESCUDO ${Math.ceil(p.escudoVida)}/${p.escudoVidaMaxima} (${Math.ceil(p.escudoTimer)}s)` : p.escudoCooldown > 0 ? `ESCUDO ${tecla}: ${Math.ceil(p.escudoCooldown)}s` : `ESCUDO ${tecla}: LISTO`; ctx.fillStyle = p.escudoActivo || p.escudoCooldown <= 0 ? '#ffe27a' : 'rgba(255,226,122,.65)'; ctx.fillText(texto, 148, y + 11); } });
  const baseY = 24 + n * 34; ctx.fillStyle = '#d9e7f7'; ctx.fillText(`PUNTOS ${this.puntaje}`, 14, baseY); ctx.fillText(`DERRIBOS EQUIPO ${d}`, 14, baseY + 16); const progreso = fase === 'FASE 7' ? (d >= 250 * n ? 'FASE 7 · BALA ES ACTIVA' : `FASE 7 · BALA ES: ${d}/${250 * n}`) : `${fase} · meta ${({ 'FASE 1': 10, 'FASE 2': 30, 'FASE 3': 60, 'FASE 4': 99, 'FASE 5': 169, 'FASE 6': 220, 'FASE 7': 220 }[fase]) * n}`; ctx.fillStyle = fase === 'FASE 7' && d >= 250 * n ? '#ffe27a' : '#62f1e6'; ctx.fillText(progreso, 14, baseY + 32);
  const jefes = this.enemigos.filter(e => e.config.jefe && !e.murio).sort((a, b) => (a._indiceJefe || 1) - (b._indiceJefe || 1));
  if (jefes.length) { const compacto = this.canvas.width < 820, ancho = compacto ? Math.min(210, this.canvas.width - 28) : jefes.length > 1 ? 190 : 210, separacion = jefes.length > 1 ? 16 : 0, total = jefes.length * ancho + Math.max(0, jefes.length - 1) * separacion, x0 = (this.canvas.width - total) / 2, y0 = compacto ? baseY + 50 : 26; jefes.forEach((jefe, i) => { const x = compacto ? (this.canvas.width - ancho) / 2 : x0 + i * (ancho + separacion), y = compacto ? y0 + i * 22 : y0, nombre = jefe.tipo === 'enemigo12' ? 'CENTINELA' : jefe.tipo === 'enemigo9' ? 'ENEMIGO 9' : 'RELÁMPAGO'; ctx.fillStyle = '#ff6c78'; ctx.fillText(`JEFE: ${nombre}${jefes.length > 1 ? ` ${jefe._indiceJefe}` : ''}`, x, y); ctx.fillStyle = 'rgba(5,10,18,.75)'; ctx.fillRect(x, y + 6, ancho, 8); ctx.fillStyle = '#e64d68'; ctx.fillRect(x, y + 6, ancho * Math.max(0, jefe.vida / jefe.maxVida), 8); }); }
  const aviso = equipo.find(p => p.evolucionTimer > 0); if (aviso) { ctx.textAlign = 'center'; ctx.font = 'bold 18px ui-monospace,monospace'; ctx.fillStyle = '#ffe27a'; ctx.fillText(aviso.evolucionTexto, this.canvas.width / 2, this.canvas.height / 2 - 80); }
  if (this.gameOver) { ctx.fillStyle = 'rgba(3,6,16,.78)'; ctx.fillRect(0, 0, this.canvas.width, this.canvas.height); ctx.textAlign = 'center'; ctx.fillStyle = '#ffdf76'; ctx.font = 'bold 34px ui-monospace,monospace'; ctx.fillText('GAME OVER', this.canvas.width / 2, this.canvas.height / 2 - 25); ctx.font = '13px ui-monospace,monospace'; ctx.fillStyle = '#fff'; ctx.fillText(`Puntaje final: ${this.puntaje}`, this.canvas.width / 2, this.canvas.height / 2 + 8); ctx.fillText('Pulsa R o Enter para reiniciar', this.canvas.width / 2, this.canvas.height / 2 + 34); }
  ctx.restore();
};

window.TIPOS_ENEMIGO = TIPOS_ENEMIGO; window.GestorEnemigos = GestorEnemigos;
