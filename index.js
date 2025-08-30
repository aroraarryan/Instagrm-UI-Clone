const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]


const postsContainer = document.getElementById("posts-container")


function getPostHTML(post, idx) {
    const heartId = `heart-el-${idx}`;
    const likeId = `like-el-${idx}`;
    const postImageId = `post-image-${idx}`;
    const userInfoId = `user-info-${idx}`;
    return `
        <div class="flex-container">
            <img class="avatar" src="${post.avatar}" alt="${post.name}" />
            <div id="${userInfoId}">
                <h1>${post.name}</h1>
                <p class="small-text">${post.location}</p>
            </div>
        </div>
        <img id="${postImageId}" class="post-image" src="${post.post}" alt="${post.name}" />
        <img id="${heartId}" class="icon" src="images/icon-heart.png" alt="heart-icon" />
        <img class="icon" src="images/icon-comment.png" alt="comment-icon" />
        <img class="icon" src="images/icon-dm.png" alt="dm-icon" />
        <h2 id="${likeId}">${post.likes.toLocaleString()} likes</h2>
        <h3><span>${post.username}</span> ${post.comment}</h3>
    `;
}

function addLikeListeners(post, idx) {
    const heartId = `heart-el-${idx}`;
    const likeId = `like-el-${idx}`;
    const postImageId = `post-image-${idx}`;
    function incrementLikes() {
        post.likes++;
        document.getElementById(likeId).innerText = `${post.likes.toLocaleString()} likes`;
    }
    document.getElementById(heartId).addEventListener("dblclick", incrementLikes);
    document.getElementById(postImageId).addEventListener("dblclick", incrementLikes);
}

function renderPosts() {
    postsContainer.innerHTML = posts.map(getPostHTML).join("");
    posts.forEach(addLikeListeners);
}

renderPosts();