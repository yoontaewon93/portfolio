// Skill bar animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-fill').forEach(bar => {
                bar.style.width = bar.dataset.width + '%';
            });
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));

// Contact form AJAX submit
document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const msg  = document.getElementById('form-msg');
    const btn  = form.querySelector('button[type=submit]');

    btn.disabled = true;
    btn.textContent = '전송 중...';
    msg.style.color = '';
    msg.textContent = '';

    try {
        const res  = await fetch('contact', {
            method: 'POST',
            body: new FormData(form)
        });
        const data = await res.json();

        if (data.status === 'ok') {
            msg.style.color = '#3fb950';
            msg.textContent = data.message;
            form.reset();
        } else {
            msg.style.color = '#f85149';
            msg.textContent = data.message;
        }
    } catch {
        msg.style.color = '#f85149';
        msg.textContent = '전송에 실패했습니다. 잠시 후 다시 시도해주세요.';
    } finally {
        btn.disabled = false;
        btn.textContent = '전송하기';
    }
});

// Smooth active nav highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
        if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
            navLinks.forEach(a => a.style.color = '');
            const active = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
            if (active) active.style.color = 'var(--accent)';
        }
    });
});
