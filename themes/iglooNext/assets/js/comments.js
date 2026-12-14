const WORKER_URL = "https://comments-be.niugnep87.workers.dev";
const OWNER_EMAIL = "penguin@niugnep.idv.tw";
const commentsList = document.getElementById("comments-list");
const nameInput = document.getElementById("comments-name");
const emailInput = document.getElementById("comments-email");
const siteInput = document.getElementById("comments-site");
const passwordInput = document.getElementById("comments-password");
const commentsContent = document.getElementById("comments-content");
const submitButton = document.getElementById("comments-submit");
const segments = window.location.pathname;

var replyingTo = null;
var ogname = "";
var ogsite = "";
var input_locked = false;
emailInput.addEventListener('input', () => {
    if (input_locked && emailInput.value.trim() !== OWNER_EMAIL) {
        input_locked = false
        nameInput.value = ogname;
        siteInput.value = ogsite;
        nameInput.disabled = false;
        siteInput.disabled = false;
        passwordInput.hidden = true;
    } else if (emailInput.value.trim() === OWNER_EMAIL) {
        input_locked = true;
        ogname = nameInput.value;
        ogsite = siteInput.value;
        nameInput.value = "Niugnep";
        siteInput.value = "https://niugnep.idv.tw";
        nameInput.disabled = true;
        siteInput.disabled = true;
        passwordInput.hidden = false;
    }
});

document.getElementById("comments-replying-cancel")
    .addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('comments-replying').hidden = true;
    replyingTo = null;
})

function formatCommentTime(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString; // 避免無效時間顯示 Invalid Date

  return new Intl.DateTimeFormat("zh-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
}

function timeAgo(isoString) {
  const date = new Date(isoString);
  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat("zh-TW", { numeric: "auto" });

  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1]
  ];

  for (const [unit, secondsInUnit] of units) {
    if (Math.abs(diffSeconds) >= secondsInUnit || unit === "second") {
      return rtf.format(Math.round(diffSeconds / secondsInUnit), unit);
    }
  }
}

