const input = document.querySelector('input')

input.addEventListener('input', function (event) {

  console.log(event.target.value);

  document.body.style.backgroundColor = event.target.value

})

