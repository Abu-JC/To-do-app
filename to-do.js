document.addEventListener('DOMContentLoaded', function(){
const things=document.querySelector('#Activities')
//Hide activities
const hide = document.querySelector('#check') ;
hide.addEventListener('change', function(e) {
    if(hide.checked){
        things.style.display = "none"}
        else{ things.style.display ="block"

        }
    
})
//Add an activity & Submitting
const to_do=document.querySelector('#to-do')
 const functions=document.forms['function'];
 functions.addEventListener('submit',function(e){
    e.preventDefault();
    const Value = functions.querySelector('input[type="text"]').value;

const li=document.createElement('li');
const activity=document.createElement('span');
const delete_button=document.createElement('span');
activity.classList.add(`action`);
delete_button.classList.add(`delete`);

delete_button.textContent='Delete';
activity.textContent= Value;

li.appendChild(activity);
li.appendChild(delete_button);
to_do.appendChild(li);


 });

})
