const input1 = document.querySelector(".num-1")
const input2 = document.querySelector(".num-2")
const btn = document.querySelector("button")
const result = document.querySelector("span")

btn.addEventListener("click", function(){
    const x = +input1.value
    const y = +input2.value

    const sum = x + y
    result.textContent = sum
})