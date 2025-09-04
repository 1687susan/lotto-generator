// 預設為大樂透
let lottoType = 'lotto';

const mainNumbersDisplay = document.getElementById('main-numbers-display');
const specialNumberDisplay = document.getElementById('special-number-display');
const lottoBtn = document.getElementById('lotto-btn');
const powerBtn = document.getElementById('power-btn');
const five39Btn = document.getElementById('539-btn');
const generateBtn = document.getElementById('generate-btn');

function generateNumbers(count, max, specialCount, specialMax) {
    let numbers = [];
    while (numbers.length < count) {
        let num = Math.floor(Math.random() * max) + 1;
        if (!numbers.includes(num)) {
            numbers.push(num);
        }
    }
    numbers.sort((a, b) => a - b);
    
    let specialNumbers = [];
    if (specialCount > 0) {
        while(specialNumbers.length < specialCount) {
            let specialNum = Math.floor(Math.random() * specialMax) + 1;
            // 威力彩第二區號碼可能與主號碼重複，所以不檢查
            specialNumbers.push(specialNum);
        }
    }
    
    return {
        main: numbers,
        special: specialNumbers
    };
}

function updateResultDisplay(main, special) {
    mainNumbersDisplay.innerText = main.join('  ');
    specialNumberDisplay.innerText = special.length > 0 ? `特別號: ${special.join('  ')}` : '';
}

lottoBtn.addEventListener('click', () => {
    lottoType = 'lotto';
    mainNumbersDisplay.innerText = '大樂透 (6+1)';
    specialNumberDisplay.innerText = '';
});

powerBtn.addEventListener('click', () => {
    lottoType = 'power';
    mainNumbersDisplay.innerText = '威力彩 (6+1)';
    specialNumberDisplay.innerText = '';
});

five39Btn.addEventListener('click', () => {
    lottoType = '539';
    mainNumbersDisplay.innerText = '今彩539 (5)';
    specialNumberDisplay.innerText = '';
});

generateBtn.addEventListener('click', () => {
    let result;
    if (lottoType === 'lotto') {
        result = generateNumbers(6, 49, 1, 49);
    } else if (lottoType === 'power') {
        result = generateNumbers(6, 38, 1, 8);
    } else if (lottoType === '539') {
        result = generateNumbers(5, 39, 0, 0);
    }
    
    updateResultDisplay(result.main, result.special);
});