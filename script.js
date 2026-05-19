const input = document.querySelectorAll('input');

input.forEach(input => {
    input.addEventListener('focus', function(){
        if(!input.classList.contains('touched')){
        input.classList.add('touched')
    }
    })
})