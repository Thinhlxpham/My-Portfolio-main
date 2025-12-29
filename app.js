function openMenu(){
  const body = document.body
  body.classList.add("open")
}
function closeMenu(){
  const body = document.body
  body.classList.remove("open")
}

// template_2lqhc7p
// service_s1zu6ca
// OJxPPthQIl_lY8FZu

async function sendEmail(event){
  event.preventDefault()
  const body = document.body;
  const loading = document.querySelector('.contact_form_loading')
  const form = document.querySelector(".contact_form")
  
  try{
    loading.classList.remove("hidden")

  await emailjs.sendForm(
    "service_s1zu6ca",
    "template_2lqhc7p",
    event.target, 
    "OJxPPthQIl_lY8FZu");

    
    form.reset();
    loading.classList.add("hidden")
    body.classList.add("success-open")
    sentTimeout(() => {
      body.classList.remove("success-open")
    }, 5000)
  }
  catch{
    loading.classList.add("hidden")
    alert("An error has been occured. Please try again later or contact my email thinhpham1842005@gmail.com!")

  }
  
}