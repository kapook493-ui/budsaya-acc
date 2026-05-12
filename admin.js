// ===== Default Data =====
const defaultData = {
    hero: {
        title: 'บริการรับทำบัญชีครบวงจร',
        subtitle: 'ดูแลงานบัญชีและภาษีของคุณอย่างมืออาชีพ ให้คุณมีเวลาโฟกัสกับธุรกิจ',
        stats: [
            { number: '500+', label: 'ลูกค้าไว้วางใจ' },
            { number: '15+', label: 'ปีประสบการณ์' },
            { number: '100%', label: 'ยื่นภาษีตรงเวลา' }
        ]
    },
    services: [
        { icon: '📒', title: 'รับทำบัญชี', desc: 'จัดทำบัญชีรายเดือน บันทึกรายรับ-รายจ่าย จัดทำงบการเงิน ตามมาตรฐานการบัญชี' },
        { icon: '🧾', title: 'ยื่นภาษี', desc: 'ยื่นภาษีมูลค่าเพิ่ม ภาษีหัก ณ ที่จ่าย ภาษีเงินได้นิติบุคคล ครบทุกแบบ ตรงเวลา' },
        { icon: '🔍', title: 'ตรวจสอบบัญชี', desc: 'ตรวจสอบงบการเงินโดยผู้สอบบัญชีรับอนุญาต (CPA) เพื่อความน่าเชื่อถือ' },
        { icon: '🏢', title: 'จดทะเบียนบริษัท', desc: 'จดทะเบียนจัดตั้งบริษัท ห้างหุ้นส่วน จดทะเบียนภาษีมูลค่าเพิ่ม ประกันสังคม' },
        { icon: '📋', title: 'วางระบบบัญชี', desc: 'ออกแบบและวางระบบบัญชีให้เหมาะสมกับธุรกิจ พร้อมอบรมการใช้งาน' },
        { icon: '💼', title: 'ที่ปรึกษาภาษี', desc: 'ให้คำปรึกษาด้านภาษีและการวางแผนภาษี เพื่อประหยัดภาษีอย่างถูกกฎหมาย' }
    ],
    pricing: [
        {
            name: 'Starter',
            desc: 'สำหรับธุรกิจขนาดเล็ก',
            price: '3,500',
            period: 'บาท/เดือน',
            featured: false,
            features: ['รายการไม่เกิน 30 รายการ/เดือน', 'จัดทำบัญชีรายเดือน', 'ยื่น ภ.พ.30', 'ยื่น ภ.ง.ด.1, 3, 53', 'ปิดงบการเงินประจำปี']
        },
        {
            name: 'Business',
            desc: 'สำหรับธุรกิจขนาดกลาง',
            price: '7,500',
            period: 'บาท/เดือน',
            featured: true,
            features: ['รายการไม่เกิน 100 รายการ/เดือน', 'จัดทำบัญชีรายเดือน', 'ยื่นภาษีครบทุกแบบ', 'ปิดงบการเงินประจำปี', 'ที่ปรึกษาภาษีเบื้องต้น', 'จัดทำรายงานผู้สอบบัญชี']
        },
        {
            name: 'Enterprise',
            desc: 'สำหรับธุรกิจขนาดใหญ่',
            price: '15,000+',
            period: 'บาท/เดือน',
            featured: false,
            features: ['รายการไม่จำกัด', 'จัดทำบัญชีรายเดือน', 'ยื่นภาษีครบทุกแบบ', 'ปิดงบการเงินประจำปี', 'ที่ปรึกษาภาษีเต็มรูปแบบ', 'วางระบบบัญชี', 'ผู้จัดการบัญชีส่วนตัว']
        }
    ],
    about: {
        title: 'เกี่ยวกับเรา',
        desc: 'สำนักงานบัญชี AccPro ให้บริการด้านบัญชีและภาษีมากว่า 15 ปี ด้วยทีมงานนักบัญชีที่มีคุณวุฒิและประสบการณ์ เราพร้อมดูแลงานบัญชีของคุณอย่างครบวงจร',
        features: [
            { title: 'ทีมงานมืออาชีพ', desc: 'นักบัญชีที่ได้รับใบอนุญาตและมีประสบการณ์ตรง' },
            { title: 'ตรงเวลาเสมอ', desc: 'ยื่นภาษีและส่งงบการเงินตรงตามกำหนดเวลา' },
            { title: 'ราคาเป็นกันเอง', desc: 'ราคาที่เหมาะสมกับขนาดธุรกิจ ไม่มีค่าใช้จ่ายแอบแฝง' },
            { title: 'ปรึกษาได้ตลอด', desc: 'ทีมงานพร้อมตอบคำถามและให้คำปรึกษาทุกเรื่องบัญชี' }
        ]
    },
    contact: {
        address: '123 อาคารบัญชี ชั้น 5\nถนนสุขุมวิท แขวงคลองเตย\nเขตคลองเตย กรุงเทพฯ 10110',
        phone1: '02-xxx-xxxx',
        phone2: '08x-xxx-xxxx',
        email: 'info@accpro.co.th',
        hours1: '08:30 - 17:30',
        hours2: '09:00 - 12:00'
    },
    logos: [
        { icon: '🏪', name: 'ร้านค้าออนไลน์' },
        { icon: '🏗️', name: 'ธุรกิจก่อสร้าง' },
        { icon: '🍽️', name: 'ร้านอาหาร' },
        { icon: '🏥', name: 'คลินิก' },
        { icon: '💻', name: 'IT & Startup' },
        { icon: '🚚', name: 'โลจิสติกส์' }
    ],
    messages: []
};

