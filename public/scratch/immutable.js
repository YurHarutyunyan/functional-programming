const numbers = Object.freeze([1,2,3,4,5])

const add = function (numbers){
    return numbers = Object.freeze([...numbers,numbers.length])
}
add(add(numbers))