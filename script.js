/*=============== SHOW SIDEBAR ===============*/
const nevmenu = document.getElementById('sidebar'),
navtoggle=document.getElementById('nav-toggle'),
navclose = document.getElementById('nav-close')


/*===== SIDEBAR SHOW =====*/
/* Validate If Constant Exists */
if(navtoggle){
  navtoggle.addEventListener("click",()=>{
    nevmenu.classList.add('show-sidebar')
  })
}

/*===== SIDEBAR HIDDEN =====*/
/* Validate If Constant Exists */
if(navclose){
  navclose.addEventListener("click",()=>{
    nevmenu.classList.remove('show-sidebar')
  })
}


/*=============== SKILLS TABS ===============*/
 const tabs = document.querySelectorAll('[data-target]'),
 tabContent = document.querySelectorAll('[data-content]')
  tabs.forEach(tab=>{
    tab.addEventListener("click", ()=>{
        const target = document.querySelector(tab.dataset.target)
        tabContent.forEach(tabContents =>{
            tabContents.classList.remove('skills__active')
        })
        target.classList.add('skills__active')


        tabs.forEach(tab =>{
            tab.classList.remove('skills__active')
        })
        tab.classList.add('skills__active')
    })
  })
/*=============== MIXITUP FILTER PORTFOLIO ===============*/
let mixerPortfolio = mixitup('.work__container',{
  selectors:{
    target:'.work__card'
  },
  animation:{
    duration:300
  }
})


/*===== Link Active Work =====*/
const linkwork =  document.querySelectorAll('.work__item')

function activeWork(){
  linkwork.forEach(l=> l.classList.remove('active-work'))
  this.classList.add('active-work')
}
linkwork.forEach(l=>l.addEventListener("click",activeWork))
/*I===== Work Popup =====*/

document.addEventListener("click",(e)=>{
  if(e.target.classList.contains("work__button")){
    togglePortfolioPopup();
    portfolioItemDetails(e.target.parentElement);
  }
})

function togglePortfolioPopup(){
  document.querySelector(".portfolio__popup").classList.toggle("open")
}

document.querySelector(".portfolio__popup-close").addEventListener("click",togglePortfolioPopup)

function portfolioItemDetails(portfolioItem){
  document.querySelector(".pp__thumbnail img").src = portfolioItem.querySelector(".work__img").src;
  document.querySelector(".portfolio__popup-subtitle span").innerHTML = portfolioItem.querySelector(".work__title").innerHTML;
  document.querySelector(".portfolio__popup-body span").innerHTML = portfolioItem.querySelector(".portfolio__item-details").innerHTML;
}
/*=============== SERVICES MODAL ===============*/

const modalViews = document.querySelectorAll('.services__modal'),
modelbtns= document.querySelectorAll('.services__button'),
modalcloses = document.querySelectorAll('.services__modal-close')

let modal = function(modalclick){
  modalViews[modalclick].classList.add('active-modal')
}

modelbtns.forEach((modelbtn,i)=>{
  modelbtn.addEventListener('click',()=>{
    modal(i)
  })
})

modalcloses.forEach((modalclose)=>{
  modalclose.addEventListener("click",()=>{
    modalViews.forEach((modalView)=>{
      modalView.classList.remove('active-modal')
    })
  })
})
/*=============== SWIPER TESTIMONIAL ===============*/
let swiper= new Swiper(".testimonials__container",{
  spaceBetween:24,
  Loop:true,
  grabCursor:true,
  
  pagination:{
    el:".swiper-pagination",
    clickable:true,
  },

  breakpoints:{
    576:{
      slidesPerView:2,
    },
    768:{
      slidesPerView:2,
      spaceBetween :48,
    },
  },
});


/*=============== INPUT ANIMATION ===============*/
const inputs = document.querySelectorAll(".input");

function focusFunc(){
  let parent=this.parentNode;
  parent.classList.add("focus");
}
function blurfunc(){
    let parent = this.parentNode;
    if(this.value == ""){
      parent.classList.remove("focus");
    }
}

inputs.forEach((input)=>{
  input.addEventListener("focus",focusFunc);
  input.addEventListener("blur",blurfunc);
})
/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll",navHighlighter);
function navHighlighter(){
  let scrollY = window.pageYOffset;
  
  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop -50,
    sectionId = current.getAttribute("id");

    if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
      document.querySelector('.nav__menu a[href*='+ sectionId +']').classList.add("active-link")
    }
    else{
      document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove("active-link")
    }
  })
 
}

/*=============== SHOW SCROLL UP ===============*/
function scrollup(){
  const scrollup = document.getElementById('scroll-up');
  //when the scroll is higher the 350 viewport height, add the show-scroll class to the a tag with the scroll

if(this.scrollY >= 350)
  scrollup.classList.add('show-scroll');
else
scrollup.classList.remove('show-scroll');
}

window.addEventListener('scroll', scrollup);