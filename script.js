// Navigation functionality
const navLinks = document.querySelectorAll('.nav-menu a');
const contentSections = document.querySelectorAll('.content-section');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        
        // Update active nav link
        navLinks.forEach(l => l.parentElement.classList.remove('active'));
        link.parentElement.classList.add('active');
        
        // Show corresponding section
        contentSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetId) {
                section.classList.add('active');
            }
        });
    });
});

// Search functionality
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

// Sample search data
const sampleSongs = [
    { title: 'Song Title 1', artist: 'Artist 1', album: 'Album 1' },
    { title: 'Song Title 2', artist: 'Artist 2', album: 'Album 2' },
    { title: 'Song Title 3', artist: 'Artist 3', album: 'Album 3' },
    { title: 'Song Title 4', artist: 'Artist 4', album: 'Album 4' },
    { title: 'Song Title 5', artist: 'Artist 5', album: 'Album 5' },
    { title: 'Song Title 6', artist: 'Artist 6', album: 'Album 6' },
];

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    
    if (query.length > 0) {
        // Switch to search section
        navLinks.forEach(l => l.parentElement.classList.remove('active'));
        document.querySelector('.nav-menu a[href="#search"]').parentElement.classList.add('active');
        
        contentSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === 'search') {
                section.classList.add('active');
            }
        });
        
        // Filter and display results
        const filtered = sampleSongs.filter(song => 
            song.title.toLowerCase().includes(query) ||
            song.artist.toLowerCase().includes(query) ||
            song.album.toLowerCase().includes(query)
        );
        
        displaySearchResults(filtered);
    } else {
        searchResults.innerHTML = '';
    }
});

function displaySearchResults(results) {
    if (results.length === 0) {
        searchResults.innerHTML = '<p style="color: #b3b3b3; padding: 20px;">No results found</p>';
        return;
    }
    
    const images = [
        'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=400&h=400&fit=crop'
    ];
    
    searchResults.innerHTML = results.map((song, index) => `
        <div class="album-card">
            <div class="album-image">
                <img src="${images[index % images.length]}" alt="${song.album}">
                <button class="play-btn"><i class="fas fa-play"></i></button>
            </div>
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
        </div>
    `).join('');
}

// Player functionality
let isPlaying = false;
let currentTime = 0;
let duration = 225; // 3:45 in seconds
const playPauseBtn = document.getElementById('playPauseBtn');
const progressFill = document.getElementById('progressFill');
const progressHandle = document.getElementById('progressHandle');
const progressTrack = document.querySelector('.progress-track');
const timeStart = document.querySelector('.time-start');
const timeEnd = document.querySelector('.time-end');

// Play/Pause button
playPauseBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    const icon = playPauseBtn.querySelector('i');
    icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
    
    if (isPlaying) {
        simulatePlayback();
    }
});

// Simulate playback progress
function simulatePlayback() {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
        if (!isPlaying) {
            clearInterval(interval);
            return;
        }
        
        currentTime += 1;
        if (currentTime >= duration) {
            currentTime = 0;
            isPlaying = false;
            playPauseBtn.querySelector('i').className = 'fas fa-play';
            clearInterval(interval);
        }
        
        updateProgress();
    }, 1000);
}

