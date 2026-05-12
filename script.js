// ===== Load Dynamic Content from Admin =====
function loadSiteData() {
    const stored = localStorage.getItem('accpro_data');
    if (!stored) return;

    const data = JSON.parse(stored);

    // Hero
    const heroTitle = document.querySelector('.hero h1');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroTitle) heroTitle.textContent = data.hero.title;
    if (heroSubtitle) heroSubtitle.textContent = data.hero.subtitle;

    const stats = document.querySelectorAll('.stat');
    if (stats.length >= 3) {
        data.hero.stats.forEach((stat, i) => {
            stats[i].querySelector('.stat-number').textContent = stat.number;
            stats[i].querySelector('.stat-label').textContent = stat.label;
        });
    }

    // Services
    const servicesGrid = document.querySelector('.services-grid');
    if (servicesGrid && data.services) {
        servicesGrid.innerHTML = '';
        data.services.forEach(service => {
            servicesGrid.innerHTML += `
                <div class="service-card">
                    <div class="service-icon">${service.icon}</div>
                    <h3>${service.title}</h3>
                    <p>${service.desc}</p>
                </div>
            `;
        });
    }

    // Pricing
    const pricingGrid = document.querySelector('.pricing-grid');
    if (pricingGrid && data.pricing) {
        pricingGrid.innerHTML = '';
        data.pricing.forEach(pkg => {
            const featuredClass = pkg.featured ? ' featured' : '';
            const badge = pkg.featured ? '<div class="pricing-badge">แนะนำ</div>' : '';
            const btnClass = pkg.featured ? 'btn-primary' : 'btn-outline';
            pricingGrid.innerHTML += `
                <div class="pricing-card${featuredClass}">
                    ${badge}
                    <div class="pricing-header">
                        <h3>${pkg.name}</h3>
                        <p class="pricing-desc">${pkg.desc}</p>
                    </div>
                    <div class="pricing-price">
                        <span class="price">${pkg.price}</span>
                        <span class="period">${pkg.period}</span>
                    </div>
                    <ul class="pricing-features">
                        ${pkg.features.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                    <a href="#contact" class="btn ${btnClass} btn-block">เลือกแพ็กเกจ</a>
                </div>
            `;
        });
    }

    // About
    const aboutTitle = document.querySelector('.about-content h2');
    const aboutDesc = document.querySelector('.about-content > p');
    if (aboutTitle) aboutTitle.textContent = data.about.title;
    if (aboutDesc) aboutDesc.textContent = data.about.desc;

    const aboutFeatures = document.querySelector('.about-features');
    if (aboutFeatures && data.about.features) {
        aboutFeatures.innerHTML = '';
        data.about.features.forEach(feature => {
            aboutFeatures.innerHTML += `
                <div class="about-feature">
                    <span class="feature-icon">✅</span>
                    <div>
                        <h4>${feature.title}</h4>
                        <p>${feature.desc}</p>
                    </div>
                </div>
            `;
        });
    }

    // Contact
    const contactItems = document.querySelectorAll('.contact-item');
    if (contactItems.length >= 4) {
        // Address
        contactItems[0].querySelector('p').innerHTML = data.contact.address.replace(/\n/g, '<br>');
        // Phone
        contactItems[1].querySelector('p').innerHTML = `${data.contact.phone1}<br>${data.contact.phone2}`;
        // Email
        contactItems[2].querySelector('p').textContent = data.contact.email;
        // Hours
        contactItems[3].querySelector('p').innerHTML = `จันทร์ - ศุกร์: ${data.contact.hours1}<br>เสาร์: ${data.contact.hours2}`;
    }

    // Logos
    const logosContainer = document.querySelector('.trusted-logos');
    if (logosContainer && data.logos && data.logos.length > 0) {
        logosContainer.innerHTML = '';
        data.logos.forEach(logo => {
            logosContainer.innerHTML += `<div class="trusted-logo">${logo.icon} ${logo.name}</div>`;
        });
    }
}

// Load data on page load
document.addEventListener('DOMContentLoaded', function() {
    loadSiteData();
    loadCompanyLogoOnSite();
});

// ===== Load Company Logo on Main Site =====
function loadCompanyLogoOnSite() {
    const logoData = localStorage.getItem('accpro_logo');
    const companyName = localStorage.getItem('accpro_company_name');

    // Update company name on all .logo-text elements
    if (companyName) {
        document.querySelectorAll('.logo-text').forEach(el => {
            el.textContent = companyName;
        });
        // Update page title
        document.title = `${companyName} | รับทำบัญชี ยื่นภาษี ตรวจสอบบัญชี`;
    }

    // Replace all logo marks with the uploaded image
    if (logoData) {
        document.querySelectorAll('.logo').forEach(logoEl => {
            const logoMark = logoEl.querySelector('.logo-mark');
            if (logoMark) {
                const img = document.createElement('img');
                img.src = logoData;
                img.alt = 'โลโก้บริษัท';
                img.style.height = '36px';
                img.style.width = 'auto';
                img.style.borderRadius = '6px';
                logoMark.replaceWith(img);
            }
        });
    }
}

// ===== Mobile Navigation Toggle =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 72;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    // Basic validation
    if (!data.name || !data.phone) {
        showNotification('กรุณากรอกชื่อและเบอร์โทรศัพท์', 'error');
        return;
    }

    // Save message to localStorage for admin
    const submitBtn = this.querySelector('button[type="submit"]');
    submitBtn.textContent = 'กำลังส่ง...';
    submitBtn.disabled = true;

    setTimeout(() => {
        // Store message
        const stored = localStorage.getItem('accpro_data');
        if (stored) {
            const siteData = JSON.parse(stored);
            if (!siteData.messages) siteData.messages = [];
            siteData.messages.unshift({
                name: data.name,
                phone: data.phone,
                email: data.email || '',
                service: data.service || '',
                message: data.message || '',
                date: new Date().toLocaleString('th-TH')
            });
            localStorage.setItem('accpro_data', JSON.stringify(siteData));
        }

        showNotification('ส่งข้อความเรียบร้อยแล้ว เราจะติดต่อกลับโดยเร็ว', 'success');
        this.reset();
        submitBtn.textContent = 'ส่งข้อความ';
        submitBtn.disabled = false;
    }, 1500);
});

// ===== Notification =====
function showNotification(message, type) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Styles
    Object.assign(notification.style, {
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        padding: '16px 24px',
        borderRadius: '8px',
        color: '#fff',
        fontWeight: '500',
        fontSize: '0.95rem',
        zIndex: '9999',
        animation: 'slideIn 0.3s ease',
        maxWidth: '400px',
        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.2)'
    });

    notification.style.background = type === 'success' ? '#16a34a' : '#dc2626';

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(10px)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ===== Scroll Animation =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate elements on scroll
document.querySelectorAll('.service-card, .pricing-card, .about-feature, .contact-item, .testimonial-card, .step-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ===== Counter Animation =====
function animateCounter(el) {
    const text = el.textContent;
    const target = parseInt(el.dataset.count) || parseInt(text);
    if (!target) return;

    const suffix = text.replace(/[\d,]/g, '');
    const duration = 2000;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number[data-count]').forEach(el => {
    counterObserver.observe(el);
});

// ===== Navbar Active Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                link.classList.add('active-link');
            } else {
                link.classList.remove('active-link');
            }
        }
    });
});

// Add CSS animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);
