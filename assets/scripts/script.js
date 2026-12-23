document.addEventListener('DOMContentLoaded', function(){
    const form = document.getElementById('form')
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const spanError = document.querySelector('.container-flex_left_error')
    const inputValue = document.getElementById('email')
    const successMessage = document.getElementById('successMessage')
    const formNewsLetter = document.getElementById('formNews-letter')
    const btnDismiss = document.getElementById('btn-dismiss')
    const emailValue = document.querySelector('.emailValue')
    
    
    form.addEventListener('submit', function(e){
        e.preventDefault()
       

        const email = inputValue.value.trim();

        if(email === '' || !emailRegex.test(email)){

            inputValue.classList.add('container-flex_left_inputError')
            spanError.style.display = 'block'
        }
        else{
            inputValue.classList.remove('container-flex_left_inputError')
            spanError.style.display = 'none'

            formNewsLetter.style.display = 'none'
            successMessage.style.display = 'block'
            emailValue.textContent = email
            emailValue.style.fontWeight = 'bold'
        }
    })

    inputValue.addEventListener('input', function() {
        inputValue.classList.remove('container-flex_left_inputError');
        spanError.style.display = 'none';
    });


    btnDismiss.addEventListener('click', function(){
        formNewsLetter.style.display = 'flex'
        successMessage.style.display = 'none'
        form.reset()
    })
    
})