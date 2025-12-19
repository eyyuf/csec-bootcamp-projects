const statusText = document.getElementById('statusText');
const toggleBtn = document.querySelector('#toggleBtn');


let isOn = false;

toggleBtn.addEventListener('click', () => {

    isOn = !isOn;


    if (isOn) {
        statusText.textContent = 'ON';
        statusText.classList.add('on');
    } else {
        statusText.textContent = 'OFF';
        statusText.classList.remove('on');
    }

    console.log(`State changed | Power: ${isOn ? 'ON' : 'OFF'}`);
});
