// Application State
let currentUser = null;
let posts = [];
let users = [
    { id: 1, name: "John Doe", email: "john@example.com", bio: "Software Developer", avatar: "JD" },
    { id: 2, name: "Alice Johnson", email: "alice@example.com", bio: "UI/UX Designer", avatar: "AL" },
    { id: 3, name: "Bob Smith", email: "bob@example.com", bio: "Data Scientist", avatar: "BS" },
    { id: 4, name: "Carol Davis", email: "carol@example.com", bio: "Product Manager", avatar: "CS" }
];
let friends = [];
let following = [];

// Initialize with demo posts
function initializeDemoPosts() {
    posts = [
        {
            id: 1,
            author: "Alice Johnson",
            avatar: "AL",
            content: "Just finished designing a new mobile app interface! The future of UI/UX is so exciting 🚀 #WebDevelopment #Design",
            time: new Date(Date.now() - 3600000).toLocaleString(),
            likes: 15,
            comments: [
                { author: "Bob Smith", avatar: "BS", content: "Looks amazing! Can't wait to see the final product." },
                { author: "Carol Davis", avatar: "CS", content: "Your design skills are incredible, Alice!" }
            ],
            likedBy: []
        },
        {
            id: 2,
            author: "Bob Smith",
            avatar: "BS",
            content: "Working on some machine learning algorithms today. The power of data never ceases to amaze me! 📊 #DataScience #AI",
            time: new Date(Date.now() - 7200000).toLocaleString(),
            likes: 23,
            comments: [
                { author: "Alice Johnson", avatar: "AL", content: "That sounds fascinating! What kind of algorithms?" }
            ],
            likedBy: []
        },
        {
            id: 3,
            author: "Carol Davis",
            avatar: "CS",
            content: "Product launch day! 🎉 After months of hard work, our team is finally releasing our latest feature. Couldn't be more proud! #ProductManagement #TeamWork",
            time: new Date(Date.now() - 10800000).toLocaleString(),
            likes: 31,
            comments: [],
            likedBy: []
        }
    ];
}

// Authentication
function showLogin() {
    document.getElementById('authContainer').classList.remove('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('registerForm').classList.add('hidden');
}

function showRegister() {
    document.getElementById('authContainer').classList.remove('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
    document.getElementById('loginForm').classList.add('hidden');
}

function hideAuth() {
    document.getElementById('authContainer').classList.add('hidden');
}

function switchToRegister() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
}

function switchToLogin() {
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}

function login(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Simulate login
    const user = users.find(u => u.email === email);
    if (user) {
        currentUser = user;
        updateUserInterface();
        hideAuth();
        showNotification('Welcome back, ' + user.name + '!');
    } else {
        showNotification('Invalid credentials', 'error');
    }
}

function register(event) {
    event.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const bio = document.getElementById('regBio').value;

    // Create new user
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email,
        bio: bio,
        avatar: name.split(' ').map(n => n[0]).join('').toUpperCase()
    };

    users.push(newUser);
    currentUser = newUser;
    updateUserInterface();
    hideAuth();
    showNotification('Welcome to SocialConnect, ' + name + '!');
}

function updateUserInterface() {
    if (currentUser) {
        document.getElementById('authLinks').classList.add('hidden');
        document.getElementById('navLinks').classList.remove('hidden');
        document.getElementById('userAvatar').textContent = currentUser.avatar;
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('sidebarAvatar').textContent = currentUser.avatar;
        document.getElementById('sidebarName').textContent = currentUser.name;
        document.getElementById('sidebarStatus').textContent = currentUser.bio;
        updateStats();
        renderPosts();
    } else {
        document.getElementById('navLinks').classList.add('hidden');
        document.getElementById('authLinks').classList.remove('hidden');
    }
}

function updateStats() {
    const userPosts = posts.filter(p => p.author === currentUser.name);
    const userFriends = friends.filter(f => f.userId === currentUser.id);
    const userFollowing = following.filter(f => f.userId === currentUser.id);
    
    document.getElementById('postCount').textContent = userPosts.length;
    document.getElementById('friendCount').textContent = userFriends.length;
    document.getElementById('followingCount').textContent = userFollowing.length;
}

// Post Management
function createPost() {
    const content = document.getElementById('postContent').value.trim();
    if (!content) return;

    const newPost = {
        id: posts.length + 1,
        author: currentUser.name,
        avatar: currentUser.avatar,
        content: content,
        time: new Date().toLocaleString(),
        likes: 0,
        comments: [],
        likedBy: []
    };

    posts.unshift(newPost);
    document.getElementById('postContent').value = '';
    renderPosts();
    updateStats();
    showNotification('Post created successfully!');
}

function likePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const userIndex = post.likedBy.indexOf(currentUser.name);
    if (userIndex === -1) {
        post.likedBy.push(currentUser.name);
        post.likes++;
    } else {
        post.likedBy.splice(userIndex, 1);
        post.likes--;
    }

    renderPosts();
}

function addComment(postId) {
    const commentInput = document.getElementById(`commentInput${postId}`);
    const content = commentInput.value.trim();
    if (!content) return;

    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const newComment = {
        author: currentUser.name,
        avatar: currentUser.avatar,
        content: content
    };

    post.comments.push(newComment);
    commentInput.value = '';
    renderPosts();
    showNotification('Comment added!');
}

function renderPosts() {
    const container = document.getElementById('postsContainer');
    container.innerHTML = '';

    posts.forEach(post => {
        const postElement = createPostElement(post);
        container.appendChild(postElement);
    });
}

function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    
    const isLiked = post.likedBy.includes(currentUser?.name);
    const likeIcon = isLiked ? '❤️' : '🤍';
    
    postDiv.innerHTML = `
        <div class="post-header">
            <div class="post-avatar">${post.avatar}</div>
            <div class="post-info">
                <h4>${post.author}</h4>
                <div class="post-time">${post.time}</div>
            </div>
        </div>
        <div class="post-content">${post.content}</div>
        <div class="post-actions">
            <button class="action-btn ${isLiked ? 'liked' : ''}" onclick="likePost(${post.id})">
                ${likeIcon} Like (${post.likes})
            </button>
            <button class="action-btn" onclick="toggleComments(${post.id})">
                💬 Comment (${post.comments.length})
            </button>
            <button class="action-btn" onclick="sharePost(${post.id})">
                📤 Share
            </button>
        </div>
        <div class="comments hidden" id="comments${post.id}">
            ${post.comments.map(comment => `
                <div class="comment">
                    <div class="comment-avatar">${comment.avatar}</div>
                    <div class="comment-content">
                        <div class="comment-author">${comment.author}</div>
                        <div class="comment-text">${comment.content}</div>
                    </div>
                </div>
            `).join('')}
            <div class="comment-form">
                <input type="text" class="comment-input" id="commentInput${post.id}" placeholder="Write a comment...">
                <button class="comment-btn" onclick="addComment(${post.id})">Post</button>
            </div>
        </div>
    `;
    
    return postDiv;
}

function toggleComments(postId) {
    const commentsDiv = document.getElementById(`comments${postId}`);
    commentsDiv.classList.toggle('hidden');
}

function sharePost(postId) {
    // Simulate sharing
    showNotification('Post shared successfully!');
}

// User Management
function followUser(userName) {
    if (!currentUser) return;
    
    const existingFollow = following.find(f => f.userId === currentUser.id && f.followingName === userName);
    if (existingFollow) {
        following = following.filter(f => f !== existingFollow);
        showNotification(`Unfollowed ${userName}`);
    } else {
        following.push({
            userId: currentUser.id,
            followingName: userName
        });
        showNotification(`Following ${userName}`);
    }
    
    updateStats();
}

// Search Functionality
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (!searchTerm) return;

    const results = [];
    
    // Search in posts
    posts.forEach(post => {
        if (post.content.toLowerCase().includes(searchTerm) || 
            post.author.toLowerCase().includes(searchTerm)) {
            results.push({ type: 'post', data: post });
        }
    });
    
    // Search in users
    users.forEach(user => {
        if (user.name.toLowerCase().includes(searchTerm) || 
            user.bio.toLowerCase().includes(searchTerm)) {
            results.push({ type: 'user', data: user });
        }
    });
    
    displaySearchResults(results);
}

function displaySearchResults(results) {
    if (results.length === 0) {
        showNotification('No results found', 'info');
        return;
    }
    
    showNotification(`Found ${results.length} results`, 'info');
    // You can implement a more detailed results display here
}

// Navigation Functions
function showFeed() {
    // Already on feed, no action needed
}

function showProfile() {
    showNotification('Profile page coming soon!', 'info');
}

function showMessages() {
    showNotification('Messages feature coming soon!', 'info');
}

function showNotifications() {
    showNotification('Notifications feature coming soon!', 'info');
}

// Utility Functions
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    
    // Set color based on type
    if (type === 'error') {
        notification.style.background = '#e74c3c';
    } else if (type === 'info') {
        notification.style.background = '#3498db';
    } else {
        notification.style.background = '#4CAF50';
    }
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeDemoPosts();
    updateUserInterface();
    
    // Add event listeners
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}); 