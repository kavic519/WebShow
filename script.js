// 添加键盘可访问性和加载指示器
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        // 为卡片添加键盘可访问性
        card.setAttribute('tabindex', '0');
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                this.click();
            }
        });
        
        // 为图片添加加载状态
        const img = card.querySelector('.card-image');
        if (img) {
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
            
            // 如果图片已经缓存，确保它显示
            if (img.complete) {
                img.style.opacity = '1';
            }
        }
    });
    
});