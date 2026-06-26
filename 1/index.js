const basket1 = document.querySelector('.basket1 p');
const basket2 = document.querySelector('.basket2 p');
const left = document.querySelector('.left');
const right = document.querySelector('.right');

const total = 10

let b1count = total
let b2count = total -b1count
basket1.innerText = b1count
basket2.innerText = b2count


right.addEventListener('click', () => {
  if(b2count<total) {
    b1count--
    basket1.innerText = b1count
    b2count++
    basket2.innerText = b2count
  }
})

left.addEventListener('click', () => {
  if(b1count<total) {
    b1count++
    basket1.innerText = b1count
    b2count--
    basket2.innerText = b2count
  }
})