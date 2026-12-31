// Áp dụng chế độ sáng hoặc tối trước khi hiển thị trang
(function () {
  try {
    if (localStorage.getItem('mat1052_theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
