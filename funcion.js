const $ = (s, r = document) => r.querySelector(s);
const controls = $('#controls');
const card = $('#card');
const titleEl = $('#card-title');
const descEl = $('#card-desc');
const imgEl = $('#card-img');

const iTitle = $('#title');
const iDesc = $('#desc');
const iImage = $('#image');
const iBg = $('#bg');
const iFg = $('#fg');
const iFont = $('#font');
const btnDownload = $('#download');


iTitle.addEventListener('input', e => {
  titleEl.textContent = e.target.value || 'Título de la tarjeta';
});

iDesc.addEventListener('input', e => {
  descEl.textContent =
    e.target.value ||
    'Aquí va la descripción o mensaje que quieras mostrar en la tarjeta. ¡Personalízalo!';
});

iImage.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) {
    imgEl.src = '';
    imgEl.style.display = 'none';
    return;
  }
  const reader = new FileReader();
  reader.onload = ev => {
    imgEl.src = ev.target.result;
    imgEl.style.display = 'block';
  };
  reader.readAsDataURL(file);
});

iBg.addEventListener('input', e => {
  card.style.background = e.target.value;
});
iFg.addEventListener('input', e => {
  card.style.color = e.target.value;
});
iFont.addEventListener('change', e => {
  card.style.fontFamily = e.target.value;
});

controls.addEventListener('reset', () => {
  setTimeout(() => {
    titleEl.textContent = 'Título de la tarjeta';
    descEl.textContent =
      'Aquí va la descripción o mensaje que quieras mostrar en la tarjeta. ¡Personalízalo!';
    imgEl.src = '';
    imgEl.style.display = 'none';
    card.style.background = '#ffffff';
    card.style.color = '#0f172a';
    card.style.fontFamily = 'system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial';
  }, 0);
});


btnDownload.addEventListener('click', async () => {
  const cssText = document.querySelector('style,link[rel="stylesheet"]').innerHTML || '';

  
  const cloned = card.cloneNode(true);

  const wrapper = document.createElement('div');
  wrapper.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  const style = document.createElement('style');
  style.textContent = cssText;
  wrapper.appendChild(style);
  wrapper.appendChild(cloned);

  const serialized = new XMLSerializer().serializeToString(wrapper);

  const w = card.offsetWidth;
  const h = card.offsetHeight;

  const svg =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">` +
    `<foreignObject width="100%" height="100%">${serialized}</foreignObject>` +
    `</svg>`;

  const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  
  img.onload = () => {

    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = w * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);

    const a = document.createElement('a');
    a.download = 'tarjeta.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  };

  img.onerror = () => {
    alert('No fue posible renderizar la tarjeta. Prueba con otra imagen o sin imagen.');
    URL.revokeObjectURL(url);
  };

  img.src = url;
});
