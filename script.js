AOS.init({ duration: 1000, once: true });

particlesJS("particles-js", {
    "particles": {
        "number": { "value": 85 },
        "color": { "value": "#00f2ff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.4 },
        "size": { "value": 3 },
        "line_linked": { "enable": true, "distance": 150, "color": "#00f2ff", "opacity": 0.3, "width": 1 },
        "move": { "enable": true, "speed": 1.5 }
    }
});

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const btn = document.getElementById('theme-toggle');
    btn.innerText = document.body.classList.contains('light-mode') ? ' المود النهاري ☀' : 'المود اليلى 🌙';
}

function fireCannon() {
    const name = document.getElementById('p_name').value;
    const desc = document.getElementById('p_desc').value;
    if(!name || !desc) return alert("من فضلك املأ البيانات أولاً!");
    
    const cannon = document.getElementById('cannon-img');
    cannon.style.transform = 'scale(1.3) rotate(-20deg)';
    
    setTimeout(() => {
        cannon.style.transform = 'scale(1) rotate(0)';
        const msg = `🚀 طلب مشروع جديد:\n👤 العميل: ${name}\n📝 الوصف: ${desc}`;
        window.open(`https://wa.me/201112918241?text=${encodeURIComponent(msg)}`);
    }, 300);
}

let idx = 0;
setInterval(() => {
    idx = (idx + 1) % 6; 
    document.getElementById('mainSlider').style.transform = `translateX(${idx * 100}%)`;
}, 8000);

function openPrivacy() { document.getElementById('privacyModal').style.display = "block"; }
function closePrivacy() { document.getElementById('privacyModal').style.display = "none"; }

function sendJobToWA(event) {
    event.preventDefault();
    const name = document.getElementById('j_name').value;
    const phone = document.getElementById('j_phone').value;
    const email = document.getElementById('j_email').value;
    const exp = document.getElementById('j_exp').value;
    const msg = `🎖️ طلب انضمام لمسوق جديد:\n👤 الاسم: ${name}\n📱 واتساب: ${phone}\n📧 إيميل: ${email}\n💼 الخبرة: ${exp}`;
    window.open(`https://wa.me/201112918241?text=${encodeURIComponent(msg)}`);
}