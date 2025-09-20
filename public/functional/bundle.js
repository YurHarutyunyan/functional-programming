(function () {
    'use strict';

    const app = function(state,output,dispatch){
        R.compose(
            append(view(state)),
            clear
        )(output);

        const stop = dispatch((e) => {
            stop();
            const newText = getElemText();
            const newState = [
                ...state,
                newText,
            ];
            setText('');
            app(newState,output,dispatch);
        });
    };

    const view = function(state){
        const defaultElem = el('div');
        return state.length > 0 ?
                R.pipe(
                    ...state.map((msg,index)=>append(message(msg,index))))
                (el('div')) 
            :
                defaultElem
    };

    const message = function (content,index){
        const elem = R.compose(
            append(text(content)),
            addAttribute('attribute-index',index),
            setWidthAndHeight('400px','200px'),
            addBackground('yellow'),
            addClass('h2'),
            addClass('h3')
        )(el('div'));
        return elem;
    };

    const buttonClick = on('click',getElem('add-message-button'));

    app(
        Object.freeze(['first message', 'second message']),
        getElem('message-id'),
        buttonClick
    );

})();
