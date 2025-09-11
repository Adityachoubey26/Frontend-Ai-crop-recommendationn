// Initialize particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = Math.random() * 4 + 2 + 'px';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}
createParticles();

// Form functionality
let currentStep = 1;
const totalSteps = 5;

const form = document.getElementById('farmerForm');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');

const formSteps = document.querySelectorAll('.form-step');
const progressFill = document.querySelector('.progress-fill');
const stepDots = document.querySelectorAll('.step-dot');
const checkboxGroups = document.querySelectorAll('.checkbox-item');

function updateProgress() {
    const progress = (currentStep / totalSteps) * 100;
    progressFill.style.width = progress + '%';
    
    stepDots.forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index + 1 < currentStep) {
            dot.classList.add('completed');
        } else if (index + 1 === currentStep) {
            dot.classList.add('active');
        }
    });
}

function showStep(step) {
    formSteps.forEach(stepElement => {
        stepElement.classList.remove('active');
    });
    document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
    
    prevBtn.style.display = step === 1 ? 'none' : 'block';
    nextBtn.style.display = step === totalSteps ? 'none' : 'block';
    submitBtn.style.display = step === totalSteps ? 'block' : 'none';
    
    updateProgress();
}

function validateStep(step) {
    const inputs = document.querySelectorAll(`.form-step[data-step="${step}"] [required]`);
    for (const input of inputs) {
        if (!input.value) {
            input.focus();
            return false;
        }
    }
    const checkboxGroupsInStep = document.querySelectorAll(`.form-step[data-step="${step}"] .checkbox-group`);
    for (const group of checkboxGroupsInStep) {
        const checkboxes = group.querySelectorAll('input[type="checkbox"]');
        let checked = false;
        for (const checkbox of checkboxes) {
            if (checkbox.checked) {
                checked = true;
                break;
            }
        }
        if (!checked) {
            alert('Please select at least one option.');
            return false;
        }
    }
    return true;
}

nextBtn.addEventListener('click', () => {
    if (validateStep(currentStep)) {
        currentStep++;
        showStep(currentStep);
    }
});

prevBtn.addEventListener('click', () => {
    currentStep--;
    showStep(currentStep);
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Handle multiple checkboxes
        const crops = Array.from(document.querySelectorAll('input[name="crops"]:checked')).map(cb => cb.value);
        const pesticides = Array.from(document.querySelectorAll('input[name="pesticides"]:checked')).map(cb => cb.value);
        const challenges = Array.from(document.querySelectorAll('input[name="challenges"]:checked')).map(cb => cb.value);

        data.crops = crops;
        data.pesticides = pesticides;
        data.challenges = challenges;

        console.log(data);
        alert('Profile setup complete! Check the console for data.');
    }
});

checkboxGroups.forEach(item => {
    item.addEventListener('click', () => {
        const checkbox = item.querySelector('input[type="checkbox"]');
        checkbox.checked = !checkbox.checked;
        item.classList.toggle('selected', checkbox.checked);
    });
    const checkbox = item.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', () => {
        item.classList.toggle('selected', checkbox.checked);
    });
});