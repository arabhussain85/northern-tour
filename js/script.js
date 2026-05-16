document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Sticky Navbar & Active Links ---
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        reveal();
    });

    // --- 2. Mobile Navigation Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // --- 3. Scroll Reveal Animation ---
    const reveals = document.querySelectorAll('.reveal');

    function reveal() {
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }
    // Trigger once on load
    reveal();

    // --- 4. Destination Modal Logic ---
    const modalOverlay = document.getElementById('destination-modal');
    const exploreButtons = document.querySelectorAll('.btn-explore');
    const closeBtn = document.querySelector('.modal-close');
    
    // Sample modal data
    const destinationData = {
        hunza: {
            title: "Hunza Valley",
            image: "images/hunza.jpg",
            description: "Often referred to as heaven on earth, Hunza is a mountainous valley in the Gilgit-Baltistan region. Known for its stunning scenery, rich culture, and the longevity of its people.",
            places: ["Karimabad", "Attabad Lake", "Passu Cones", "Baltit Fort"],
            bestTime: "April to October"
        },
        skardu: {
            title: "Skardu",
            image: "images/skardu.jpg",
            description: "Skardu is the gateway to the world's highest peaks, including K2. It's famous for its crystal clear lakes, cold deserts, and historical forts.",
            places: ["Shangrila Resort", "Deosai Plains", "Shigar Fort", "Satpara Lake"],
            bestTime: "May to September"
        },
        swat: {
            title: "Swat Valley",
            image: "images/swat.jpg",
            description: "Known as the Switzerland of the East, Swat features lush green forests, snow-capped mountains, and beautiful meadows.",
            places: ["Malam Jabba", "Kalam", "Mahodand Lake", "Fizagat"],
            bestTime: "March to October"
        },
        fairy: {
            title: "Fairy Meadows",
            image: "images/fairy-meadows.jpg",
            description: "A lush green plateau offering a breathtaking view of Nanga Parbat, the ninth highest mountain in the world. A dream destination for trekkers.",
            places: ["Nanga Parbat Base Camp", "Beyal Camp"],
            bestTime: "June to August"
        }
    };

    if (exploreButtons.length > 0 && modalOverlay) {
        exploreButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const destKey = btn.getAttribute('data-dest');
                const data = destinationData[destKey];
                
                if (data) {
                    document.getElementById('modal-img').src = data.image;
                    document.getElementById('modal-title').textContent = data.title;
                    document.getElementById('modal-desc').textContent = data.description;
                    
                    const placesList = document.getElementById('modal-places');
                    placesList.innerHTML = '';
                    data.places.forEach(place => {
                        const li = document.createElement('li');
                        li.textContent = place;
                        placesList.appendChild(li);
                    });
                    
                    document.getElementById('modal-time').textContent = data.bestTime;
                    
                    modalOverlay.classList.add('active');
                    document.body.style.overflow = 'hidden'; // Prevent background scrolling
                }
            });
        });

        closeBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // --- 5. Gallery Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add to clicked
                btn.classList.add('active');
                
                const filterValue = btn.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // --- 6. Lightbox for Gallery ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img').src;
                lightboxImg.src = img;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // --- 7. Trip Planner Logic ---
    const plannerForm = document.getElementById('planner-form');
    const planResult = document.getElementById('plan-result');

    if (plannerForm) {
        // Update budget display
        const budgetInput = document.getElementById('budget');
        const budgetValue = document.getElementById('budget-value');
        
        budgetInput.addEventListener('input', () => {
            budgetValue.textContent = `$${budgetInput.value}`;
        });

        plannerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const destination = document.getElementById('destination').value;
            const travelers = parseInt(document.getElementById('travelers').value);
            const budget = parseInt(budgetInput.value);
            const month = document.getElementById('month').value;
            
            if(!destination || !travelers || !month) {
                alert("Please fill all required fields.");
                return;
            }

            // Simple logic to generate plan
            let destName = destination.charAt(0).toUpperCase() + destination.slice(1);
            let totalCost = (budget / 2) + (travelers * 100); // Dummy calc
            
            let recommendations = "";
            if (destination === "hunza") recommendations = "Visit Altit Fort, boat at Attabad Lake, and hike to Passu Glacier.";
            if (destination === "skardu") recommendations = "Camp at Deosai, boat at Shangrila, and visit Shigar Fort.";
            if (destination === "swat") recommendations = "Ski at Malam Jabba, trout fishing in Kalam, and explore Mahodand Lake.";
            
            document.getElementById('res-dest').textContent = `Destination: ${destName}`;
            document.getElementById('res-cost').textContent = `Estimated Cost: $${totalCost} - $${totalCost + 300}`;
            document.getElementById('res-activities').textContent = `Recommendations: ${recommendations}`;
            
            planResult.classList.add('active');
            
            // Scroll to result
            setTimeout(() => {
                planResult.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        });
    }

    // --- 8. Contact Form Validation ---
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (name === "" || email === "" || message === "") {
                alert("Please fill in all fields.");
                return;
            }
            
            // Simple email regex
            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!email.match(emailPattern)) {
                alert("Please enter a valid email address.");
                return;
            }
            
            // Simulate success
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            
            btn.textContent = "Sending...";
            btn.disabled = true;
            
            setTimeout(() => {
                contactForm.innerHTML = `
                    <div class="glass-panel" style="padding: 3rem; text-align: center;">
                        <div class="contact-icon" style="margin: 0 auto 1rem; width: 60px; height: 60px; font-size: 2rem;">✓</div>
                        <h3 style="margin-bottom: 1rem;">Message Sent Successfully!</h3>
                        <p>Thank you for reaching out, ${name}. Our team will get back to you shortly.</p>
                    </div>
                `;
            }, 1500);
        });
    }

    // --- 9. Add Photo Logic ---
    const addPhotoForm = document.getElementById('add-photo-form');
    const galleryGrid = document.querySelector('.gallery-grid');
    
    if (addPhotoForm && galleryGrid) {
        addPhotoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const url = document.getElementById('new-photo-url').value.trim();
            const category = document.getElementById('new-photo-category').value;
            
            if (url && category) {
                // Create new gallery item
                const newItem = document.createElement('div');
                newItem.className = 'gallery-item';
                newItem.setAttribute('data-category', category);
                
                const img = document.createElement('img');
                img.src = url;
                img.alt = "User Added Photo";
                
                newItem.appendChild(img);
                
                // Add click listener for lightbox
                newItem.addEventListener('click', () => {
                    const lightbox = document.getElementById('lightbox');
                    const lightboxImg = document.getElementById('lightbox-img');
                    if (lightbox && lightboxImg) {
                        lightboxImg.src = img.src;
                        lightbox.classList.add('active');
                        document.body.style.overflow = 'hidden';
                    }
                });
                
                // Prepend to gallery
                galleryGrid.prepend(newItem);
                
                // Reset form
                addPhotoForm.reset();
                
                // Show success feedback
                const btn = addPhotoForm.querySelector('button');
                const origText = btn.textContent;
                btn.textContent = "Added!";
                btn.style.backgroundColor = "#28a745";
                
                setTimeout(() => {
                    btn.textContent = origText;
                    btn.style.backgroundColor = "";
                }, 2000);
                
                // Trigger filter check if a filter is currently active
                const activeFilter = document.querySelector('.filter-btn.active');
                if (activeFilter) {
                    activeFilter.click();
                }
            }
        });
    }

});
