const CONFIG = {
    business: {
        name: "Momentum Law",
        legalName: "Momentum Lex",
        tollFree: "1 (888) 539-0474",
        email: "info@momentumlex.ca",
        address: "200 rue Champlain Street, Dieppe, NB E1A 1P1",
        url: "https://momentumlex.ca",
        socials: {
            facebook: "#",
            google: "#"
        },
        reviewsLink: "#"
    },
    theme: {
        accentColor: "#d4af37",
        radius: "16px",
        shadow: "0 10px 30px rgba(0,0,0,0.08)"
    },
    hero: {
        headline: "Legal services in Dieppe, New Brunswick.",
        subhead: "Clear guidance and a straightforward process—so you know what happens next.",
        primaryCTA: {
            label: "Request a Consultation",
            target: "#contact"
        },
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200" // Placeholder until nb00040 check
    },
    reviews: [
        {
            quote: "Professional and attentive service. They guided us through a complex situation with clarity.",
            attribution: "REPLACE WITH REAL REVIEW",
            source: "Google"
        },
        {
            quote: "Highly recommend for family law matters in Dieppe. Straightforward and reliable.",
            attribution: "REPLACE WITH REAL REVIEW",
            source: "Facebook"
        },
        {
            quote: "Their communication was excellent from start to finish. Very practical guidance.",
            attribution: "REPLACE WITH REAL REVIEW",
            source: "Google"
        }
    ],
    whyChooseUs: [
        "Clear next steps",
        "Responsive communication",
        "Straightforward process",
        "Local understanding",
        "Professional, practical guidance"
    ],
    practiceAreas: [
        {
            title: "Family Law",
            shortDesc: "Comprehensive guidance for family matters, focusing on settlement and practical solutions.",
            url: "practice-areas.html#family-law"
        },
        {
            title: "Civil Litigation",
            shortDesc: "Skilled representation in civil disputes, striving for results that protect your interests.",
            url: "practice-areas.html#civil-litigation"
        },
        {
            title: "Equine Law",
            shortDesc: "Specialized legal services for the equine industry, from contracts to liability issues.",
            url: "practice-areas.html#equine-law"
        }
    ],
    howItWorks: [
        {
            title: "Initial Consultation",
            desc: "We discuss your situation and identify the clear legal path forward."
        },
        {
            title: "Defined Strategy",
            desc: "You receive a straightforward breakdown of steps and timelines."
        },
        {
            title: "Active Representation",
            desc: "Responsive communication while we work toward your resolution."
        }
    ],
    faq: [
        {
            q: "How do I start a consultation?",
            a: "Simply click the 'Request a Consultation' button and fill out our form. We will reach out to schedule a time."
        },
        {
            q: "What should I bring to my first meeting?",
            a: "Any relevant documents, identification, and a summary of your situation will help us provide better guidance."
        },
        {
            q: "How are legal fees calculated?",
            a: "We provide clear transparency on fee structures during our initial consultation based on your specific case needs."
        },
        {
            q: "Do you offer remote consultations?",
            a: "Yes, we can accommodate phone or video meetings for clients across New Brunswick."
        },
        {
            q: "How long does a typical process take?",
            a: "Timelines vary by practice area; however, we prioritize responsive action to keep your matter moving forward."
        },
        {
            q: "Where is your office located?",
            a: "We are located at 200 rue Champlain Street in Dieppe, New Brunswick."
        }
    ],
    disclaimers: {
        form: "Information only. Contacting us does not create a solicitor-client relationship. Do not send confidential information until we confirm representation.",
        footer: "© 2023 Momentum Law. All rights reserved. Legal services in Dieppe, NB."
    }
};

// --- Initialization & UI Logic ---

document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    renderContent();
    injectSchema();
});