// ===== Load Data from LocalStorage =====
function getData() {
    const stored = localStorage.getItem('accpro_data');
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem('accpro_data', JSON.stringify(defaultData));
    return defaultData;
}

function setData(data) {
    localStorage.setItem('accpro_data', JSON.stringify(data));
}

let siteData = getData();

// ===== Toggle Password Visibility =====
const togglePass = document.getElementById('togglePass');
const loginPassInput = document.getElementById('loginPass');

togglePass.addEventListener('click', () => {
    const type = loginPassInput.type === 'password' ? 'text' : 'password';
    loginPassInput.type = type;
    togglePass.innerHTML = type === 'password'
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
});

// ===== Login =====
const loginScreen = document.getElementById('loginScreen');
const adminPanel = document.getElementById('adminPanel');
const loginForm = document.getElementById('loginForm');

// Check if already logged in
if (sessionStorage.getItem('accpro_admin_logged')) {
    loginScreen.style.display = 'none';
    adminPanel.style.display = 'flex';
}

loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const user = document.getElementById('loginUser').value;
    const pass = document.getElementById('loginPass').value;

    if (user === 'admin' && pass === 'admin123') {
        sessionStorage.setItem('accpro_admin_logged', 'true');
        loginScreen.style.display = 'none';
        adminPanel.style.display = 'flex';
        loadAllSections();
    } else {
        showToast('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', 'error');
    }
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('accpro_admin_logged');
    loginScreen.style.display = 'flex';
    adminPanel.style.display = 'none';
});

// ===== Sidebar Navigation =====
const navItems = document.querySelectorAll('.nav-item');
const editorSections = document.querySelectorAll('.editor-section');
const pageTitle = document.getElementById('pageTitle');

const sectionTitles = {
    companylogo: 'จัดการโลโก้บริษัท',
    hero: 'จัดการหน้าแรก (Hero)',
    services: 'จัดการบริการ',
    pricing: 'จัดการแพ็กเกจราคา',
    about: 'จัดการเกี่ยวกับเรา',
    contact: 'จัดการข้อมูลติดต่อ',
    logos: 'จัดการโลโก้ลูกค้า',
    messages: 'ข้อความจากลูกค้า'
};

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const section = item.dataset.section;

        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        editorSections.forEach(s => s.classList.remove('active'));
        document.getElementById(`editor-${section}`).classList.add('active');

        pageTitle.textContent = sectionTitles[section];

        // Close mobile sidebar
        document.querySelector('.sidebar').classList.remove('open');
    });
});

// Mobile menu toggle
document.getElementById('menuToggle').addEventListener('click', () => {
    document.querySelector('.sidebar').classList.toggle('open');
});

