let qizil = document.querySelector('.qizil')
let kok = document.querySelector('.kok')
let yashil = document.querySelector('.yashil')
let sariq = document.querySelector('.sariq')
let oq = document.querySelector('.oq')
let body = document.querySelector('body')

qizil.onclick = function() {
    body.style.backgroundColor = 'red'
}
kok.onclick = function() {
    body.style.backgroundColor = 'blue'
}
yashil.onclick = function() {
    body.style.backgroundColor = 'green'
}
sariq.onclick = function() {
    body.style.backgroundColor = 'yellow'
}
oq.onclick = function() {
    body.style.backgroundColor = 'white'
}