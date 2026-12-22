document.addEventListener('DOMContentLoaded', function(){
    const form = document.getElementById('form')
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const spanError = document.querySelector('.container-flex_left_error')
    const inputValue = document.getElementById('email')
    const successMessage = document.getElementById('successMessage')
    const formNewsLetter = document.getElementById('formNews-letter')
    const btnDismiss = document.getElementById('btn-dismiss')
    
    
    form.addEventListener('submit', function(e){
        e.preventDefault()
        
        // console.log(inputValue)
        if(inputValue.value === '' || !emailRegex.test(inputValue.value)){
            inputValue.classList.add('container-flex_left_inputError')
            spanError.classList.add('container-flex_left_error')
            spanError.style.display = 'block'
            
        }
        else{
            formNewsLetter.style.display = 'none'
            successMessage.style.display = 'block'
            
            inputValue.classList.remove('container-flex_left_inputError')
            spanError.classList.remove('container-flex_left_error')
            spanError.style.display = 'none'

            console.log(successMessage.style.display)
        }
    })


    btnDismiss.addEventListener('click', function(){
        formNewsLetter.style.display = 'flex'
        successMessage.style.display = 'none'
        form.reset()

    })
    


})