document.addEventListener('DOMContentLoaded', () => {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const photoStack = document.getElementById('photoStack');

    let isPlaying = false;

    // Photo List (moved from external file for local browser support)
    const photoList = [
        "0479051A-883D-4A9F-8AE6-2461AED55C48.jpg",
        "051286AD-B048-418D-A463-7CE0DD0703AA.jpg",
        "0ECAD463-0FCD-46B9-88D2-5A941CB423CB.jpg",
        "2879F661-CCCF-4528-81F0-FE7012F7FE7C.jpg",
        "69422AEC-23BD-4977-9425-78B3288DC1BD.jpg",
        "6A48F828-D50D-4754-83F4-3BE7CE906CEC.jpg",
        "9D160601-3A57-4DCF-BBCC-46A47D0C9CD3.jpg",
        "A180D193-466B-43A3-86FD-7894ACC6981A.jpg",
        "A4C4F239-1048-4D68-9743-286C85472A24.jpg",
        "A94BE417-76B1-467B-BA5C-37CACA721AAE.jpg",
        "A95F97AA-6A37-4FCD-83DD-C4147F1372B9.jpg",
        "B0AB9567-07CA-40F9-984E-CB9CD4F55992.jpg",
        "C47B3CAF-22E9-4F0F-A865-0162DCFAA5B8.jpg",
        "D74BA656-B3F4-4FE4-9247-84A905D7414F.jpg"
    ];

    const captions = [
        "Forever Yours", "Sweetest Moments", "Love Always", "With You",
        "My Everything", "Happy V-Day", "Together Forever", "My Love",
        "You & Me", "Always & Forever"
    ];

    // Function to load photos
    function loadPhotos() {
        if (!photoList || photoList.length === 0) {
            photoStack.innerHTML = '<p style="color: pink; font-family: Dancing Script; font-size: 1.5rem;">Add some photos to get started!</p>';
            return;
        }

        // Clear existing
        photoStack.innerHTML = '';

        photoList.forEach((photoName, index) => {
            const polaroid = document.createElement('div');
            polaroid.className = 'polaroid';

            // Random rotation between -10 and 10 degrees
            const rotation = (Math.random() * 20 - 10).toFixed(2);
            polaroid.style.setProperty('--rotation', `${rotation}deg`);
            polaroid.style.zIndex = index + 1;

            const img = document.createElement('img');
            img.src = photoName;
            img.alt = `Memory ${index + 1}`;

            const caption = document.createElement('div');
            caption.className = 'caption';
            caption.textContent = captions[index % captions.length];

            polaroid.appendChild(img);
            polaroid.appendChild(caption);
            photoStack.appendChild(polaroid);

            // Add click event for this specific polaroid
            polaroid.addEventListener('click', (e) => {
                e.stopPropagation();
                cycleCard(polaroid);
            });
        });
    }

    function cycleCard(card) {
        // Slide out
        card.style.transform = 'translateX(120%) rotate(30deg)';
        card.style.opacity = '0';

        setTimeout(() => {
            // Lower z-index by finding the current bottom
            const allCards = document.querySelectorAll('.polaroid');
            let minZ = 100000;
            allCards.forEach(c => {
                const z = parseInt(window.getComputedStyle(c).zIndex);
                if (z < minZ) minZ = z;
            });

            card.style.zIndex = minZ - 1;

            // Slide back in
            const rotation = card.style.getPropertyValue('--rotation');
            card.style.transform = `rotate(${rotation})`;
            card.style.opacity = '1';
        }, 500);
    }

    // Music Toggle Logic
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.innerHTML = '<span class="icon">♪</span> Start Music';
            musicToggle.style.background = 'linear-gradient(135deg, #ff4d6d, #ff758f)';
        } else {
            bgMusic.play().catch(error => {
                console.log("Audio playback failed:", error);
                alert("Please click anywhere on the page first to allow audio playback.");
            });
            musicToggle.innerHTML = '<span class="icon">⏸</span> Pause Music';
            musicToggle.style.background = 'linear-gradient(135deg, #ff1a4a, #ff4d6d)';
        }
        isPlaying = !isPlaying;
    });

    // Create floating hearts
    const createHeart = () => {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.opacity = Math.random();
        heart.style.transition = `transform ${Math.random() * 3 + 2}s linear, opacity 2s`;
        heart.style.zIndex = '5';
        heart.style.pointerEvents = 'none';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
        }, 100);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    };

    setInterval(createHeart, 800);
    loadPhotos();
});
