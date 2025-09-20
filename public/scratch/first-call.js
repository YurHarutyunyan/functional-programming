const add = function(x,y){
   return  x+y;
}

add(1,2)

document.addEventListener('click',function(e){

})

const greet = function(salutation){
    return function (firstname){
        return `${salutation} ${firstname}`
    }
}

const hayeren = greet('barev')
const yuro = hayeren('yuro')