function initMenu() {
    const overlay = document.getElementById('menuOverlay');
    const openBtns = document.querySelectorAll('.open-menu');
    const closeBtn = document.getElementById('closeMenu');

    openBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close on nav click
    overlay.querySelectorAll('.menu-nav a').forEach(link => {
        link.addEventListener('click', () => {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

function renderContent() {
    // Business Name
    document.querySelectorAll('.business-name').forEach(el => el.textContent = CONFIG.business.name);

    // Header Contacts
    const headEmail = document.getElementById('headEmail');
    if (headEmail) headEmail.href = `mailto:${CONFIG.business.email}`;

    const headPhone = document.getElementById('headPhone');
    if (headPhone) {
        headPhone.href = `tel:${CONFIG.business.tollFree.replace(/\D/g, '')}`;
        headPhone.querySelector('span') ? headPhone.querySelector('span').textContent = CONFIG.business.tollFree : headPhone.textContent = CONFIG.business.tollFree;
    }

    // Hero
    const heroSection = document.getElementById('hero');
    const heroImageSide = document.getElementById('heroImageSide');
    if (heroSection && heroImageSide) {
        heroImageSide.style.backgroundImage = `url('${CONFIG.hero.image}')`;
        const heroTitle = heroSection.querySelector('h1');
        const heroSub = heroSection.querySelector('p');
        const heroBtn = heroSection.querySelector('.btn-primary');
        if (heroTitle) heroTitle.textContent = CONFIG.hero.headline;
        if (heroSub) heroSub.textContent = CONFIG.hero.subhead;
        if (heroBtn) {
            heroBtn.textContent = CONFIG.hero.primaryCTA.label;
            heroBtn.href = CONFIG.hero.primaryCTA.target;
        }
    }

    // Practice Areas Snapshot
    const practiceGrid = document.getElementById('practiceGrid');
    if (practiceGrid) {
        practiceGrid.innerHTML = CONFIG.practiceAreas.map(area => `
            <a href="${area.url}" class="card">
                <h3>${area.title}</h3>
                <p>${area.shortDesc}</p>
                <span style="color: var(--accent); font-weight: 600;">Learn More →</span>
            </a>
        `).join('');
    }

    // Reviews
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (reviewsGrid) {
        reviewsGrid.innerHTML = CONFIG.reviews.map(rev => `
            <div class="card">
                <p style="font-style: italic;">"${rev.quote}"</p>
                <div style="margin-top: 15px; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 700; font-size: 0.9rem;">${rev.attribution}</span>
                    <span style="font-size: 0.8rem; color: var(--neutral-600);">${rev.source}</span>
                </div>
            </div>
        `).join('');
    }

    // Why Choose Us
    const bulletsGrid = document.getElementById('bulletsGrid');
    if (bulletsGrid) {
        bulletsGrid.innerHTML = CONFIG.whyChooseUs.map(bullet => `
            <div class="bullet-item">
                <svg class="bullet-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 11"></polyline></svg>
                <p style="margin: 0; font-weight: 500;">${bullet}</p>
            </div>
        `).join('');
    }

    // How It Works
    const stepsGrid = document.getElementById('stepsGrid');
    if (stepsGrid) {
        stepsGrid.innerHTML = CONFIG.howItWorks.map((step, idx) => `
            <div class="card" style="text-align: center;">
                <div style="width: 40px; height: 40px; background: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; color: var(--base-dark); font-weight: 800;">${idx + 1}</div>
                <h3>${step.title}</h3>
                <p>${step.desc}</p>
            </div>
        `).join('');
    }

    // FAQ
    const faqGrid = document.getElementById('faqGrid');
    if (faqGrid) {
        faqGrid.innerHTML = CONFIG.faq.map(item => `
            <div style="margin-bottom: 25px;">
                <h3 style="font-size: 1.1rem; margin-bottom: 10px;">${item.q}</h3>
                <p>${item.a}</p>
            </div>
        `).join('');
    }

    // Form Disclaimer
    const formDisclaimer = document.getElementById('formDisclaimer');
    if (formDisclaimer) formDisclaimer.textContent = CONFIG.disclaimers.form;
}

function injectSchema() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "LegalService",
        "name": CONFIG.business.name,
        "alternateName": CONFIG.business.legalName,
        "url": CONFIG.business.url,
        "telephone": CONFIG.business.tollFree,
        "email": CONFIG.business.email,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "200 rue Champlain Street",
            "addressLocality": "Dieppe",
            "addressRegion": "NB",
            "postalCode": "E1A 1P1",
            "addressCountry": "CA"
        },
        "areaServed": "New Brunswick",
        "image": CONFIG.hero.image
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
}