// ===== Load All Sections =====
function loadAllSections() {
    siteData = getData();
    loadHero();
    loadServices();
    loadPricing();
    loadAbout();
    loadContact();
    loadLogos();
    loadMessages();
}

// ===== Hero =====
function loadHero() {
    document.getElementById('heroTitle').value = siteData.hero.title;
    document.getElementById('heroSubtitle').value = siteData.hero.subtitle;
    document.getElementById('stat1Number').value = siteData.hero.stats[0].number;
    document.getElementById('stat1Label').value = siteData.hero.stats[0].label;
    document.getElementById('stat2Number').value = siteData.hero.stats[1].number;
    document.getElementById('stat2Label').value = siteData.hero.stats[1].label;
    document.getElementById('stat3Number').value = siteData.hero.stats[2].number;
    document.getElementById('stat3Label').value = siteData.hero.stats[2].label;
}

// ===== Services =====
function loadServices() {
    const container = document.getElementById('servicesList');
    container.innerHTML = '';
    siteData.services.forEach((service, index) => {
        container.innerHTML += `
            <div class="service-item">
                <div class="item-header">
                    <h4>บริการที่ ${index + 1}</h4>
                    <button class="btn-remove" onclick="removeService(${index})">✕</button>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>ไอคอน (Emoji)</label>
                        <input type="text" class="form-control service-icon-input" value="${service.icon}" data-index="${index}">
                    </div>
                    <div class="form-group">
                        <label>ชื่อบริการ</label>
                        <input type="text" class="form-control service-title-input" value="${service.title}" data-index="${index}">
                    </div>
                </div>
                <div class="form-group">
                    <label>รายละเอียด</label>
                    <textarea class="form-control service-desc-input" rows="2" data-index="${index}">${service.desc}</textarea>
                </div>
            </div>
        `;
    });
}

function addService() {
    siteData.services.push({ icon: '📌', title: 'บริการใหม่', desc: 'รายละเอียดบริการ' });
    loadServices();
}

function removeService(index) {
    siteData.services.splice(index, 1);
    loadServices();
}

// ===== Pricing =====
function loadPricing() {
    const container = document.getElementById('pricingList');
    container.innerHTML = '';
    siteData.pricing.forEach((pkg, index) => {
        container.innerHTML += `
            <div class="pricing-item">
                <div class="item-header">
                    <h4>${pkg.name}</h4>
                    <label style="font-size:0.8rem;display:flex;align-items:center;gap:4px;">
                        <input type="checkbox" class="pricing-featured-input" data-index="${index}" ${pkg.featured ? 'checked' : ''}>
                        แนะนำ
                    </label>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>ชื่อแพ็กเกจ</label>
                        <input type="text" class="form-control pricing-name-input" value="${pkg.name}" data-index="${index}">
                    </div>
                    <div class="form-group">
                        <label>คำอธิบาย</label>
                        <input type="text" class="form-control pricing-desc-input" value="${pkg.desc}" data-index="${index}">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>ราคา</label>
                        <input type="text" class="form-control pricing-price-input" value="${pkg.price}" data-index="${index}">
                    </div>
                    <div class="form-group">
                        <label>ต่อ</label>
                        <input type="text" class="form-control pricing-period-input" value="${pkg.period}" data-index="${index}">
                    </div>
                </div>
                <div class="form-group">
                    <label>รายการ (แต่ละบรรทัดคือ 1 รายการ)</label>
                    <textarea class="form-control pricing-features-input" rows="4" data-index="${index}">${pkg.features.join('\n')}</textarea>
                </div>
            </div>
        `;
    });
}

// ===== About =====
function loadAbout() {
    document.getElementById('aboutTitle').value = siteData.about.title;
    document.getElementById('aboutDesc').value = siteData.about.desc;

    const container = document.getElementById('aboutFeaturesList');
    container.innerHTML = '';
    siteData.about.features.forEach((feature, index) => {
        container.innerHTML += `
            <div class="feature-item">
                <div class="form-row">
                    <div class="form-group">
                        <label>หัวข้อ</label>
                        <input type="text" class="form-control about-feature-title" value="${feature.title}" data-index="${index}">
                    </div>
                    <div class="form-group">
                        <label>รายละเอียด</label>
                        <input type="text" class="form-control about-feature-desc" value="${feature.desc}" data-index="${index}">
                    </div>
                </div>
            </div>
        `;
    });
}

