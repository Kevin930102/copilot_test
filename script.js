// 輪播圖或互動功能可在此擴充
// 目前僅示範導覽列點擊效果

document.querySelectorAll('nav ul li a').forEach(function(link) {
    link.addEventListener('click', function(e) {
        // 可根據需求加入平滑滾動等效果
        // e.preventDefault();
    });
});
