
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function predictHealth(event) {
    event.preventDefault();
    const age = parseInt(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const activity = document.getElementById('activity').value;

    let bmi = (weight / ((height / 100) ** 2)).toFixed(2);
    let prediction = '';

    if (bmi < 18.5) prediction = 'Underweight - Eat more protein and carbs!';
    else if (bmi < 25) prediction = 'Normal - Keep maintaining your lifestyle!';
    else if (bmi < 30) prediction = 'Overweight - Focus on cardio and balanced meals!';
    else prediction = 'Obese - Consult a nutritionist and start exercising regularly!';

    document.getElementById('result').innerHTML = `<h3>Your BMI: ${bmi}</h3><p>${prediction}</p>`;
}
