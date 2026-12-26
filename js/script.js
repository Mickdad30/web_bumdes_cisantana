$(function () {
  // Kartu naik saat disentuh kursor
  $('.kartu').hover(function () {
    $(this).toggleClass('naik');
  });
});