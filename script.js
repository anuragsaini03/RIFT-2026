// --- GLOBAL SEED DATA OBJECTS ---
let postsData = [
    {
        id: 1,
        username: "sk8r_boi2006",
        date: "July 10, 2006",
        camera: "Canon PowerShot A530",
        resolution: "640x480",
        size: "42 KB",
        views: 412,
        favorites: 14,
        caption: "Hit the halfpipe downtown with the crew today!! Check out my high-airs execution setup. Stoked!! 🛹🎸",
        imgUrl: "https://images.unsplash.com/photo-1564982752274-38c41b258d91?w=600&auto=format&fit=crop&q=50",
        comments: [
            { user: "rawr_princess", text: "omg awesome pix! dynamic frames!!" },
            { user: "neo_matrix99", text: "Sick lighting vectors dude, wicked." }
        ]
    },
    {
        id: 2,
        username: "retro_glam",
        date: "June 28, 2006",
        camera: "Sony Cyber-shot",
        resolution: "800x600",
        size: "89 KB",
        views: 931,
        favorites: 56,
        caption: "New hair streaks mirror selfie check!! Matrix styling values achieved via local salons. Rate me 1-10!!",
        imgUrl: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&auto=format&fit=crop&q=50",
        comments: [
            { user: "sk8r_boi2006", text: "Cool filter choices. Rawr!" }
        ]
    }
];

let slideshowImages = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&auto=format&fit=crop&q=40",
    "https://images.unsplash.com/photo-1472214222555-d404758b1c42?w=500&auto=format&fit=crop&q=40",
    "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=500&auto=format&fit=crop&q=40"
];
let currentSlideIndex = 0;
let slideshowInterval = null;
let activeChatUser = "";

// --- INITIALIZATION ---
window.onload = function() {
    startClock();
    bumpHitCounter();
    simulateDialUpStrings();
};

function startClock() {
    setInterval(() => {
        const now = new Date();
        document.getElementById('system-clock').innerText = now.toLocaleTimeString();
    }, 1000);
}

function bumpHitCounter() {
    let count = parseInt(document.getElementById('hit-counter-box').innerText);
    setInterval(() => {
        count += Math.floor(Math.random() * 3);
        let padded = transformPaddingStr(count, 7);
        document.getElementById('hit-counter-box').innerText = padded;
    }, 4000);
}

function transformPaddingStr(num, size) {
    let s = num+"";
    while (s.length < size) s = "0" + s;
    return s;
}

// --- DIAL UP ENGINE SIMULATION ---
function simulateDialUpStrings() {
    const lines = [
        "Dialing: 1-800-467-8247...",
        "Status: Line detected. Connecting carrier matrix...",
        "Status: Handshaking protocol strings... [BEEP-BOOP-SCREEECH]",
        "Status: Authenticating hardware configurations...",
        "Status: Connected successfully at 56kbps speed limits!"
    ];
    let idx = 0;
    let consoleBox = document.getElementById('dialup-status');
    
    let timer = setInterval(() => {
        idx++;
        if(idx < lines.length) {
            consoleBox.innerHTML += "<br>" + lines[idx];
        } else {
            clearInterval(timer);
            setTimeout(() => {
                skipDialUp();
            }, 800);
        }
    }, 900);
}

function skipDialUp() {
    document.getElementById('dialup-overlay').style.display = 'none';
    document.getElementById('auth-view').classList.remove('hidden-view');
}

// --- SYSTEM VIEW ROUTING ENGINE ---
function switchView(target) {
    const navIds = ['nav-home', 'nav-upload', 'nav-albums', 'nav-explore', 'nav-profile'];
    navIds.forEach(id => {
        let el = document.getElementById(id);
        if(el) el.classList.remove('active');
    });
    
    let activeNav = document.getElementById('nav-' + target);
    if(activeNav) activeNav.classList.add('active');

    document.getElementById('view-home').classList.add('hidden-view');
    document.getElementById('view-upload').classList.add('hidden-view');
    document.getElementById('view-albums').classList.add('hidden-view');
    document.getElementById('view-explore').classList.add('hidden-view');
    document.getElementById('view-profile').classList.add('hidden-view');

    document.getElementById('view-' + target).classList.remove('hidden-view');

    if(target === 'home') {
        renderFeedGrid();
    }
}

// --- AUTHENTICATION ACTION ---
function performFakeLogin() {
    let user = document.getElementById('login-user').value;
    if(user.trim() === "") user = "Anonymous_User";
    document.getElementById('current-user-tag').innerText = user;
    document.getElementById('auth-view').classList.add('hidden-view');
    document.getElementById('container-980').classList.remove('hidden-view');
    
    startSlideshowTracker();
    renderFeedGrid();
}

