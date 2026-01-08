/* header */
$(document).ready(function(){

  $(".main").hover(function(){
    $(this).find(".lnb").stop().slideDown();
  }, function(){
    $(this).find(".lnb").stop().slideUp();
  });

});