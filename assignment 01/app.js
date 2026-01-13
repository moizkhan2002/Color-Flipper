 const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFBE0B', '#FB5607', '#8338EC', '#131416ff', '#06D6A0', '#830b69ff'];
    
    function flipColor() {
      document.querySelector('.col-1').style.backgroundColor = 
        colors[Math.floor(Math.random() * colors.length)];
    }