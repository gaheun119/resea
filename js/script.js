/* goto top */
const scrollTop = document.querySelector('.scrollTop_btn_pc');
const section0 = document.querySelector('#section0');

if(scrollTop && section0){
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const sectionTop = section0.offsetTop;
    const sectionHeight = section0.offsetHeight;

    if (scrollY < sectionTop + sectionHeight){
      scrollTop.classList.remove('show');
    }else{
      scrollTop.classList.add('show');
    }
  })

  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
};

/* section1 - swiper */
const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,

  pagination: {
    el: '.swiper-pagination',
    clickable: true, 
  },
  autoplay:{
    delay: 3000
  },
});

/* section3 - count */
$(function(){
  let counted = false; 
  
  $(window).on('scroll', function(){
    const section3 = $('#section3');
    const section3Top = section3.offset().top;
    const scrollTop = $(window).scrollTop();
    const windowHeight = $(window).height();

    if (!counted && scrollTop + windowHeight > section3Top + 100) {
      counted = true;

      $('.count').each(function(){
        let crt = $(this);
        let countTo = parseInt(crt.attr('data-count'));

        $({ countNum: 0 }).animate({ countNum: countTo }, {
          duration: 4000, 
          easing: 'linear',
          step: function(){
            crt.text(Math.floor(this.countNum).toLocaleString());
          },
          complete: function(){
            crt.text(this.countNum.toLocaleString());
          }
        });
      });
    }
  });
});

/* 탭 */
const tab = document.querySelector(".tab_menu");
const tabMenuList = document.querySelectorAll(".tab_menu li");
const tabContent = document.querySelectorAll(".tab_contents>div");

tab.addEventListener("click", (e) => {
  if (e.target.tagName !== 'LI') return; 
  const ListOrder = e.target.dataset.alt

  tabMenuList.forEach(function(e){
    e.classList.remove("active")
  });
  e.target.classList.add("active");

  tabContent.forEach(function (event){
    if(event.dataset.order == ListOrder){
      event.classList.add("show");
    }else{
      event.classList.remove("show");
    };
  });
});