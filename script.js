document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const toggleInput = document.getElementById('billing-toggle');
    const monthlyLabel = document.getElementById('monthly-label');
    const yearlyLabel = document.getElementById('yearly-label');
    const usersSlider = document.getElementById('users-slider');
    const usersCount = document.getElementById('users-count');
    
    // Price displays
    const priceBasic = document.getElementById('price-basic');
    const pricePro = document.getElementById('price-pro');
    const priceEnterprise = document.getElementById('price-enterprise');
    const periods = document.querySelectorAll('.period');
    
    // Summary
    const grandTotalAmount = document.getElementById('grand-total-amount');
    const summaryText = document.getElementById('summary-text');
    
    // Base prices per user per month
    const basePrices = {
        basic: 10,
        pro: 25,
        enterprise: 50
    };
    
    const yearlyDiscount = 0.8; // 20% discount
    
    // Initialize default state
    toggleInput.checked = true; // Default to yearly for better perceived value
    
    function calculatePrices() {
        const users = parseInt(usersSlider.value);
        const isYearly = toggleInput.checked;
        const multiplier = isYearly ? yearlyDiscount : 1;
        
        // Update labels
        if (isYearly) {
            yearlyLabel.classList.add('active');
            monthlyLabel.classList.remove('active');
            periods.forEach(p => p.textContent = '/mo (billed annually)');
        } else {
            monthlyLabel.classList.add('active');
            yearlyLabel.classList.remove('active');
            periods.forEach(p => p.textContent = '/mo');
        }
        
        // Calculate and update tier prices (monthly equivalent)
        const calcBasic = Math.round(basePrices.basic * multiplier);
        const calcPro = Math.round(basePrices.pro * multiplier);
        const calcEnterprise = Math.round(basePrices.enterprise * multiplier);
        
        animateValue(priceBasic, parseInt(priceBasic.innerText), calcBasic, 300);
        animateValue(pricePro, parseInt(pricePro.innerText), calcPro, 300);
        animateValue(priceEnterprise, parseInt(priceEnterprise.innerText), calcEnterprise, 300);
        
        // Update summary (assuming user selects Pro tier by default for summary)
        // Grand total is what they pay NOW (either 1 month or 12 months)
        const totalMonths = isYearly ? 12 : 1;
        const totalCost = calcPro * users * totalMonths;
        
        animateValue(grandTotalAmount, parseInt(grandTotalAmount.innerText.replace(/,/g, '')), totalCost, 400, true);
        
        summaryText.textContent = `Based on ${users} users on Professional tier, billed ${isYearly ? 'yearly' : 'monthly'}.`;
    }

    // Number animation function
    function animateValue(obj, start, end, duration, formatComma = false) {
        if (start === end) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            let current = Math.floor(easeProgress * (end - start) + start);
            
            if (formatComma) {
                obj.innerHTML = current.toLocaleString();
            } else {
                obj.innerHTML = current;
            }
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = formatComma ? end.toLocaleString() : end;
            }
        };
        window.requestAnimationFrame(step);
    }

    // Event Listeners
    toggleInput.addEventListener('change', calculatePrices);
    
    usersSlider.addEventListener('input', (e) => {
        usersCount.textContent = e.target.value;
        calculatePrices();
        
        // Update slider track background
        const value = (e.target.value - e.target.min) / (e.target.max - e.target.min) * 100;
        e.target.style.background = `linear-gradient(to right, var(--accent) 0%, var(--accent) ${value}%, rgba(255, 255, 255, 0.1) ${value}%, rgba(255, 255, 255, 0.1) 100%)`;
    });

    // Initial calculation
    calculatePrices();
    
    // Set initial slider background
    const initialValue = (usersSlider.value - usersSlider.min) / (usersSlider.max - usersSlider.min) * 100;
    usersSlider.style.background = `linear-gradient(to right, var(--accent) 0%, var(--accent) ${initialValue}%, rgba(255, 255, 255, 0.1) ${initialValue}%, rgba(255, 255, 255, 0.1) 100%)`;
});
