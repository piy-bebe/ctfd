function setProgress(percent) {
  const fill = document.querySelector('.map__success');
  // Вычисляем сколько скрыть сверху (100% - текущий процент)
  const hideFromTop = 100 - percent;

  // clip-path: inset(top right bottom left)
  fill.style.clipPath = `inset(${hideFromTop}% 0 0 0)`;
}
setProgress(35);

async function getData() {
  try {
    const response = await fetch('http://localhost:8080/fetch?ip=192.168.12.117');

    if (!response.ok) {
      throw new Error(`HTTP ошибка! Статус: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Не удалось получить данные:', error);
  }
}

getData();
