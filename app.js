// AI视频生成工具 - 交互逻辑

document.addEventListener('DOMContentLoaded', function() {
    // 元素引用
    const tryDemoBtn = document.getElementById('tryDemo');
    const viewTemplatesBtn = document.getElementById('viewTemplates');
    const sceneSelect = document.getElementById('scene');
    const textInput = document.getElementById('text');
    const generateBtn = document.getElementById('generateBtn');
    const loadingElement = document.getElementById('loading');
    const outputPlaceholder = document.querySelector('.output-placeholder');

    // 演示按钮点击事件
    tryDemoBtn.addEventListener('click', function() {
        // 设置演示数据
        sceneSelect.value = 'ecommerce';
        textInput.value = '全新智能手表，续航7天，支持血氧检测、心率监测、睡眠分析。IP68防水，1.5英寸AMOLED屏幕，限时优惠仅需599元！';
        
        // 滚动到演示区域
        document.querySelector('.demo').scrollIntoView({ behavior: 'smooth' });
        
        // 显示提示
        showNotification('已加载演示数据，请点击"生成视频"按钮');
    });

    // 浏览模板按钮
    viewTemplatesBtn.addEventListener('click', function() {
        showNotification('模板库功能开发中，即将上线！');
    });

    // 生成视频按钮
    generateBtn.addEventListener('click', function() {
        const scene = sceneSelect.value;
        const text = textInput.value.trim();
        
        // 验证输入
        if (!text) {
            showNotification('请输入文案内容', 'error');
            return;
        }
        
        if (text.length < 10) {
            showNotification('文案太短，请至少输入10个字符', 'error');
            return;
        }
        
        // 显示加载状态
        loadingElement.style.display = 'block';
        outputPlaceholder.innerHTML = '';
        
        // 模拟AI生成过程（实际开发中将调用API）
        setTimeout(() => {
            // 隐藏加载
            loadingElement.style.display = 'none';
            
            // 显示模拟结果
            const sceneNames = {
                'ecommerce': '电商产品视频',
                'education': '教育讲解视频',
                'local': '本地商家宣传'
            };
            
            const videoInfo = {
                title: `${sceneNames[scene]} - 已生成`,
                duration: '00:45',
                resolution: '1080x1920',
                size: '15.2 MB',
                platform: '抖音/快手/小红书'
            };
            
            // 创建结果展示
            const resultHTML = `
                <div class="video-result">
                    <i class="fas fa-check-circle" style="color:#2dce89; font-size:3rem; margin-bottom:15px;"></i>
                    <h3 style="margin-bottom:10px; color:#fff;">视频生成成功！</h3>
                    <div class="video-details">
                        <p><strong>场景:</strong> ${sceneNames[scene]}</p>
                        <p><strong>时长:</strong> ${videoInfo.duration}</p>
                        <p><strong>分辨率:</strong> ${videoInfo.resolution}</p>
                        <p><strong>文件大小:</strong> ${videoInfo.size}</p>
                        <p><strong>适配平台:</strong> ${videoInfo.platform}</p>
                    </div>
                    <div class="result-actions" style="margin-top:20px; display:flex; gap:10px; justify-content:center;">
                        <button class="btn primary" id="downloadBtn" style="padding:8px 16px; font-size:0.9rem;">
                            <i class="fas fa-download"></i> 下载视频
                        </button>
                        <button class="btn secondary" id="shareBtn" style="padding:8px 16px; font-size:0.9rem;">
                            <i class="fas fa-share-alt"></i> 分享
                        </button>
                    </div>
                </div>
            `;
            
            outputPlaceholder.innerHTML = resultHTML;
            
            // 为结果按钮添加事件
            document.getElementById('downloadBtn')?.addEventListener('click', function() {
                showNotification('视频下载功能开发中，即将上线！');
            });
            
            document.getElementById('shareBtn')?.addEventListener('click', function() {
                showNotification('分享功能开发中，即将上线！');
            });
            
            // 显示成功通知
            showNotification('视频生成成功！耗时45秒', 'success');
            
            // 记录生成历史
            addToHistory(scene, text);
        }, 3000); // 模拟3秒生成时间
    });

    // 场景选择变化时更新示例文案
    sceneSelect.addEventListener('change', function() {
        const examples = {
            'ecommerce': '全新智能手表，续航7天，支持血氧检测、心率监测、睡眠分析。IP68防水，1.5英寸AMOLED屏幕，限时优惠仅需599元！',
            'education': '今天我们来学习Python中的列表推导式。列表推导式是一种简洁创建列表的方法，语法为：[表达式 for 变量 in 可迭代对象 if 条件]。',
            'local': '欢迎大家来到「悦来咖啡馆」！我们提供精品手冲咖啡、美味甜点，环境舒适，适合工作学习。本周新品：桂花拿铁，第二杯半价！'
        };
        
        if (!textInput.value || textInput.value === examples[sceneSelect.previousValue]) {
            textInput.value = examples[this.value];
        }
        
        sceneSelect.previousValue = this.value;
    });

    // 初始化示例文案
    sceneSelect.previousValue = sceneSelect.value;
    sceneSelect.dispatchEvent(new Event('change'));

    // 显示通知函数
    function showNotification(message, type = 'info') {
        // 移除现有通知
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // 创建新通知
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'error' ? 'exclamation-circle' : type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // 样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? 'rgba(231, 76, 60, 0.9)' : type === 'success' ? 'rgba(46, 204, 113, 0.9)' : 'rgba(52, 152, 219, 0.9)'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            max-width: 400px;
            z-index: 1000;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease-out;
        `;
        
        const notificationContent = notification.querySelector('.notification-content');
        notificationContent.style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            opacity: 0.7;
            transition: opacity 0.2s;
        `;
        
        closeBtn.addEventListener('mouseenter', () => {
            closeBtn.style.opacity = '1';
        });
        
        closeBtn.addEventListener('mouseleave', () => {
            closeBtn.style.opacity = '0.7';
        });
        
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        });
        
        // 添加CSS动画
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // 5秒后自动消失
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease-out';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // 添加生成历史记录
    function addToHistory(scene, text) {
        // 实际开发中会保存到localStorage或后端
        console.log('生成历史:', { scene, text, timestamp: new Date().toISOString() });
    }

    // 初始化一些交互效果
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.card-icon');
            icon.style.transform = 'scale(1.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.card-icon');
            icon.style.transform = 'scale(1)';
        });
    });

    // 显示欢迎消息
    setTimeout(() => {
        showNotification('欢迎使用AI视频生成工具！点击"尝试演示"快速体验');
    }, 1000);
});