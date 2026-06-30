document.addEventListener('DOMContentLoaded', async () => {
    // 0. Supabase Initialization
    const SUPABASE_URL = 'https://cthekxujrmfbvwcxowga.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0aGVreHVqcm1mYnZ3Y3hvd2dhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEwNzk3NTIsImV4cCI6MjA4NjY1NTc1Mn0.lhXsd_EOUy5w5TsVKEyifzPuSXxpP3sT_GNdNCcEnx4';
    const supabase = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    function observeElements() {
        const revealElements = document.querySelectorAll('.reveal:not(.active)');
        revealElements.forEach(el => revealObserver.observe(el));
    }

    observeElements();


    // 2. Statistics Counter Animation
    const counters = document.querySelectorAll('.counter-value');
    const speed = 200; 

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                
                const updateCount = () => {
                    const count = parseInt(counter.innerText.replace(/,/g, ''));
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc).toLocaleString();
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target.toLocaleString();
                    }
                };
                updateCount();
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // 3. Countdown Timer (Target: May 1, 2026)
    const targetDate = new Date('May 1, 2026 09:00:00').getTime();
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl = document.getElementById('mins');
    const secsEl = document.getElementById('secs');

    const updateTimer = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            const timerContainer = document.getElementById('countdown-timer');
            if (timerContainer) timerContainer.innerHTML = "<h3 class='text-2xl font-bold text-white'>EXPO HAS STARTED!</h3>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (daysEl) daysEl.innerText = days < 10 ? '0' + days : days;
        if (hoursEl) hoursEl.innerText = hours < 10 ? '0' + hours : hours;
        if (minsEl) minsEl.innerText = minutes < 10 ? '0' + minutes : minutes;
        if (secsEl) secsEl.innerText = seconds < 10 ? '0' + seconds : seconds;
    };
    
    if (daysEl) {
        setInterval(updateTimer, 1000);
        updateTimer();
    }

    // 4. Tabs Logic functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabBtns.forEach(b => {
                b.classList.remove('bg-primary', 'text-white', 'shadow-lg');
                b.classList.add('bg-gray-100', 'text-gray-600', 'hover:bg-gray-200');
            });
            
            // Add active classes to clicked btn
            btn.classList.remove('bg-gray-100', 'text-gray-600', 'hover:bg-gray-200');
            btn.classList.add('bg-primary', 'text-white', 'shadow-lg');

            // Show target content
            const targetId = btn.getAttribute('data-target');
            tabContents.forEach(content => {
                content.classList.remove('active');
                if(content.id === targetId) {
                    content.classList.add('active');
                }
            });
        });
    });

    // 5. Gallery Tabs Logic
    const galleryTabBtns = document.querySelectorAll('.gallery-tab-btn');
    const galleryContents = document.querySelectorAll('.gallery-content');

    galleryTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            galleryTabBtns.forEach(b => {
                b.classList.remove('bg-primary', 'text-white', 'shadow-lg');
                b.classList.add('bg-gray-100', 'text-gray-600', 'hover:bg-gray-200');
            });
            
            // Add active classes to clicked btn
            btn.classList.remove('bg-gray-100', 'text-gray-600', 'hover:bg-gray-200');
            btn.classList.add('bg-primary', 'text-white', 'shadow-lg');

            // Show target content
            const targetId = btn.getAttribute('data-target');
            galleryContents.forEach(content => {
                content.classList.remove('block');
                content.classList.add('hidden');
                if(content.id === targetId) {
                    content.classList.remove('hidden');
                    content.classList.add('block');
                }
            });
        });
    });

    // 6. Mobile Menu Toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 7. Supabase: Fetch & Render Packages
    const fallbackPackages = [
        {
            id: 'fallback-bronze',
            name: 'Bronze',
            price: 4000,
            currency: 'LYD ',
            badge: null,
            package_features: [
                { feature_text: 'Shell Scheme Stand (9 sqm)' },
                { feature_text: 'Listing in Official Guide' },
                { feature_text: '2 Exhibitor Passes' },
                { feature_text: 'Standard Marketing Pack' }
            ]
        },
        {
            id: 'fallback-silver',
            name: 'Silver',
            price: 7500,
            currency: 'LYD ',
            badge: 'Standard',
            package_features: [
                { feature_text: 'Shell Scheme Stand (12 sqm)' },
                { feature_text: 'Logo on Event Signage' },
                { feature_text: '4 Exhibitor Passes' },
                { feature_text: 'Web & Guide Directory Listing' },
                { feature_text: '1 Conference Access Ticket' }
            ]
        },
        {
            id: 'fallback-gold',
            name: 'Gold',
            price: 12000,
            currency: 'LYD ',
            badge: 'Popular',
            package_features: [
                { feature_text: 'Prime Shell Stand (18 sqm)' },
                { feature_text: 'Logo in Main Media Campaign' },
                { feature_text: '6 Exhibitor Passes' },
                { feature_text: 'Half-Page Directory Profile' },
                { feature_text: '2 Conference Access Tickets' },
                { feature_text: '1 Dedicated Social Post' }
            ]
        },
        {
            id: 'fallback-diamond',
            name: 'Diamond',
            price: 20000,
            currency: 'LYD ',
            badge: 'Premium',
            package_features: [
                { feature_text: 'Custom Double Space (36 sqm)' },
                { feature_text: 'Full Branding on Main Stage' },
                { feature_text: '10 Exhibitor Passes' },
                { feature_text: 'VIP Gala Dinner (4 Guests)' },
                { feature_text: 'Full-Page Profile in Guide' },
                { feature_text: 'VIP Lounge Access for Clients' },
                { feature_text: 'Press Release Coverage' },
                { feature_text: '15-min Speaking Slot' }
            ]
        }
    ];

    function useFallbackPackages() {
        const container = document.getElementById('packages-container');
        if (!container) return;
        
        console.log('Rendering fallback packages...');
        packagesCount = fallbackPackages.length;
        container.innerHTML = ''; // Clear loader
        
        fallbackPackages.forEach((pkg, index) => {
            const pkgHtml = renderPackageCard(pkg, index);
            container.innerHTML += pkgHtml;
        });
        
        observeElements();
    }

    async function initPackages() {
        const container = document.getElementById('packages-container');
        if (!container) return;

        if (!supabase) {
            console.warn('Supabase client not initialized, using local fallback packages.');
            useFallbackPackages();
            return;
        }

        try {
            // Fetch packages ordered by sort_order
            const { data: packages, error: pkgError } = await supabase
                .from('packages')
                .select(`
                    *,
                    package_features (*)
                `)
                .order('sort_order', { ascending: true });

            if (pkgError) throw pkgError;

            if (packages && packages.length > 0) {
                packagesCount = packages.length; // Update count for delay calculation
                container.innerHTML = ''; // Clear loader
                packages.forEach((pkg, index) => {
                    const pkgHtml = renderPackageCard(pkg, index);
                    container.innerHTML += pkgHtml;
                });
                
                // Observe new elements for animations
                observeElements();
            } else {
                console.warn('No packages returned from Supabase, using local fallback.');
                useFallbackPackages();
            }
        } catch (error) {
            console.error('Error fetching packages from Supabase, using local fallback:', error);
            useFallbackPackages();
        }
    }

    function renderPackageCard(pkg, index) {
        const isDiamond = pkg.name.toLowerCase().includes('diamond');
        const delay = (packagesCount - 1 - index) * 0.1; // Reverse delay pattern from original
        
        // Base styles based on original design
        let cardClass = "reveal border border-gray-200 rounded-2xl bg-white p-8 relative hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full";
        let titleClass = "text-2xl font-bold text-dark mb-2";
        let priceClass = "text-3xl font-extrabold text-primary mb-6";
        let featureTextClass = "text-gray-600";
        let buttonClass = "w-full py-3 rounded-lg border-2 border-primary text-primary font-semibold group-hover:bg-primary group-hover:text-white transition mt-auto";
        let checkColor = "text-green-500";
        let badgeHtml = pkg.badge ? `<div class="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl uppercase shadow-sm">${pkg.badge}</div>` : "";
        let iconHtml = `<i class="fa-solid fa-medal text-xl"></i>`;
        let iconBg = "bg-amber-700/10";
        let iconColor = "text-amber-700";

        if (isDiamond) {
            cardClass = "reveal border-2 border-primary rounded-2xl bg-gradient-to-b from-primary to-blue-900 p-8 relative hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 md:-mt-4 md:mb-4 group flex flex-col shadow-xl z-10 h-[110%]";
            titleClass = "text-2xl font-bold text-white mb-2 text-center";
            priceClass = "text-4xl font-extrabold text-white mb-8 text-center drop-shadow-sm";
            featureTextClass = "text-blue-50";
            buttonClass = "w-full py-4 rounded-lg flex items-center justify-center gap-2 bg-white text-primary font-bold hover:bg-gray-100 transition shadow-lg mt-auto text-lg group-hover:shadow-white/20";
            checkColor = "text-accent";
            badgeHtml = `<div class="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent text-white text-xs font-bold px-4 py-1 rounded-full uppercase shadow-md flex items-center gap-2"><i class="fa-solid fa-gem"></i> ${pkg.badge || 'Premium'}</div>`;
            iconHtml = `<i class="fa-solid fa-gem text-3xl text-accent/80 mb-2"></i>`;
            iconBg = "text-center mt-2 group-hover:scale-110 transition-transform"; // Reuse for diamond layout
        } else if (pkg.name.toLowerCase().includes('gold')) {
            cardClass = "reveal border-2 border-accent rounded-2xl bg-white p-8 relative hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-[105%]";
            iconHtml = `<i class="fa-solid fa-crown text-xl"></i>`;
            iconBg = "bg-accent/10";
            iconColor = "text-accent";
            buttonClass = "w-full py-3 rounded-lg bg-accent text-white font-semibold hover:bg-yellow-500 transition shadow-md mt-auto";
        } else if (pkg.name.toLowerCase().includes('silver')) {
            iconHtml = `<i class="fa-solid fa-award text-xl"></i>`;
            iconBg = "bg-gray-400/10";
            iconColor = "text-gray-500";
        }

        const featuresHtml = pkg.package_features.map(f => `
            <li class="flex items-start">
                <i class="fa-solid fa-check ${checkColor} mt-1 mr-3"></i>
                <span class="${featureTextClass}">${f.feature_text}</span>
            </li>
        `).join('');

        const buttonText = isDiamond ? `Claim ${pkg.name} <i class="fa-solid fa-arrow-right ml-2"></i>` : 'Select Package';

        return `
            <div class="${cardClass}" style="transition-delay: ${delay}s;">
                ${badgeHtml}
                ${isDiamond ? 
                    `<div class="${iconBg}">${iconHtml}</div>` : 
                    `<div class="w-12 h-12 ${iconBg} rounded-full flex items-center justify-center ${iconColor} mb-6 group-hover:scale-110 transition-transform">${iconHtml}</div>`
                }
                <h3 class="${titleClass}">${pkg.name}</h3>
                <div class="${priceClass}">${pkg.currency}${pkg.price.toLocaleString()}</div>
                
                <ul class="space-y-4 mb-8 flex-grow">
                    ${featuresHtml}
                </ul>
                <button class="${buttonClass} select-pkg-btn" data-package="${pkg.name}">${buttonText}</button>
            </div>
        `;
    }

    let packagesCount = 0; // Global for delay calculation
    initPackages();

    // 8. Registration Modal Logic
    const modal = document.getElementById('registration-modal');
    const registrationForm = document.getElementById('registration-form');
    const successMessage = document.getElementById('success-message');
    const packageInput = document.getElementById('package_name_input');
    const packageDisplay = document.getElementById('selected-package-display');

    // Handle clicks on dynamic buttons using event delegation
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('select-pkg-btn') || e.target.closest('.select-pkg-btn')) {
            const btn = e.target.classList.contains('select-pkg-btn') ? e.target : e.target.closest('.select-pkg-btn');
            const packageName = btn.getAttribute('data-package');
            openModal(packageName);
        }
    });

    function openModal(packageName) {
        if (!modal) return;
        packageInput.value = packageName;
        packageDisplay.innerText = `Registering for ${packageName} Package`;
        
        modal.classList.remove('hidden');
        modal.classList.add('flex', 'active');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
            // Reset form
            registrationForm.classList.remove('hidden');
            successMessage.classList.add('hidden');
            registrationForm.reset();
        }, 300);
    }

    document.getElementById('close-modal')?.addEventListener('click', closeModal);
    document.getElementById('modal-overlay')?.addEventListener('click', closeModal);
    document.getElementById('finish-btn')?.addEventListener('click', closeModal);

    // Form Submission
    registrationForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = document.getElementById('submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Disable button and show loading
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch animate-spin"></i> Processing...';

        const formData = {
            full_name: document.getElementById('full_name').value,
            company_name: document.getElementById('company_name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            package_name: packageInput.value
        };

        try {
            if (!supabase) throw new Error('Supabase not initialized');

            const { error } = await supabase
                .from('sponsorship_requests')
                .insert([formData]);

            if (error) throw error;

            // Show success
            registrationForm.classList.add('hidden');
            successMessage.classList.remove('hidden');
        } catch (error) {
            console.error('Registration error:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
});


