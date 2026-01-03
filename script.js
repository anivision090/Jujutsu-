// Anime Video Website - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // ==============================
    // 1. VARIABLES & STATE MANAGEMENT
    // ==============================
    
    // DOM Elements
    const elements = {
        menuToggle: document.getElementById('menuToggle'),
        menuClose: document.getElementById('menuClose'),
        sideMenu: document.getElementById('sideMenu'),
        menuItems: document.querySelectorAll('.menu-item'),
        sections: document.querySelectorAll('.section'),
        getVideoBtn: document.getElementById('getVideoBtn'),
        videoContainer: document.getElementById('videoContainer'),
        videoControls: document.getElementById('videoControls'),
        prevBtn: document.getElementById('prevBtn'),
        downloadBtn: document.getElementById('downloadBtn'),
        nextBtn: document.getElementById('nextBtn'),
        categoryBtns: document.querySelectorAll('.category-btn'),
        popupOverlay: document.getElementById('popupOverlay'),
        popupClose: document.getElementById('popupClose'),
        popupContent: document.getElementById('popupContent'),
        historyList: document.getElementById('historyList'),
        emptyHistory: document.getElementById('emptyHistory'),
        watchVideosBtn: document.getElementById('watchVideosBtn'),
        footerLinks: document.querySelectorAll('.footer-link'),
        legalPages: document.querySelector('.legal-pages'),
        legalBackBtns: document.querySelectorAll('.legal-back')
    };

    // App State
    const state = {
        currentSection: 'home',
        currentCategory: 'all',
        currentVideoIndex: 0,
        currentVideoList: [],
        categories: {
            all: [],
            basic: [],
            standard: [],
            high: [],
            best: []
        },
        history: JSON.parse(localStorage.getItem('aniVisionHistory')) || []
    };

    // ==============================
    // 2. VIDEO DATA MANAGEMENT
    // ==============================

    // Complete video list (after removing duplicates)
    const allVideoLinks = [
        // Standard Edits (5 videos)
        'https://drive.google.com/file/d/1-NqVX5qVomEpWILFBDNBR2cq2sjliy1C/view',
        'https://drive.google.com/file/d/1SuQCl9TAbo12Aq0yZoZHfC1gVzA-R5u6/view',
        'https://drive.google.com/file/d/1c-S84k8naqecRhl25T5WJzk30VN2bk_3/view',
        'https://drive.google.com/file/d/1jIeVoua8fCRehmDWSteWlvkbwHl5rZQT/view',
        'https://drive.google.com/file/d/1yfQn5VQBTtbrDqcS0QtmsQsJuR8qabOa/view',
        
        // High Quality Edits (2 videos)
        'https://drive.google.com/file/d/1r4vOuy23_xg5Uxa5rubGt1aA0B8c6USg/view',
        'https://drive.google.com/file/d/1wI2bU9o1x3RJh2CprMrm_MNW3IBjviuh/view',
        
        // Basic Edits (remaining videos)
        'https://drive.google.com/file/d/12AZCkUhNcgYNRwtId75MRKkiFtchfwsw/view',
        'https://drive.google.com/file/d/15vQxUtZykNRaCSN7R2OYMqS6kPP-Fg6y/view',
        'https://drive.google.com/file/d/16QNB2RScSbPShXikA7VUKfiovDcR85_u/view',
        'https://drive.google.com/file/d/17L8KgBgCTKf_GG2VyLh7yo-lKMJYW0jY/view',
        'https://drive.google.com/file/d/17wVuylTnIdLsYLe1w7cL6hWzNpFrdYkj/view',
        'https://drive.google.com/file/d/184_EG90XqgRzm9rTZnoRl6afDzWuR8aU/view',
        'https://drive.google.com/file/d/18F1AIrxb1wVX2SLNP5kZx-9DfU5iU9Px/view',
        'https://drive.google.com/file/d/19oeRaJcGQtu3o6SouDyvJefd9zKHwPTH/view',
        'https://drive.google.com/file/d/1Bgo6Och-fpM28pAuNssG8CmKTc6EowLx/view',
        'https://drive.google.com/file/d/1Cn_fozUPz_HVmFHgmoHH8_kQuNURSHVI/view',
        'https://drive.google.com/file/d/1Ec4K-wBzoAy5VbhfbrI2CKyJtmjcnpGP/view',
        'https://drive.google.com/file/d/1F3fVmMaQd_OwHRKyhPVQeWgFo6L9vTon/view',
        'https://drive.google.com/file/d/1G3HW4DO1BR8b-Md6pTSGo1VczHlpkggE/view',
        'https://drive.google.com/file/d/1HLwDILy12YmU3VvC1f7XIkQTVeR_aodn/view',
        'https://drive.google.com/file/d/1HUQciHH3geeuoVKnMhG85jwkKBY4qpJa/view',
        'https://drive.google.com/file/d/1HomYt0iUV0EA_LQKavwz96QKP2uc8Iec/view',
        'https://drive.google.com/file/d/1MVCuw6jVmUvn0SLNW01ciOLU6HNS5ZSD/view',
        'https://drive.google.com/file/d/1Orlh23S643G0VSY0XFSpCjw_JPxJi_F4/view',
        'https://drive.google.com/file/d/1Q9Vzp5Sh5DrkXldRyPB25xGL7lRD3elD/view',
        'https://drive.google.com/file/d/1Qs7TxKlDpdf702T8if3ad_jcoLmgRnoi/view',
        'https://drive.google.com/file/d/1RysiEDW71B10RzSkbwzahYfXDAItY_Zx/view',
        'https://drive.google.com/file/d/1TI2wS_fPmZ9cvxle4sEnVFxGwRdpYpEv/view',
        'https://drive.google.com/file/d/1U8dmF4NpYCJ_RZMiERbaAVJ3zGjQrI0i/view',
        'https://drive.google.com/file/d/1W5G5LHkVHyfziPx0AsXjofXsHsaKwNHM/view',
        'https://drive.google.com/file/d/1Y7q3_GqHhjT_lCMqGB_LAqHNDTBobqOe/view',
        'https://drive.google.com/file/d/1Z3-yST6FovSlU6GYR4J0-cWBfHq0oNCZ/view',
        'https://drive.google.com/file/d/1bC8qY2SDkEEoescgyRW6SPdWwBPjBaQj/view',
        'https://drive.google.com/file/d/1cOV2o4mE1_Tl24sTetotyGF9g6zy2ZQp/view',
        'https://drive.google.com/file/d/1hogxCFFgOM77Z-5p2ZoaVo_5NN69me9Y/view',
        'https://drive.google.com/file/d/1i4NYuv0khHlOAIHnuxWNic3WNf6vXkBR/view',
        'https://drive.google.com/file/d/1k9mwzbOIrJIdzVrxGdsJ-Bx36Df1kFhA/view',
        'https://drive.google.com/file/d/1kj7FRgu_d1ly492lDr34gu892LhqVKoa/view',
        'https://drive.google.com/file/d/1oDxPBLa1lUKGz5ElUdlxdQbGOJKg39dY/view',
        'https://drive.google.com/file/d/1rIh91a5nIfYMGRXCS98pr6Axas4gj9d9/view',
        'https://drive.google.com/file/d/1sBFsNHsm_WCvMFOxlZ1H88Z7p6tGRvVI/view',
        'https://drive.google.com/file/d/1z8FCBqQLuYvJg9xBbEFUNbD13eFBKdgJ/view',
        'https://drive.google.com/file/d/1xWAfPA-BhhrNislE2mM1fNuHlK6_q1gd/view'
    ];

    // Function to get direct video link from Google Drive view link
    function getDirectVideoLink(viewLink) {
        // Extract file ID from Google Drive link
        const match = viewLink.match(/\/d\/([^\/]+)/);
        if (match && match[1]) {
            return `https://drive.google.com/uc?export=download&id=${match[1]}`;
        }
        return viewLink; // Return original if pattern doesn't match
    }

    // Initialize video categories
    function initializeVideoCategories() {
        // Remove duplicates
        const uniqueLinks = [...new Set(allVideoLinks)];
        
        // Standard Edits
        const standardLinks = [
            'https://drive.google.com/file/d/1-NqVX5qVomEpWILFBDNBR2cq2sjliy1C/view',
            'https://drive.google.com/file/d/1SuQCl9TAbo12Aq0yZoZHfC1gVzA-R5u6/view',
            'https://drive.google.com/file/d/1c-S84k8naqecRhl25T5WJzk30VN2bk_3/view',
            'https://drive.google.com/file/d/1jIeVoua8fCRehmDWSteWlvkbwHl5rZQT/view',
            'https://drive.google.com/file/d/1yfQn5VQBTtbrDqcS0QtmsQsJuR8qabOa/view'
        ];

        // High Quality Edits
        const highQualityLinks = [
            'https://drive.google.com/file/d/1r4vOuy23_xg5Uxa5rubGt1aA0B8c6USg/view',
            'https://drive.google.com/file/d/1wI2bU9o1x3RJh2CprMrm_MNW3IBjviuh/view'
        ];

        // Filter basic edits (all except standard and high quality)
        const basicLinks = uniqueLinks.filter(link => 
            !standardLinks.includes(link) && !highQualityLinks.includes(link)
        );

        // Convert links to video objects
        function createVideoObjects(links, category) {
            return links.map((link, index) => ({
                id: `${category}_${index}`,
                title: 'Ani Vision',
                link: getDirectVideoLink(link),
                viewLink: link,
                category: category,
                thumbnail: `https://drive.google.com/thumbnail?id=${link.match(/\/d\/([^\/]+)/)[1]}&sz=w1000`
            }));
        }

        // Assign videos to categories
        state.categories.standard = createVideoObjects(standardLinks, 'standard');
        state.categories.high = createVideoObjects(highQualityLinks, 'high');
        state.categories.basic = createVideoObjects(basicLinks, 'basic');
        state.categories.all = [...state.categories.basic, ...state.categories.standard, ...state.categories.high];
        state.categories.best = []; // Empty initially

        // Set initial video list
        state.currentVideoList = state.categories.all;
    }

    // ==============================
    // 3. UI FUNCTIONS
    // ==============================

    // Switch section
    function switchSection(sectionId) {
        // Update menu items
        elements.menuItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.section === sectionId) {
                item.classList.add('active');
            }
        });

        // Update sections
        elements.sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === `${sectionId}Section`) {
                section.classList.add('active');
            }
        });

        // Update state
        state.currentSection = sectionId;

        // Show/hide video controls
        if (sectionId === 'category') {
            elements.videoControls.style.display = 'flex';
            if (state.currentVideoList.length === 0) {
                loadCategoryVideos();
            }
        } else {
            elements.videoControls.style.display = 'none';
        }

        // Load history if needed
        if (sectionId === 'history') {
            loadHistory();
        }

        // Close side menu on mobile
        if (window.innerWidth <= 768) {
            elements.sideMenu.classList.remove('active');
        }
    }

    // Load category videos
    function loadCategoryVideos() {
        state.currentVideoList = state.categories[state.currentCategory];
        state.currentVideoIndex = 0;
        
        if (state.currentVideoList.length > 0) {
            displayCurrentVideo();
            updateControlButtons();
        } else {
            displayEmptyCategory();
        }
    }

    // Display current video
    function displayCurrentVideo() {
        if (state.currentVideoList.length === 0) return;

        const video = state.currentVideoList[state.currentVideoIndex];
        
        elements.videoContainer.innerHTML = `
            <div class="video-wrapper">
                <video class="video-player" controls autoplay>
                    <source src="${video.link}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
            <div class="video-info">
                <h3>${video.title}</h3>
                <p>Category: ${getCategoryDisplayName(video.category)}</p>
            </div>
        `;

        // Add to history
        addToHistory(video);
    }

    // Display empty category message
    function displayEmptyCategory() {
        elements.videoContainer.innerHTML = `
            <div class="empty-history">
                <i class="fas fa-video-slash empty-icon"></i>
                <h3>No videos available</h3>
                <p>This category is currently empty</p>
            </div>
        `;
    }

    // Get category display name
    function getCategoryDisplayName(category) {
        const names = {
            all: 'All Edits',
            basic: 'Basic Edits',
            standard: 'Standard Edits',
            high: 'High Quality Edits',
            best: 'Best of Ani Vision'
        };
        return names[category] || category;
    }

    // Update control buttons state
    function updateControlButtons() {
        elements.prevBtn.disabled = state.currentVideoIndex === 0;
        elements.nextBtn.disabled = state.currentVideoIndex === state.currentVideoList.length - 1;
    }

    // ==============================
    // 4. HISTORY MANAGEMENT
    // ==============================

    // Add video to history
    function addToHistory(video) {
        const historyItem = {
            id: video.id,
            title: video.title,
            link: video.link,
            category: video.category,
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleDateString()
        };

        // Remove if already exists (avoid duplicates)
        state.history = state.history.filter(item => item.id !== video.id);
        
        // Add to beginning
        state.history.unshift(historyItem);
        
        // Keep only last 50 items
        state.history = state.history.slice(0, 50);
        
        // Save to localStorage
        localStorage.setItem('aniVisionHistory', JSON.stringify(state.history));
    }

    // Load and display history
    function loadHistory() {
        if (state.history.length === 0) {
            elements.emptyHistory.style.display = 'block';
            elements.historyList.style.display = 'none';
            return;
        }

        elements.emptyHistory.style.display = 'none';
        elements.historyList.style.display = 'grid';
        
        elements.historyList.innerHTML = state.history.map(item => `
            <div class="history-item" data-video-id="${item.id}">
                <div class="history-thumbnail">
                    <i class="fas fa-play-circle"></i>
                </div>
                <div class="history-info">
                    <h4>${item.title}</h4>
                    <p><i class="far fa-calendar"></i> ${item.date}</p>
                    <p><i class="fas fa-tag"></i> ${getCategoryDisplayName(item.category)}</p>
                </div>
            </div>
        `).join('');

        // Add click events to history items
        document.querySelectorAll('.history-item').forEach(item => {
            item.addEventListener('click', function() {
                const videoId = this.dataset.videoId;
                const historyVideo = state.history.find(v => v.id === videoId);
                
                if (historyVideo) {
                    // Switch to category section
                    switchSection('category');
                    
                    // Find and play the video
                    const categoryVideos = state.categories[historyVideo.category];
                    const videoIndex = categoryVideos.findIndex(v => v.id === videoId);
                    
                    if (videoIndex !== -1) {
                        state.currentCategory = historyVideo.category;
                        state.currentVideoIndex = videoIndex;
                        state.currentVideoList = categoryVideos;
                        
                        // Update category button
                        updateCategoryButtons();
                        
                        // Display video
                        displayCurrentVideo();
                        updateControlButtons();
                    }
                }
            });
        });
    }

    // ==============================
    // 5. POPUP SYSTEM
    // ==============================

    // Show popup
    function showPopup(content) {
        elements.popupContent.innerHTML = content;
        elements.popupOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Hide popup
    function hidePopup() {
        elements.popupOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Show download quality selection
    function showDownloadQuality() {
        const content = `
            <h3>Select Video Quality</h3>
            <div class="quality-options">
                <button class="quality-btn" data-quality="360">360p</button>
                <button class="quality-btn" data-quality="480">480p</button>
                <button class="quality-btn" data-quality="720">720p</button>
                <button class="quality-btn" data-quality="1080">1080p</button>
            </div>
        `;
        showPopup(content);

        // Add event listeners to quality buttons
        document.querySelectorAll('.quality-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const quality = this.dataset.quality;
                startDownload(quality);
            });
        });
    }

    // Simulate download
    function startDownload(quality) {
        if (state.currentVideoList.length === 0) return;

        const video = state.currentVideoList[state.currentVideoIndex];
        const content = `
            <h3>Your video is downloading...</h3>
            <div class="loading-animation"></div>
            <p>Quality: ${quality}p</p>
            <p>Preparing your video...</p>
        `;
        
        elements.popupContent.innerHTML = content;

        // Simulate download delay
        setTimeout(() => {
            // Open download link in new tab
            window.open(video.link, '_blank');
            
            // Close popup after delay
            setTimeout(hidePopup, 1000);
        }, 2000);
    }

    // ==============================
    // 6. CATEGORY MANAGEMENT
    // ==============================

    // Update category buttons
    function updateCategoryButtons() {
        elements.categoryBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === state.currentCategory) {
                btn.classList.add('active');
            }
        });
    }

    // ==============================
    // 7. EVENT LISTENERS
    // ==============================

    // Menu toggle
    elements.menuToggle.addEventListener('click', () => {
        elements.sideMenu.classList.add('active');
    });

    elements.menuClose.addEventListener('click', () => {
        elements.sideMenu.classList.remove('active');
    });

    // Menu items
    elements.menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            switchSection(section);
        });
    });

    // Get Video button
    elements.getVideoBtn.addEventListener('click', () => {
        switchSection('category');
        showPopup(`
            <h3>Welcome to Ani Vision!</h3>
            <p>Loading premium anime edits...</p>
            <div class="loading-animation" style="width: 40px; height: 40px; margin: 20px auto;"></div>
            <p>Get ready for amazing content!</p>
        `);
        
        setTimeout(() => {
            hidePopup();
            loadCategoryVideos();
        }, 1500);
    });

    // Control buttons
    elements.prevBtn.addEventListener('click', () => {
        if (state.currentVideoIndex > 0) {
            state.currentVideoIndex--;
            displayCurrentVideo();
            updateControlButtons();
        }
    });

    elements.downloadBtn.addEventListener('click', () => {
        if (state.currentVideoList.length > 0) {
            showDownloadQuality();
        }
    });

    elements.nextBtn.addEventListener('click', () => {
        if (state.currentVideoIndex < state.currentVideoList.length - 1) {
            state.currentVideoIndex++;
            displayCurrentVideo();
            updateControlButtons();
        }
    });

    // Category buttons
    elements.categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            
            if (category === 'best') {
                showPopup(`
                    <h3>Best of Ani Vision</h3>
                    <p>Curated picks coming soon!</p>
                    <p>We're preparing the best anime moments for you.</p>
                `);
                return;
            }
            
            state.currentCategory = category;
            updateCategoryButtons();
            loadCategoryVideos();
        });
    });

    // Popup close
    elements.popupClose.addEventListener('click', hi