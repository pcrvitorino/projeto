function toggleMode() {
  const html = document.documentElement
  html.classList.toggle('light')

  // pegar a tag img
  const img = document.querySelector('#profile img')

  //substuir a imagem
  if (html.classList.contains('light'))
    //se tiver Light mode, adcionar a imagem Light
    img.setAttribute('src', './assets/avatar-light.png')
  else
    //se estiver Light mode, manter a imagem normal
    img.setAttribute('src', './assets/avatar.png')
}