async function loadComments() {
    const response = await fetch(`${WORKER_URL}/?slug=${window.location.pathname}`);
    const commentsJson = await response.json();
    const comments_noResponse = commentsJson.filter((item) => item.parent_id == null);
    commentsList.replaceChildren();
    comments_noResponse.forEach(item => {
        const nameElement = document.createElement('a');
        const timeElement = document.createElement('time');
        const replyElement = document.createElement('a');
        const contentElement = document.createElement('div');

        // 1. 把留言轉為 HTML
        const dirtyHtml = marked.parse(item.content || "");
        console.log(dirtyHtml);

        // 2. 用 DOMPurify 淨化 HTML，只保留留言板適合的安全標籤
        const cleanHtml = DOMPurify.sanitize(dirtyHtml, {
            ALLOWED_TAGS: [
                "p", "br", "strong", "em", "del", "code", "pre",
                "blockquote", "ul", "ol", "li", "a",
                "img" // 1. 允許圖片標籤
            ],
            ALLOWED_ATTR: [
                "href", "title",
                "src", "alt" // 2. 允許圖片來源與替代文字
            ],
            // 確保 a 的 href 與 img 的 src 都只能是 http/https，阻擋 javascript: 或 data: 攻擊
            ALLOWED_URI_REGEXP: /^https?:\/\//i
        });
        
        nameElement.href = item.website;
        nameElement.textContent = item.nickname;
        timeElement.dateTime = item.time;
        timeElement.title = formatCommentTime(item.time);
        timeElement.textContent = timeAgo(item.time);
        replyElement.textContent = "回覆";
        replyElement.addEventListener('click', () => {
            replyingTo = item.id;
            document.getElementById('comments-replying').hidden = false;
            document.getElementById('comments-replying-hint').textContent = `正在回覆 ${item.nickname}`;
        });
        replyElement.classList.add('comment-reply-btn');
        contentElement.innerHTML = cleanHtml;

        const repliesList = document.createElement('div');
        const replies = commentsJson.filter((child) => child.parent_id == item.id);
        replies.forEach(child => {
            const childNameElement = document.createElement('a');
            const childTimeElement = document.createElement('time');
            const childReplyElement = document.createElement('a');
            const childContentElement = document.createElement('div');

            // 1. 把留言轉為 HTML
            const dirtyHtml = marked.parse(child.content || "");

            // 2. 用 DOMPurify 淨化 HTML，只保留留言板適合的安全標籤
            const cleanHtml = DOMPurify.sanitize(dirtyHtml, {
                ALLOWED_TAGS: [
                    "p", "br", "strong", "em", "del", "code", "pre",
                    "blockquote", "ul", "ol", "li", "a",
                    "img" // 1. 允許圖片標籤
                ],
                ALLOWED_ATTR: [
                    "href", "title",
                    "src", "alt" // 2. 允許圖片來源與替代文字
                ],
                // 確保 a 的 href 與 img 的 src 都只能是 http/https，阻擋 javascript: 或 data: 攻擊
                ALLOWED_URI_REGEXP: /^https?:\/\//i
            });
            
            childNameElement.href = child.website;
            childNameElement.textContent = child.nickname;
            childTimeElement.dateTime = child.time;
            childTimeElement.title = formatCommentTime(child.time);
            childTimeElement.textContent = timeAgo(child.time);
            childReplyElement.textContent = "回覆";
            childReplyElement.classList.add('comment-reply-btn');
            childReplyElement.addEventListener('click', () => {
                replyingTo = child.id;
                document.getElementById('comments-replying').hidden = false;
                document.getElementById('comments-replying-hint').textContent = `正在回覆 ${item.nickname}`;
                commentsContent.textContent = `@${child.nickname}`;
            });
            childContentElement.innerHTML = cleanHtml;

            const childCommentHeader = document.createElement('header');
            childCommentHeader.classList.add('comment-headers');
            childCommentHeader.appendChild(childNameElement);
            childCommentHeader.appendChild(childTimeElement);
            childCommentHeader.appendChild(childReplyElement);

            const replyBlock = document.createElement('div');
            replyBlock.classList.add('reply-blocks');
            replyBlock.appendChild(childCommentHeader);
            replyBlock.appendChild(childContentElement);
            repliesList.appendChild(replyBlock);
        })

        const commentHeader = document.createElement('header');
        commentHeader.classList.add('comment-headers');
        commentHeader.appendChild(nameElement);
        commentHeader.appendChild(timeElement);
        commentHeader.appendChild(replyElement);

        const commentBlock = document.createElement('div');
        commentBlock.classList.add('comment-blocks');
        commentBlock.appendChild(commentHeader);
        commentBlock.appendChild(contentElement);
        commentBlock.appendChild(repliesList);
        commentsList.appendChild(commentBlock);
    });
}

submitButton.addEventListener('click', async function(e) {
    /*
    const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
        nickname,
        email,
        website,
        content,
        slug,
        parent_id: currentParentId,
        auth_token: authToken
    }),
    });
    */

    if (nameInput.value.trim() === '' || commentsContent.value.trim() === '') {
        alert("請輸入暱稱跟內容再送出喔！");
        return;
    }

    const nickname = nameInput.value;
    const email = emailInput.value.trim();
    const website = siteInput.value.trim();
    const content = commentsContent.value;
    const slug = window.location.pathname;
    const auth_token = passwordInput.value;
    submitButton.disabled = true;
    try {
        const res = await fetch(WORKER_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nickname,
                email,
                website,
                content,
                slug,
                parent_id: replyingTo ?? null,
                auth_token
            }),
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            alert(err.error);
        }
    }
    catch (err) {
        alert("報了個錯，ㄏㄏ（DevTools 會寫理由）");
        throw err;
    }
    finally {
        submitButton.disabled = false;
    }
    loadComments();
});

loadComments();