// ===== Contact =====
function loadContact() {
    document.getElementById('contactAddress').value = siteData.contact.address;
    document.getElementById('contactPhone1').value = siteData.contact.phone1;
    document.getElementById('contactPhone2').value = siteData.contact.phone2;
    document.getElementById('contactEmail').value = siteData.contact.email;
    document.getElementById('contactHours1').value = siteData.contact.hours1;
    document.getElementById('contactHours2').value = siteData.contact.hours2;
}

// ===== Logos =====
function loadLogos() {
    if (!siteData.logos) siteData.logos = [];
    const container = document.getElementById('logosList');
    container.innerHTML = '';
    siteData.logos.forEach((logo, index) => {
        container.innerHTML += `
            <div class="service-item">
                <div class="item-header">
                    <h4>โลโก้ที่ ${index + 1}</h4>
                    <button class="btn-remove" onclick="removeLogo(${index})">✕</button>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>ไอคอน (Emoji)</label>
                        <input type="text" class="form-control logo-icon-input" value="${logo.icon}" data-index="${index}">
                    </div>
                    <div class="form-group">
                        <label>ชื่อ</label>
                        <input type="text" class="form-control logo-name-input" value="${logo.name}" data-index="${index}">
                    </div>
                </div>
            </div>
        `;
    });
}

function addLogo() {
    if (!siteData.logos) siteData.logos = [];
    siteData.logos.push({ icon: '🏢', name: 'ธุรกิจใหม่' });
    loadLogos();
}

function removeLogo(index) {
    siteData.logos.splice(index, 1);
    loadLogos();
}

// ===== Messages =====
function loadMessages() {
    const container = document.getElementById('messagesList');
    const messages = siteData.messages || [];

    if (messages.length === 0) {
        container.innerHTML = '<p class="empty-state">ยังไม่มีข้อความ</p>';
        return;
    }

    container.innerHTML = '';
    messages.forEach((msg, index) => {
        container.innerHTML += `
            <div class="message-item">
                <div class="message-header">
                    <span class="message-name">${msg.name}</span>
                    <span class="message-date">${msg.date}</span>
                </div>
                <div class="message-contact">📞 ${msg.phone} ${msg.email ? '| ✉️ ' + msg.email : ''} ${msg.service ? '| 🏷️ ' + msg.service : ''}</div>
                <div class="message-body">${msg.message || '-'}</div>
            </div>
        `;
    });
}

function clearMessages() {
    if (confirm('ต้องการลบข้อความทั้งหมดหรือไม่?')) {
        siteData.messages = [];
        setData(siteData);
        loadMessages();
        showToast('ลบข้อความทั้งหมดแล้ว', 'success');
    }
}

