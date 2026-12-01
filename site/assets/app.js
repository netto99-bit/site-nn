(() => {
  const whatsapp = '5582988969284';
  const menuButton = document.querySelector('.menu-button');
  const menu = document.querySelector('#menu');
  const closeMenu = () => {
    menu?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Abrir menu');
  };

  menuButton?.addEventListener('click', () => {
    const open = !menu?.classList.contains('open');
    menu?.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.classList.contains('open')) {
      closeMenu();
      menuButton?.focus();
    }
  });
  document.addEventListener('click', event => {
    if (menu?.classList.contains('open') && !menu.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
  });

  document.querySelector('#year').textContent = String(new Date().getFullYear());
  const form = document.querySelector('#brief-form');
  const result = document.querySelector('#brief-result');
  const output = document.querySelector('#brief-text');
  const send = document.querySelector('#send-brief');
  const status = document.querySelector('#copy-status');
  const service = document.querySelector('#service');

  document.querySelectorAll('[data-service]').forEach(link => {
    link.addEventListener('click', () => {
      if (service) service.value = link.dataset.service || '';
      result.hidden = true;
    });
  });

  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const read = key => String(data.get(key) || '').trim();
    output.value = [
      'Olá, NN Engenharia! Quero conversar sobre uma obra ou reforma.',
      '',
      `Nome: ${read('name')}`,
      `O que pretendo fazer: ${read('service')}`,
      `Cidade/UF: ${read('city')}`,
      '',
      `Meu projeto: ${read('description')}`
    ].join('\n');
    send.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(output.value)}`;
    status.textContent = '';
    result.hidden = false;
    output.focus();
    result.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });

  const clearResult = event => {
    if (event.target !== output) result.hidden = true;
  };
  form?.addEventListener('input', clearResult);
  form?.addEventListener('change', clearResult);
  document.querySelector('#copy-brief')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = 'Mensagem copiada.';
    } catch {
      output.focus();
      output.select();
      status.textContent = 'Selecione e copie a mensagem.';
    }
  });

  const albums = {
    'espaco-brisa': {
      title: 'Espaço Brisa · Sede do DNIT, Alagoas',
      photos: [
        {
          src: '/assets/estrutura-madeira-execucao.jpg',
          stage: 'Durante a obra',
          caption: 'Execução da estrutura de madeira da cobertura.',
          alt: 'Estrutura de madeira da cobertura durante a execução, com vigas e terças aparentes.'
        },
        {
          src: '/assets/area-coberta-iluminacao.jpg',
          stage: 'Resultado',
          caption: 'Espaço Brisa com cobertura e iluminação concluídas.',
          alt: 'Espaço Brisa, na sede do DNIT em Alagoas, com cobertura em madeira, telhas cerâmicas e luminárias acesas.'
        }
      ]
    },
    'auditorio-dnit': {
      title: 'Auditório Engenheiro José Fernandes de Souza · DNIT/AL',
      photos: [
        {
          src: '/assets/auditorio-acesso.jpg',
          stage: 'Registro do resultado',
          caption: 'Acesso ao auditório após a reforma.',
          alt: 'Acesso ao Auditório Engenheiro José Fernandes de Souza, com revestimento amadeirado e comunicação visual do DNIT.'
        }
      ]
    }
  };

  const dialog = document.querySelector('#album-dialog');
  const image = document.querySelector('#album-image');
  const albumTitle = document.querySelector('#album-dialog-title');
  const albumStage = document.querySelector('#album-stage');
  const albumCaption = document.querySelector('#album-caption');
  const count = document.querySelector('#album-count');
  const previous = document.querySelector('#album-prev');
  const next = document.querySelector('#album-next');
  let currentAlbum = null;
  let currentPhoto = 0;
  let opener = null;

  const showPhoto = () => {
    if (!currentAlbum) return;
    const photos = currentAlbum.photos;
    const photo = photos[currentPhoto];
    image.src = photo.src;
    image.alt = photo.alt;
    albumStage.textContent = photo.stage;
    albumCaption.textContent = photo.caption;
    count.textContent = `${currentPhoto + 1} de ${photos.length}`;
    previous.disabled = currentPhoto === 0;
    next.disabled = currentPhoto === photos.length - 1;
    previous.hidden = next.hidden = photos.length < 2;
  };

  document.querySelectorAll('[data-album]').forEach(button => {
    button.addEventListener('click', () => {
      const album = albums[button.dataset.album];
      if (!album || !dialog?.showModal) return;
      opener = button;
      currentAlbum = album;
      currentPhoto = 0;
      albumTitle.textContent = album.title;
      showPhoto();
      dialog.showModal();
    });
  });
  previous?.addEventListener('click', () => {
    if (currentPhoto > 0) { currentPhoto -= 1; showPhoto(); }
  });
  next?.addEventListener('click', () => {
    if (currentAlbum && currentPhoto < currentAlbum.photos.length - 1) { currentPhoto += 1; showPhoto(); }
  });
  document.querySelector('#album-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener('close', () => opener?.focus());
  document.addEventListener('keydown', event => {
    if (!dialog?.open || !currentAlbum) return;
    if (event.key === 'ArrowLeft' && currentPhoto > 0) { currentPhoto -= 1; showPhoto(); }
    if (event.key === 'ArrowRight' && currentPhoto < currentAlbum.photos.length - 1) { currentPhoto += 1; showPhoto(); }
  });
})();
