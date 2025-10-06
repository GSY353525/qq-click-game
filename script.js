// Firebase配置
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// 初始化Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// 游戏状态
let score = 0;
let bestScore = 0;
let leaderboard = [];
let userId = null;

// DOM 元素
const square = document.getElementById('clickable-square');
const scoreDisplay = document.getElementById('score');
const bestScoreDisplay = document.getElementById('best-score');
const resetBtn = document.getElementById('reset-btn');
const saveBtn = document.getElementById('save-btn');
const leaderboardList = document.getElementById('leaderboard-list');

// 初始化游戏
function initGame() {
    // 获取或创建用户ID
    getUserId();
    
    // 从云端加载数据
    loadData();
    
    // 绑定点击事件
    square.addEventListener('click', handleClick);
    resetBtn.addEventListener('click', resetScore);
    saveBtn.addEventListener('click', saveScore);
    
    // 更新显示
    updateDisplay();
    
    // 显示Firebase配置提示
    showFirebaseConfigNote();
}

// 获取或创建用户ID
function getUserId() {
    userId = localStorage.getItem('userId');
    if (!userId) {
        userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('userId', userId);
    }
}

// 处理点击事件
function handleClick() {
    score++;
    updateDisplay();
    
    // 添加点击动画效果
    square.style.backgroundColor = '#8BC34A';
    setTimeout(() => {
        square.style.backgroundColor = '#4CAF50';
    }, 100);
    
    // 更新最佳分数
    if (score > bestScore) {
        bestScore = score;
        bestScoreDisplay.textContent = bestScore;
        saveBestScore();
    }
}

// 重置分数
function resetScore() {
    score = 0;
    updateDisplay();
}

// 保存分数到排行榜
function saveScore() {
    if (score > 0) {
        const playerName = prompt('请输入您的名字:', '玩家');
        if (playerName) {
            // 保存到云端
            saveScoreToCloud(playerName, score);
            
            // 重置当前分数
            resetScore();
        }
    } else {
        alert('请先获得分数再保存！');
    }
}

// 保存分数到云端
async function saveScoreToCloud(playerName, score) {
    try {
        // 添加到Firestore
        await db.collection('scores').add({
            name: playerName,
            score: score,
            userId: userId,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        // 重新加载排行榜
        await loadLeaderboard();
        
        alert('分数已保存到云端排行榜！');
    } catch (error) {
        console.error('保存分数失败:', error);
        alert('保存失败，请检查网络连接或Firebase配置。');
    }
}

// 从云端加载数据
async function loadData() {
    try {
        // 加载最佳分数
        await loadBestScore();
        
        // 加载排行榜
        await loadLeaderboard();
    } catch (error) {
        console.error('加载数据失败:', error);
        alert('加载失败，请检查网络连接或Firebase配置。');
        
        // 尝试使用本地存储作为备份
        fallbackToLocalStorage();
    }
}

// 加载最佳分数
async function loadBestScore() {
    try {
        const doc = await db.collection('users').doc(userId).get();
        if (doc.exists) {
            const data = doc.data();
            bestScore = data.bestScore || 0;
        }
    } catch (error) {
        console.error('加载最佳分数失败:', error);
    }
}

// 保存最佳分数
async function saveBestScore() {
    try {
        await db.collection('users').doc(userId).set({
            bestScore: bestScore,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
    } catch (error) {
        console.error('保存最佳分数失败:', error);
        // 保存到本地存储作为备份
        localStorage.setItem('bestScore', bestScore);
    }
}

// 加载排行榜
async function loadLeaderboard() {
    try {
        const querySnapshot = await db.collection('scores')
            .orderBy('score', 'desc')
            .limit(10)
            .get();
        
        leaderboard = [];
        querySnapshot.forEach(doc => {
            leaderboard.push({
                id: doc.id,
                name: doc.data().name,
                score: doc.data().score,
                timestamp: doc.data().timestamp
            });
        });
        
        updateLeaderboard();
    } catch (error) {
        console.error('加载排行榜失败:', error);
    }
}

// 回退到本地存储
function fallbackToLocalStorage() {
    // 加载最佳分数
    const savedBestScore = localStorage.getItem('bestScore');
    if (savedBestScore !== null) {
        bestScore = parseInt(savedBestScore);
    }
    
    // 加载排行榜
    const savedLeaderboard = localStorage.getItem('leaderboard');
    if (savedLeaderboard !== null) {
        leaderboard = JSON.parse(savedLeaderboard);
    }
}

// 更新分数显示
function updateDisplay() {
    scoreDisplay.textContent = score;
    bestScoreDisplay.textContent = bestScore;
    updateLeaderboard();
}

// 初始化Firebase配置提示
function showFirebaseConfigNote() {
    const note = document.createElement('div');
    note.style.position = 'fixed';
    note.style.bottom = '20px';
    note.style.left = '20px';
    note.style.right = '20px';
    note.style.backgroundColor = '#fff3cd';
    note.style.color = '#856404';
    note.style.padding = '15px';
    note.style.borderRadius = '5px';
    note.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    note.style.zIndex = '1000';
    note.style.fontSize = '14px';
    note.innerHTML = `
        <strong>注意：</strong>当前使用的是占位Firebase配置。要部署到实际环境，请：<br>
        1. 访问 <a href="https://console.firebase.google.com" target="_blank">Firebase控制台</a> 创建项目<br>
        2. 在Firestore中创建'scores'和'users'集合<br>
        3. 复制项目的配置信息替换script.js中的firebaseConfig<br>
        <button onclick="this.parentElement.remove()" style="margin-top:10px;background-color:#007bff;color:white;border:none;padding:5px 10px;border-radius:3px;cursor:pointer">关闭</button>
    `;
    document.body.appendChild(note);
}

// 更新排行榜显示
function updateLeaderboard() {
    leaderboardList.innerHTML = '';
    
    if (leaderboard.length === 0) {
        leaderboardList.innerHTML = '<p>暂无记录</p>';
        return;
    }
    
    leaderboard.forEach((entry, index) => {
        const item = document.createElement('div');
        item.className = 'leaderboard-item';
        
        // 设置前三名的特殊样式
        let rankClass = 'leaderboard-rank';
        if (index === 0) {
            rankClass += ' gold';
        } else if (index === 1) {
            rankClass += ' silver';
        } else if (index === 2) {
            rankClass += ' bronze';
        }
        
        item.innerHTML = `
            <span class="${rankClass}">${index + 1}</span>
            <span class="leaderboard-name">${entry.name}</span>
            <span class="leaderboard-score">${entry.score}</span>
        `;
        
        leaderboardList.appendChild(item);
    });
}

// 添加前三名的特殊CSS样式
const style = document.createElement('style');
style.textContent = `
    .leaderboard-rank.gold {
        color: #FFD700;
    }
    .leaderboard-rank.silver {
        color: #C0C0C0;
    }
    .leaderboard-rank.bronze {
        color: #CD7F32;
    }
    .leaderboard-name {
        flex: 1;
        text-align: left;
    }
`;
document.head.appendChild(style);

// 启动游戏
initGame();