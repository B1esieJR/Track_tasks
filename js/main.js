'use strict';

function submitForm(){
    const textArea=document.querySelector('.input').value;
    document.querySelector('.panel').innerText=textArea;
    document.querySelector('.input').value='';
    // document.querySelector('.notification').classList.add('notification_active');
    // document.querySelector('.notification').classList.remove('notification_hidden');
    console.log(document.querySelector('.notification').getAttribute('class'));
    document.querySelector('.notification').setAttribute('key',1);

    const Obj=JSON.stringify({
        text: document.querySelector('.input').value
    });
    localStorage.setItem('obj', Obj);
}


document.querySelector('.input').addEventListener('keydown', (e)=>{
    if(e.code === 'Enter'){
        submitForm();
    }
})
