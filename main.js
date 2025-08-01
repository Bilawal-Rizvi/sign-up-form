const Sumbitbtn=document.querySelector('#submitBtn');
let Nameerror=document.querySelector('#NameError');
var Emailerror=document.querySelector('#EmailError');
let passerror=document.querySelector('#passError');

Sumbitbtn.addEventListener('click',(e)=>{
e.preventDefault();

if(VAlidateName() && VAlidateEmaill()&& VAlidatepass()){ 
    alert("form is submitted");
}
})
function VAlidateName(){
    let name=document.querySelector('#name').value;
    if(name.length==0){
        Nameerror.style.display='block';
        Nameerror.previousElementSibling.classList.add('fa-circle-xmark');
        return false;
    }
    if(!name.match(/^[a-z]+\s[a-z ]+$/i)){
        Nameerror.style.display='block';
        Nameerror.previousElementSibling.classList.add('fa-circle-xmark');       
        Nameerror.innerHTML='Full name is required';
        return false;
    }
        
        Nameerror.style.display='none';
       Nameerror.previousElementSibling.classList.remove('fa-circle-xmark');
      Nameerror.previousElementSibling.classList.add('fa-circle-check');
       Nameerror.previousElementSibling.style.color='lightgreen';
    return true;

}
function VAlidateEmaill(){
    let email=document.querySelector('#email').value;
    if(email.length==0){
        Emailerror.style.display='block';
        Emailerror.previousElementSibling.classList.add('fa-circle-xmark');
        return false;
    }
   
    if(!email.match(  /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/)){
        Emailerror.style.display='block';
         Emailerror.previousElementSibling.classList.add('fa-circle-xmark');
        Emailerror.innerHTML='Email is required';
        return false;
    }
      Emailerror.previousElementSibling.classList.remove('fa-circle-xmark');
      Emailerror.previousElementSibling.classList.add('fa-circle-check');
       Emailerror.previousElementSibling.style.color='lightgreen';
        Emailerror.style.display='none';
     
    return true;

}

function VAlidatepass(){
    let password=document.querySelector('#password').value;
    if(password.length==0){
        passerror.style.display='block';
        passerror.previousElementSibling.classList.add('fa-circle-xmark');
        return false;
    }
   
    if(!password.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?]).{8,}$/)){
        passerror.style.display='block';
         passerror.previousElementSibling.classList.add('fa-circle-xmark');
        passerror.innerHTML='password should have at least At least 8 characters At least one uppercase letter At least one lowercase letterAt least one number At least one special character (e.g. !@#$%^&*())';
        passerror.style.fontsize='14px';
        return false;
    }
      passerror.previousElementSibling.classList.remove('fa-circle-xmark');
      passerror.previousElementSibling.classList.add('fa-circle-check');
       passerror.previousElementSibling.style.color='lightgreen';
        passerror.style.display='none';
     
    return true;

}