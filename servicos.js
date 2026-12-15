
document.addEventListener('DOMContentLoaded', () => {

  // =====================================
  // BOTÃO VOLTAR AO TOPO
  // =====================================

  const btnTopo = document.getElementById('btn-topo');

  if (btnTopo) {
    btnTopo.style.display = 'none';

    window.addEventListener('scroll', () => {
      btnTopo.style.display =
        window.scrollY > 300 ? 'block' : 'none';
    });

    btnTopo.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // =====================================
  // MENU MOBILE
  // =====================================

  const btnMenu = document.querySelector('.btn-menu');
  const menuUl = document.querySelector('.menu ul');

  if (btnMenu && menuUl) {

    btnMenu.setAttribute('aria-expanded', 'false');

    btnMenu.addEventListener('click', () => {
      const ativo = menuUl.classList.toggle('ativo');

      btnMenu.setAttribute('aria-expanded', ativo);
    });

    menuUl.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuUl.classList.remove('ativo');
        btnMenu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =====================================
  // GALERIA E AMPLIAÇÃO DAS FOTOS
  // =====================================

  const modal = document.getElementById('modal-foto');
  const fotoAmpliada = document.getElementById('foto-ampliada');

  if (!modal || !fotoAmpliada) {
    console.error('Modal de fotos não encontrado no HTML.');
    return;
  }

  let zoomAtual = 1;

  // Abre a foto
  window.ampliarFoto = function(imagem) {
    fotoAmpliada.src = imagem.src;
    fotoAmpliada.alt = imagem.alt;

    zoomAtual = 1;
    atualizarZoom();

    modal.classList.add('ativo');
    document.body.style.overflow = 'hidden';
  };

  // Atualiza o zoom
  function atualizarZoom() {
    fotoAmpliada.style.transform = `scale(${zoomAtual})`;

    const nivel = document.getElementById('nivel-zoom');

    if (nivel) {
      nivel.textContent = `${Math.round(zoomAtual * 100)}%`;
    }
  }

  // Aumenta ou diminui
  window.alterarZoom = function(valor) {
    zoomAtual = Math.max(0.5, Math.min(3, zoomAtual + valor));
    atualizarZoom();
  };

  // Restaura o tamanho
  window.resetarZoom = function() {
    zoomAtual = 1;
    atualizarZoom();
  };

  // Fecha o modal
  window.fecharFoto = function() {
    modal.classList.remove('ativo');
    document.body.style.overflow = '';

    zoomAtual = 1;
    atualizarZoom();
  };

  // Clicar no fundo fecha
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      window.fecharFoto();
    }
  });

  // Tecla ESC fecha
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('ativo')) {
      window.fecharFoto();
    }
  });

});