function logout() {
    document.getElementById('container-980').classList.add('hidden-view');
    document.getElementById('auth-view').classList.remove('hidden-view');
    stopSlideshowTracker();
}

// --- GRAPHICS ALBUMS SLIDESHOW ---
function startSlideshowTracker() {
    slideshowInterval = setInterval(() => {
        nextSlide();
    }, 5000);
}
function stopSlideshowTracker() {
    clearInterval(slideshowInterval);
}
function toggleSlideshow() {
    let btn = document.getElementById('slideshow-play-btn');
    if(btn.innerText === "Pause") {
        stopSlideshowTracker();
        btn.innerText = "Play";
    } else {
        startSlideshowTracker();
        btn.innerText = "Pause";
    }
}
function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % slideshowImages.length;
    document.getElementById('slideshow-frame').src = slideshowImages[currentSlideIndex];
}
function prevSlide() {
    currentSlideIndex = (currentSlideIndex - 1 + slideshowImages.length) % slideshowImages.length;
    document.getElementById('slideshow-frame').src = slideshowImages[currentSlideIndex];
}

// --- PHOTO FEED RENDER ENGINE ---
function renderFeedGrid() {
    let target = document.getElementById('feed-target-container');
    target.innerHTML = "";

    postsData.forEach(post => {
        let commentHTML = "";
        post.comments.forEach(c => {
            commentHTML += `
                <div class="single-comment">
                    <b>${c.user}:</b> ${c.text}
                </div>
            `;
        });

        let card = document.createElement('div');
        card.className = "photo-card";
        card.innerHTML = `
            <div class="photo-header">
                <span>📁 Uploaded by: <a href="#">${post.username}</a></span>
                <span>🗓️ Date Logs: ${post.date}</span>
            </div>
            <div style="font-weight:normal; margin-bottom:8px;">${post.caption}</div>
            <div class="photo-img-box">
                <img src="${post.imgUrl}" alt="Post Matrix Box">
            </div>
            
            <table class="photo-meta-table">
                <tr>
                    <td><b>Camera Target:</b> ${post.camera}</td>
                    <td><b>Resolution:</b> ${post.resolution}</td>
                    <td><b>Vector Data Weight:</b> ${post.size}</td>
                    <td><b>Hits Counter:</b> ${post.views} Views</td>
                </tr>
            </table>

            <div class="action-bar-2006">
                <button class="btn-2006" onclick="favoritePhoto(${post.id})">⭐ Favorite (${post.favorites})</button>
                <button class="btn-2006" onclick="alert('Item compiled to direct printer buffer lines.')">&#128438; Print Hardcopy</button>
                <button class="btn-2006" onclick="alert('Saved to local disk index system!')">&#128190; Save Target As...</button>
            </div>

            <div class="comment-thread">
                <div style="font-weight:bold; border-bottom:1px solid #DDD; padding-bottom:2px; margin-bottom:4px;">Threaded Discussions:</div>
                <div id="comment-box-target-${post.id}">${commentHTML}</div>
                <div style="margin-top:6px; display:flex; gap:4px;">
                    <input type="text" id="comment-input-${post.id}" placeholder="Type quick reply here..." style="flex:1; border:1px solid #7FA4E3;">
                    <button class="btn-2006" onclick="postCommentInline(${post.id})">Submit Node</button>
                </div>
            </div>
        `;
        target.appendChild(card);
    });
}

function favoritePhoto(id) {
    let post = postsData.find(p => p.id === id);
    if(post) {
        post.favorites++;
        alert("✨ Web system notice: Post added to your Favorites Index Ledger!");
        renderFeedGrid();
    }
}

function postCommentInline(id) {
    let input = document.getElementById(`comment-input-${id}`);
    if(input && input.value.trim() !== "") {
        let post = postsData.find(p => p.id === id);
        let activeUser = document.getElementById('current-user-tag').innerText;
        post.comments.push({
            user: activeUser,
            text: input.value
        });
        input.value = "";
        renderFeedGrid();
    }
}

// --- UPLOAD WIZARD FLOW ACTIONS ---
function proceedToStep2() {
    let fileInput = document.getElementById('wizard-file-input');
    if(fileInput.files.length > 0) {
        document.getElementById('wizard-step-1').classList.add('hidden-view');
        document.getElementById('wizard-step-2').classList.remove('hidden-view');
    }
}

