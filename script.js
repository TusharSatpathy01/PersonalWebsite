// Mobile Menu Toggle
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('mobile-menu');
if (btn && menu) {
    btn.addEventListener('click', () => menu.classList.toggle('hidden'));
}

// Interactive Project Filtering Logic
function filterProjects(category) {
    const items = document.querySelectorAll('.project-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(b => {
        b.classList.remove('bg-neonPurple', 'text-white');
        b.classList.add('bg-surface', 'border', 'border-surfaceBorder', 'text-gray-300');
    });
    event.target.classList.remove('bg-surface', 'border', 'border-surfaceBorder', 'text-gray-300');
    event.target.classList.add('bg-neonPurple', 'text-white');

    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Project Details Modal Control Functions
function openModal(title, description, techArray, linkUrl, category) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-description').innerText = description;
    document.getElementById('modal-category').innerText = category;
    document.getElementById('modal-link').href = linkUrl;
    
    const techContainer = document.getElementById('modal-tech');
    techContainer.innerHTML = '';
    techArray.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'px-3 py-1 rounded-lg bg-obsidian border border-surfaceBorder text-xs text-neonPurple font-semibold';
        span.innerText = tech;
        techContainer.appendChild(span);
    });

    document.getElementById('project-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('project-modal').classList.add('hidden');
}

const projModal = document.getElementById('project-modal');
if (projModal) {
    projModal.addEventListener('click', (e) => {
        if (e.target.id === 'project-modal') {
            closeModal();
        }
    });
}

// Certificate Lightbox Zoom Modal Functions
function openCertModal(title, subtitle, imgSrc) {
    document.getElementById('cert-modal-title').innerText = title;
    document.getElementById('cert-modal-subtitle').innerText = subtitle;
    document.getElementById('cert-modal-img').src = imgSrc;
    document.getElementById('cert-modal').classList.remove('hidden');
}

function closeCertModal() {
    document.getElementById('cert-modal').classList.add('hidden');
}

const certModal = document.getElementById('cert-modal');
if (certModal) {
    certModal.addEventListener('click', (e) => {
        if (e.target.id === 'cert-modal') {
            closeCertModal();
        }
    });
}

// Interactive Video Hover-Play Logic
document.querySelectorAll('.project-item').forEach(card => {
    const video = card.querySelector('video');
    const icon = card.querySelector('.video-icon');

    if (video) {
        card.addEventListener('mouseenter', () => {
            video.play();
            if(icon) {
                icon.classList.remove('fa-play');
                icon.classList.add('fa-pause');
            }
        });

        card.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
            if(icon) {
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
            }
        });
    }
});

// Email Verification & WhatsApp Handler Script
async function verifyAndSendToWhatsApp(event) {
    event.preventDefault();
    
    const name = document.getElementById('wa-name').value.trim();
    const email = document.getElementById('wa-email').value.trim();
    const message = document.getElementById('wa-msg').value.trim();
    const submitBtn = document.getElementById('submit-btn');
    
    // Replace with your actual Abstract API key
    const apiKey = "2a8bb5b4669942319977ddee1f1ce085"; 
    
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying Email...';
    submitBtn.disabled = true;

    try {
        const response = await fetch(`https://emailreputation.abstractapi.com/v1/?api_key=${apiKey}&email=${email}`);
        const data = await response.json();
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        if (!data.email_deliverability || data.email_deliverability.status !== "deliverable") {
            alert("⚠️ This email address does not appear to exist or cannot receive mail. Please enter an active, valid email.");
            document.getElementById('wa-email').focus();
            return;
        }
        
        const phoneNumber = "918260618906"; 
        const text = `*New Portfolio Inquiry*%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Message:* ${encodeURIComponent(message)}`;
        
        window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');

    } catch (error) {
        console.error("API Verification Error:", error);
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        alert("Network error during email check. Please try again.");
    }
}

// Interactive Particle Net Canvas Animation
const canvas = document.getElementById('particle-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const mouse = { x: null, y: null, radius: 150 };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.size = Math.random() * 2 + 1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
        }
        draw() {
            ctx.fillStyle = 'rgba(168, 85, 247, 0.4)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numParticles = (canvas.width * canvas.height) / 14000;
        for (let i = 0; i < numParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();

            for (let j = i + 1; j < particlesArray.length; j++) {
                let dx = particlesArray[i].x - particlesArray[j].x;
                let dy = particlesArray[i].y - particlesArray[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.strokeStyle = `rgba(168, 85, 247, ${0.15 * (1 - dist / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }

            if (mouse.x !== null && mouse.y !== null) {
                let mDx = particlesArray[i].x - mouse.x;
                let mDy = particlesArray[i].y - mouse.y;
                let mDist = Math.sqrt(mDx * mDx + mDy * mDy);
                if (mDist < mouse.radius) {
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.3 * (1 - mDist / mouse.radius)})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
}