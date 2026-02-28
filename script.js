document.addEventListener('DOMContentLoaded', () => {
    const videoUrlInput = document.getElementById('videoUrl');
    const fetchBtn = document.getElementById('fetchBtn');
    const errorMsg = document.getElementById('errorMsg');
    const resultCard = document.getElementById('resultCard');
    const progressSection = document.getElementById('progressSection');
    const downloadBtn = document.getElementById('downloadBtn');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const successMessage = document.getElementById('successMessage');
    const restartBtn = document.getElementById('restartBtn');
    const progressStatusText = document.getElementById('progressStatusText');

    // Dummy elements to update
    const thumbnail = document.getElementById('thumbnail');
    const videoTitle = document.getElementById('videoTitle');
    const videoSource = document.getElementById('videoSource');
    const resolutionSelect = document.getElementById('resolutionSelect');

    // Dummy data sources based on platform
    const dummyData = [
        {
            urlCheck: 'youtube.com',
            sourceName: 'YouTube',
            title: '10 Beautiful Places to Visit | Ultimate 4K Travel Guide',
            thumb: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80',
            duration: '15:20'
        },
        {
            urlCheck: 'youtu.be',
            sourceName: 'YouTube',
            title: '10 Beautiful Places to Visit | Ultimate 4K Travel Guide',
            thumb: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80',
            duration: '15:20'
        },
        {
            urlCheck: 'facebook.com',
            sourceName: 'Facebook',
            title: 'Try Not To Laugh - Funny Pets Compilation 😂',
            thumb: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80',
            duration: '03:45'
        },
        {
            urlCheck: 'fb.watch',
            sourceName: 'Facebook',
            title: 'Try Not To Laugh - Funny Pets Compilation 😂',
            thumb: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80',
            duration: '03:45'
        },
        {
            urlCheck: 'tiktok.com',
            sourceName: 'TikTok',
            title: 'This is the most viral dance challenge🔥 #dance',
            thumb: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&w=800&q=80',
            duration: '00:45'
        },
        {
            urlCheck: 'instagram.com',
            sourceName: 'Instagram',
            title: 'Making the perfect latte art ☕️ #barista',
            thumb: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
            duration: '01:00'
        }
    ];

    const defaultDummy = {
        sourceName: 'Web Video',
        title: 'Amazing High Definition Video Download',
        thumb: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
        duration: '05:30'
    };

    function validateUrl(url) {
        try {
            new URL(url);
            return true;
        } catch (_) {
            return false;
        }
    }

    fetchBtn.addEventListener('click', () => {
        const url = videoUrlInput.value.trim();
        
        // Reset state
        errorMsg.classList.add('hidden');
        resultCard.classList.add('hidden');
        progressSection.classList.add('hidden');
        successMessage.classList.add('hidden');
        restartBtn.classList.add('hidden');
        progressBar.style.width = '0%';
        progressText.innerText = '0%';
        
        if (!url) {
            errorMsg.innerText = "Please paste a video link first.";
            errorMsg.classList.remove('hidden');
            // Trigger animation
            errorMsg.style.animation = 'none';
            errorMsg.offsetHeight; // trigger reflow
            errorMsg.style.animation = null;
            return;
        }

        if (!validateUrl(url)) {
            errorMsg.innerText = "Invalid URL format. Please enter a valid link (e.g., https://...).";
            errorMsg.classList.remove('hidden');
            return;
        }

        // Show loading state on button
        const originalBtnText = fetchBtn.innerHTML;
        fetchBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Analyzing...';
        fetchBtn.disabled = true;

        // Simulate network delay to fetch video metadata
        setTimeout(() => {
            fetchBtn.innerHTML = originalBtnText;
            fetchBtn.disabled = false;

            // Match dummy data or use default
            let videoData = defaultDummy;
            for(let data of dummyData) {
                if(url.toLowerCase().includes(data.urlCheck)) {
                    videoData = data;
                    break;
                }
            }

            // Populate UI with dummy data
            thumbnail.src = videoData.thumb;
            videoTitle.innerText = videoData.title;
            document.getElementById('videoDuration').innerHTML = `${videoData.duration} • Source: <strong>${videoData.sourceName}</strong>`;
            
            // Show result card
            resultCard.classList.remove('hidden');

            // Auto scroll to result smoothly
            resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 1500); // 1.5s dummy delay
    });

    downloadBtn.addEventListener('click', () => {
        // Start download progress simulation
        resultCard.classList.add('hidden');
        progressSection.classList.remove('hidden');
        successMessage.classList.add('hidden');
        restartBtn.classList.add('hidden');
        
        let progress = 0;
        const resolution = resolutionSelect.options[resolutionSelect.selectedIndex].text;
        progressStatusText.innerText = `Downloading in ${resolution}...`;

        // Auto scroll to progress smoothly
        progressSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Animate progress bar (simulating download)
        const downloadInterval = setInterval(() => {
            // Random chunk size to make it look realistic
            const chunk = Math.floor(Math.random() * 5) + 1;
            progress += chunk;

            if (progress >= 100) {
                progress = 100;
                clearInterval(downloadInterval);
                
                // Show success
                setTimeout(() => {
                    progressStatusText.innerText = "Almost done...";
                    setTimeout(() => {
                        progressStatusText.innerText = "Saved successfully!";
                        successMessage.classList.remove('hidden');
                        restartBtn.classList.remove('hidden');
                        
                        // Fake a download prompt (download index.html to show something happened)
                        // In reality, this would be the video blob or direct mp4 link
                        const tempLink = document.createElement('a');
                        tempLink.href = 'data:text/plain;charset=utf-8,Dummy%20Video%20Content';
                        tempLink.download = 'video_download.txt';
                        document.body.appendChild(tempLink);
                        tempLink.click();
                        document.body.removeChild(tempLink);
                    }, 800);
                }, 400);
            }

            progressBar.style.width = `${progress}%`;
            progressText.innerText = `${progress}%`;
        }, 120); // Updates every 120ms
    });

    restartBtn.addEventListener('click', () => {
        progressSection.classList.add('hidden');
        videoUrlInput.value = '';
        videoUrlInput.focus();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Handle Enter key
    videoUrlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            fetchBtn.click();
        }
    });
});