// ===== Save Section =====
function saveSection(section) {
    switch (section) {
        case 'hero':
            siteData.hero.title = document.getElementById('heroTitle').value;
            siteData.hero.subtitle = document.getElementById('heroSubtitle').value;
            siteData.hero.stats[0].number = document.getElementById('stat1Number').value;
            siteData.hero.stats[0].label = document.getElementById('stat1Label').value;
            siteData.hero.stats[1].number = document.getElementById('stat2Number').value;
            siteData.hero.stats[1].label = document.getElementById('stat2Label').value;
            siteData.hero.stats[2].number = document.getElementById('stat3Number').value;
            siteData.hero.stats[2].label = document.getElementById('stat3Label').value;
            break;

        case 'services':
            const serviceIcons = document.querySelectorAll('.service-icon-input');
            const serviceTitles = document.querySelectorAll('.service-title-input');
            const serviceDescs = document.querySelectorAll('.service-desc-input');
            siteData.services = [];
            serviceIcons.forEach((el, i) => {
                siteData.services.push({
                    icon: el.value,
                    title: serviceTitles[i].value,
                    desc: serviceDescs[i].value
                });
            });
            break;

        case 'pricing':
            const pricingNames = document.querySelectorAll('.pricing-name-input');
            const pricingDescs = document.querySelectorAll('.pricing-desc-input');
            const pricingPrices = document.querySelectorAll('.pricing-price-input');
            const pricingPeriods = document.querySelectorAll('.pricing-period-input');
            const pricingFeatures = document.querySelectorAll('.pricing-features-input');
            const pricingFeatured = document.querySelectorAll('.pricing-featured-input');
            siteData.pricing = [];
            pricingNames.forEach((el, i) => {
                siteData.pricing.push({
                    name: el.value,
                    desc: pricingDescs[i].value,
                    price: pricingPrices[i].value,
                    period: pricingPeriods[i].value,
                    featured: pricingFeatured[i].checked,
                    features: pricingFeatures[i].value.split('\n').filter(f => f.trim())
                });
            });
            break;

        case 'about':
            siteData.about.title = document.getElementById('aboutTitle').value;
            siteData.about.desc = document.getElementById('aboutDesc').value;
            const aboutTitles = document.querySelectorAll('.about-feature-title');
            const aboutDescs = document.querySelectorAll('.about-feature-desc');
            siteData.about.features = [];
            aboutTitles.forEach((el, i) => {
                siteData.about.features.push({
                    title: el.value,
                    desc: aboutDescs[i].value
                });
            });
            break;

        case 'contact':
            siteData.contact.address = document.getElementById('contactAddress').value;
            siteData.contact.phone1 = document.getElementById('contactPhone1').value;
            siteData.contact.phone2 = document.getElementById('contactPhone2').value;
            siteData.contact.email = document.getElementById('contactEmail').value;
            siteData.contact.hours1 = document.getElementById('contactHours1').value;
            siteData.contact.hours2 = document.getElementById('contactHours2').value;
            break;

        case 'logos':
            const logoIcons = document.querySelectorAll('.logo-icon-input');
            const logoNames = document.querySelectorAll('.logo-name-input');
            siteData.logos = [];
            logoIcons.forEach((el, i) => {
                siteData.logos.push({
                    icon: el.value,
                    name: logoNames[i].value
                });
            });
            break;
    }

    setData(siteData);
    showToast('บันทึกเรียบร้อยแล้ว!', 'success');
}

// ===== Toast Notification =====
function showToast(message, type) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(20px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Initialize =====
loadAllSections();

// ===== Company Logo Upload =====
const logoUpload = document.getElementById('logoUpload');
const logoPreview = document.getElementById('logoPreview');
const logoPlaceholder = document.getElementById('logoPlaceholder');

// Load existing company name
function loadCompanyName() {
    const name = localStorage.getItem('accpro_company_name') || 'AccPro';
    document.getElementById('companyName').value = name;
}

function saveCompanyName() {
    const name = document.getElementById('companyName').value.trim();
    if (!name) {
        showToast('กรุณากรอกชื่อบริษัท', 'error');
        return;
    }
    localStorage.setItem('accpro_company_name', name);
    showToast('บันทึกชื่อบริษัทเรียบร้อย!', 'success');
}

loadCompanyName();

// Load existing logo
function loadCompanyLogo() {
    const logoData = localStorage.getItem('accpro_logo');
    if (logoData) {
        logoPreview.src = logoData;
        logoPreview.style.display = 'block';
        logoPlaceholder.style.display = 'none';
    } else {
        logoPreview.style.display = 'none';
        logoPlaceholder.style.display = 'block';
    }
}

logoUpload.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showToast('กรุณาเลือกไฟล์รูปภาพ', 'error');
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        showToast('ไฟล์ใหญ่เกินไป (สูงสุด 2MB)', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
        const dataUrl = event.target.result;
        localStorage.setItem('accpro_logo', dataUrl);
        logoPreview.src = dataUrl;
        logoPreview.style.display = 'block';
        logoPlaceholder.style.display = 'none';
        showToast('อัปโหลดโลโก้เรียบร้อย!', 'success');
    };
    reader.readAsDataURL(file);
});

function removeLogo2() {
    localStorage.removeItem('accpro_logo');
    logoPreview.src = '';
    logoPreview.style.display = 'none';
    logoPlaceholder.style.display = 'block';
    showToast('ลบโลโก้เรียบร้อย', 'success');
}

loadCompanyLogo();