function updateProgress() {
    const percentage = (currentTime / duration) * 100;
    progressFill.style.width = percentage + '%';
    progressHandle.style.left = percentage + '%';
    timeStart.textContent = formatTime(currentTime);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Initialize time display
timeEnd.textContent = formatTime(duration);
timeStart.textContent = formatTime(0);

// Progress bar interaction
let isDragging = false;

progressTrack.addEventListener('click', (e) => {
    const rect = progressTrack.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    currentTime = (percentage / 100) * duration;
    updateProgress();
});

progressTrack.addEventListener('mousedown', () => {
    isDragging = true;
});

document.addEventListener('mousemove', (e) => {
    if (isDragging) {
        const rect = progressTrack.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        currentTime = (percentage / 100) * duration;
        updateProgress();
    }
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

// Volume control
const volumeSlider = document.getElementById('volumeSlider');
let volume = 50;

volumeSlider.addEventListener('input', (e) => {
    volume = e.target.value;
});

// Player control buttons
const prevBtn = document.querySelector('.control-btn.prev');
const nextBtn = document.querySelector('.control-btn.next');
const shuffleBtn = document.querySelector('.control-btn.shuffle');
const repeatBtn = document.querySelector('.control-btn.repeat');
const likeBtn = document.querySelector('.like-btn');

let isShuffled = false;
let isRepeated = false;
let isLiked = false;

shuffleBtn.addEventListener('click', () => {
    isShuffled = !isShuffled;
    shuffleBtn.style.color = isShuffled ? '#1db954' : '#b3b3b3';
});

repeatBtn.addEventListener('click', () => {
    isRepeated = !isRepeated;
    repeatBtn.style.color = isRepeated ? '#1db954' : '#b3b3b3';
});

likeBtn.addEventListener('click', () => {
    isLiked = !isLiked;
    const icon = likeBtn.querySelector('i');
    icon.className = isLiked ? 'fas fa-heart' : 'far fa-heart';
    likeBtn.classList.toggle('liked', isLiked);
});

prevBtn.addEventListener('click', () => {
    currentTime = 0;
    updateProgress();
});

nextBtn.addEventListener('click', () => {
    currentTime = 0;
    updateProgress();
});

// Album card play buttons
document.addEventListener('click', (e) => {
    if (e.target.closest('.play-btn')) {
        const card = e.target.closest('.album-card');
        const title = card.querySelector('h3').textContent;
        const artist = card.querySelector('p').textContent;
        const img = card.querySelector('.album-image img');
        
        // Update now playing
        document.getElementById('trackName').textContent = title;
        document.getElementById('artistName').textContent = artist;
        if (img) {
            document.getElementById('nowPlayingImg').src = img.src;
        }
        
        // Start playing
        if (!isPlaying) {
            isPlaying = true;
            playPauseBtn.querySelector('i').className = 'fas fa-pause';
            simulatePlayback();
        }
    }
});

// Quick access items
document.querySelectorAll('.quick-item').forEach(item => {
    item.addEventListener('click', () => {
        const title = item.querySelector('span').textContent;
        const img = item.querySelector('img');
        document.getElementById('trackName').textContent = title;
        document.getElementById('artistName').textContent = 'Various Artists';
        if (img) {
            document.getElementById('nowPlayingImg').src = img.src;
        }
        
        if (!isPlaying) {
            isPlaying = true;
            playPauseBtn.querySelector('i').className = 'fas fa-pause';
            simulatePlayback();
        }
    });
});

// Library filter buttons
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Navigation arrows
const backBtn = document.getElementById('backBtn');
const forwardBtn = document.getElementById('forwardBtn');

let history = [];
let currentHistoryIndex = -1;

backBtn.addEventListener('click', () => {
    if (currentHistoryIndex > 0) {
        currentHistoryIndex--;
        // Navigate back logic here
    }
});

forwardBtn.addEventListener('click', () => {
    if (currentHistoryIndex < history.length - 1) {
        currentHistoryIndex++;
        // Navigate forward logic here
    }
});

// Top bar buttons navigation
const upgradeBtnTop = document.getElementById('upgradeBtnTop');
const userProfileBtn = document.getElementById('userProfileBtn');

function showSection(targetId) {
    // Update active nav link
    navLinks.forEach(l => {
        l.parentElement.classList.remove('active');
        if (l.getAttribute('href') === `#${targetId}`) {
            l.parentElement.classList.add('active');
        }
    });
    
    // Show corresponding section
    contentSections.forEach(section => {
        section.classList.remove('active');
        if (section.id === targetId) {
            section.classList.add('active');
            // Scroll to top
            document.querySelector('.main-content').scrollTop = 0;
        }
    });
}

upgradeBtnTop.addEventListener('click', () => showSection('upgrade'));
userProfileBtn.addEventListener('click', () => showSection('profile'));

// Category cards
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.querySelector('span').textContent;
        searchInput.value = category;
        searchInput.dispatchEvent(new Event('input'));
    });
});

// Hover effects for album cards
document.querySelectorAll('.album-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const playBtn = card.querySelector('.play-btn');
        if (playBtn) {
            playBtn.style.opacity = '1';
            playBtn.style.transform = 'translateY(-8px)';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const playBtn = card.querySelector('.play-btn');
        if (playBtn && !isPlaying) {
            playBtn.style.opacity = '0';
            playBtn.style.transform = 'translateY(8px)';
        }
    });
});

// Initialize
updateProgress();