// --- CYBERNETIC BONUS AI PROCESSOR FEATURE ---
function triggerAIAssistant() {
    let statusDiv = document.getElementById('ai-loading-status');
    statusDiv.style.color = "purple";
    statusDiv.innerText = "Connecting to remote AI Cluster Engine System via SSH node...";

    setTimeout(() => {
        statusDiv.innerText = "Analyzing image vectors... Applying pixel neural scanning matrices...";
        setTimeout(() => {
            statusDiv.style.color = "green";
            statusDiv.innerHTML = `
                <b>[AI COMPILATION COMPLETED SUCCESSFUL!]</b><br>
                • <b>Suggested Caption:</b> "Cool retro aesthetics landscape project 2006 snapshot"<br>
                • <b>Suggested Album Folder:</b> HighSchool Rockz<br>
                • <b>Quality Diagnostics:</b> Sharp contrast detected. Ideal 2006 Web compression rates!
            `;
            document.getElementById('wiz-caption').value = "Cool retro aesthetics landscape project 2006 snapshot";
        }, 1500);
    }, 1500);
}

function startFakeUploadProcessing() {
    document.getElementById('wizard-step-2').classList.add('hidden-view');
    document.getElementById('wizard-step-3').classList.remove('hidden-view');

    let fill = document.getElementById('progress-fill');
    let perc = document.getElementById('progress-percentage');
    let title = document.getElementById('progress-title');
    let width = 0;

    let interval = setInterval(() => {
        width += Math.floor(Math.random() * 8) + 2;
        if(width >= 100) {
            width = 100;
            clearInterval(interval);
            title.innerText = "Completed Transmission Successfully!";
            perc.innerText = "100% Transfer Success!";
            
            setTimeout(() => {
                let captionText = document.getElementById('wiz-caption').value || "No caption added.";
                let cameraChoice = document.getElementById('wiz-camera').value;
                let resolutionChoice = document.getElementById('wiz-res').value;
                let currentUser = document.getElementById('current-user-tag').innerText;

                postsData.unshift({
                    id: Date.now(),
                    username: currentUser,
                    date: "Today (July 2006)",
                    camera: cameraChoice,
                    resolution: resolutionChoice,
                    size: "54 KB",
                    views: 1,
                    favorites: 0,
                    caption: captionText,
                    imgUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&auto=format&fit=crop&q=50",
                    comments: []
                });

                document.getElementById('wizard-file-input').value = "";
                document.getElementById('wiz-caption').value = "";
                document.getElementById('ai-loading-status').innerHTML = "";
                document.getElementById('wizard-step-3').classList.add('hidden-view');
                document.getElementById('wizard-step-1').classList.remove('hidden-view');
                
                switchView('home');
            }, 1000);
        }
        fill.style.width = width + "%";
        perc.innerText = width + "% Completed";
    }, 150);
}

// --- MSN CHAT CLIENT WIDGET LOGICS ---
function openChatWith(username) {
    activeChatUser = username;
    document.getElementById('msn-title-target').innerText = username + " - Instant Message Engine";
    document.getElementById('msn-chat-box').classList.remove('hidden-view');
    
    let msgBody = document.getElementById('msn-msg-body');
    msgBody.innerHTML = `<div style="color:#777;">Conversation started with ${username} at 2006 standard limits.</div>`;
}

function closeMsnChat() {
    document.getElementById('msn-chat-box').classList.add('hidden-view');
}

function sendMsnMessage() {
    let input = document.getElementById('msn-input-field');
    if(input && input.value.trim() !== "") {
        let msgBody = document.getElementById('msn-msg-body');
        msgBody.innerHTML += `<div><b style="color:blue;">Me:</b> ${input.value}</div>`;
        let val = input.value.toLowerCase();
        input.value = "";
        
        setTimeout(() => {
            let response = "cool picture post logs! Rawr!! XD";
            if(val.includes("hello") || val.includes("hi")) response = "hey supreme skater! What's your current upload schedule status?";
            msgBody.innerHTML += `<div><b style="color:red;">${activeChatUser}:</b> ${response}</div>`;
            msgBody.scrollTop = msgBody.scrollHeight;
        }, 1000);
    }
}

function sendMsnBuzz() {
    let msgBody = document.getElementById('msn-msg-body');
    msgBody.innerHTML += `<div style="background:orange; color:black; font-weight:bold; text-align:center; padding:2px;">💥 YOU SENT A BUZZ WINDOW SHAKE! 💥</div>`;
    
    let container = document.getElementById('msn-chat-box');
    let count = 0;
    let shakeTimer = setInterval(() => {
        container.style.transform = (count % 2 === 0) ? "translate(3px, 3px)" : "translate(-3px, -3px)";
        count++;
        if(count > 10) {
            clearInterval(shakeTimer);
            container.style.transform = "none";
        }
    }, 50);
}

// --- PUBLIC PROFILE GUESTBOOK SIGNATURES ---
function addGuestbookMsg() {
    let text = document.getElementById('guestbook-input').value;
    if(text.trim() !== "") {
        let target = document.getElementById('guestbook-target');
        let currentUser = document.getElementById('current-user-tag').innerText;
        target.innerHTML = `<div><b>${currentUser} (7/11/2006):</b> ${text}</div>` + target.innerHTML;
        document.getElementById('guestbook-input').value = "";
    }
}