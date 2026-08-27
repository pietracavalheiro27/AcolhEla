<template>
  <div class="pagina">
    <main>
      <!-- TÍTULO -->

      <section class="titulo">
        <h1>Capacitação</h1>

        <p>
          Aprenda, informe-se e esteja preparado para oferecer um acolhimento responsável e
          humanizado.
        </p>
      </section>

      <!-- VÍDEOS -->

      <section class="videos">
        <!-- VÍDEO 1 -->

        <div class="video-card">
          <video controls>
            <source src="/videos/videoplayback.mp4" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>

          <h2>Como acolher?</h2>

          <p>Aprenda como oferecer um acolhimento seguro, respeitoso e humanizado.</p>
        </div>

        <!-- VÍDEO 2 -->

        <div class="video-card">
          <video controls>
            <source src="/videos/videoplayback (1).mp4" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>

          <h2>Escuta e acolhimento</h2>

          <p>Entenda a importância da escuta ativa e do apoio sem julgamentos.</p>
        </div>

        <!-- VÍDEO 3 -->

        <div class="video-card">
          <video controls>
            <source src="/videos/videoplayback (2).mp4" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>

          <h2>Rede de apoio</h2>

          <p>Conheça a importância das redes de apoio e da orientação adequada.</p>
        </div>

        <!-- VÍDEO 4 -->

        <div class="video-card">
          <video controls>
            <source src="/videos/videoplayback (cópia 1).mp4" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>

          <h2>Preparação para acolher</h2>

          <p>Informações importantes para quem deseja fazer parte da rede de apoio.</p>
        </div>
      </section>

      <!-- MATERIAIS PARA DOWNLOAD -->

      <section class="materiais">
        <h2>Materiais para Download</h2>

        <p class="subtitulo">Acesse materiais educativos para complementar sua capacitação.</p>

        <div class="materiais-cards">
          <!-- MATERIAL 1 -->

          <div class="material-card">
            <div class="icone">↓</div>

            <div class="material-texto">
              <h3>Cartilha de Acolhimento</h3>

              <p>Material educativo para aprender mais sobre acolhimento humanizado.</p>
            </div>

            <button>Baixar</button>
          </div>

          <!-- MATERIAL 2 -->

          <div class="material-card">
            <div class="icone">↓</div>

            <div class="material-texto">
              <h3>Guia de Apoio</h3>

              <p>Guia com informações importantes para quem deseja ajudar.</p>
            </div>

            <button>Baixar</button>
          </div>

          <!-- MATERIAL 3 -->

          <div class="material-card">
            <div class="icone">↓</div>

            <div class="material-texto">
              <h3>Manual do Voluntário</h3>

              <p>Informações e orientações para participar da rede de apoio.</p>
            </div>

            <button>Baixar</button>
          </div>

          <!-- MATERIAL 4 -->

          <div class="material-card">
            <div class="icone">↓</div>

            <div class="material-texto">
              <h3>Material Educativo</h3>

              <p>Conteúdos complementares para continuar sua capacitação.</p>
            </div>

            <button>Baixar</button>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* ========================================
   PÁGINA
======================================== */

.pagina {
  width: 100%;
  min-height: 100vh;

  background-color: #ffffff;

  color: #5b001c;

  font-family: Georgia, 'Times New Roman', serif;
}

/* ========================================
   CONTEÚDO PRINCIPAL
======================================== */

main {
  width: 100%;

  max-width: none;

  margin: 0;

  padding: 50px 6vw 80px;
}

/* ========================================
   TÍTULO
======================================== */

.titulo {
  width: 100%;

  text-align: center;

  margin-bottom: 50px;
}

.titulo h1 {
  color: #680019;

  font-size: clamp(36px, 4vw, 58px);

  margin-bottom: 12px;
}

.titulo p {
  color: #6b4650;

  font-size: clamp(13px, 1.2vw, 17px);

  line-height: 1.5;

  max-width: 750px;

  margin: 0 auto;
}

/* ========================================
   VÍDEOS
======================================== */

.videos {
  width: 100%;

  display: grid;

  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 35px;

  margin: 0 auto 70px;
}

.video-card {
  width: 100%;

  background-color: #fff1df;

  border: 2px solid #f3c0ce;

  border-radius: 20px;

  padding: 20px;

  overflow: hidden;
}

.video-card video {
  width: 100%;

  height: 320px;

  display: block;

  object-fit: cover;

  border-radius: 13px;

  background-color: #eeeeee;
}

.video-card h2 {
  color: #5b001c;

  font-size: clamp(19px, 1.7vw, 26px);

  margin-top: 20px;

  margin-bottom: 10px;
}

.video-card p {
  color: #4d3c3c;

  font-size: clamp(13px, 1vw, 16px);

  line-height: 1.6;
}

/* ========================================
   MATERIAIS
======================================== */

.materiais {
  width: 100%;

  margin: 0 auto;

  text-align: center;
}

.materiais > h2 {
  color: #5b001c;

  font-size: clamp(25px, 2.5vw, 35px);

  margin-bottom: 10px;
}

.subtitulo {
  color: #6b4650;

  font-size: clamp(13px, 1vw, 16px);

  margin-bottom: 35px;
}

/* ========================================
   CARDS DOS MATERIAIS
======================================== */

.materiais-cards {
  width: 100%;

  display: grid;

  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 25px;
}

.material-card {
  width: 100%;

  min-height: 125px;

  background-color: #fff1df;

  border: 2px solid #f3c0ce;

  border-radius: 18px;

  padding: 22px;

  display: flex;

  align-items: center;

  text-align: left;

  gap: 18px;
}

/* ÍCONE */

.icone {
  width: 55px;

  height: 55px;

  flex-shrink: 0;

  background-color: #f8a9c4;

  color: #62001d;

  border-radius: 12px;

  display: flex;

  align-items: center;

  justify-content: center;

  font-family: Arial, sans-serif;

  font-size: 28px;

  font-weight: bold;
}

/* TEXTO */

.material-texto {
  flex: 1;
}

.material-texto h3 {
  color: #5b001c;

  font-size: clamp(15px, 1.3vw, 19px);

  margin-bottom: 7px;
}

.material-texto p {
  color: #755e5e;

  font-size: clamp(11px, 0.9vw, 14px);

  line-height: 1.5;
}

/* BOTÃO */

.material-card button {
  width: 85px;

  height: 38px;

  flex-shrink: 0;

  border: none;

  border-radius: 7px;

  background-color: #62001d;

  color: white;

  font-family: Georgia, 'Times New Roman', serif;

  font-size: 12px;

  cursor: pointer;
}

.material-card button:hover {
  opacity: 0.9;
}

/* ========================================
   TELAS MENORES
======================================== */

@media (max-width: 900px) {
  main {
    padding: 40px 30px 60px;
  }

  .videos {
    gap: 25px;
  }

  .video-card video {
    height: 250px;
  }
}

/* ========================================
   CELULAR
======================================== */

@media (max-width: 700px) {
  main {
    padding: 30px 20px 50px;
  }

  .titulo {
    margin-bottom: 35px;
  }

  .videos {
    grid-template-columns: 1fr;

    gap: 20px;

    margin-bottom: 50px;
  }

  .video-card video {
    height: 220px;
  }

  .materiais-cards {
    grid-template-columns: 1fr;
  }

  .material-card {
    min-width: 0;

    padding: 18px;
  }
}
</style>
