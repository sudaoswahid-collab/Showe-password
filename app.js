const pas = document.querySelector('input')

const icon = document.querySelector('img')
icon.addEventListener('click', function () {
  if (pas.type === 'password') {
    pas.type = 'text'
    icon.src = 'img/eye-open.png'
  } else {
    pas.type = 'password'
    icon.src = 'img/eye-close.png'
  }
})
