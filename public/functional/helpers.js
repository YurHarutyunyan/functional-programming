

const el = tag => document.createElement(tag)

const text = content => document.createTextNode(content);

const getElem = id =>document.getElementById(id);

const getElemText = () => getElem('message-text').value;

const setText = message => getElem('message-text').value = message;

const on = R.curry(function(eventType,element,fn){
    element.addEventListener(eventType,fn);
    return function() {
        element.removeEventListener(eventType,fn);
    };
})

const addBackground = function(backgroundColor){
    return function(el){
        el.style.backgroundColor = backgroundColor;
        return el
    }
}

const setWidthAndHeight = R.curry(
    function(width,height,element){
        element.style.height = height;
        element.style.width = width;
        return element;
    }
)

const addClass = R.curry(function(className,element){
    element.classList.add(className);
    return element;
})

const append = R.curry(function(child, element) {
    element.appendChild(child);
    return element;
});

const addAttribute = R.curry(function(attrName,attrValue,element){
    element.setAttribute(attrName,attrValue);
    return element;
})

const clear = (element) => {
    element.innerHTML = "";
    return element;
}








