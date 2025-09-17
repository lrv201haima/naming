// 中文取名神器 - 核心算法
class ChineseNamingTool {
    constructor() {
        this.initializeData();
        this.bindEvents();
        this.currentStep = 0;
        this.stepTexts = [
            '分析五行属性',
            '匹配字库典故',
            '计算名字评分',
            '生成推荐结果'
        ];
    }

    // 初始化数据
    initializeData() {
        // 常用姓氏数据
        this.commonSurnames = [
            '王', '李', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴',
            '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗'
        ];

        // 五行属性字库
        this.fiveElements = {
            '金': {
                chars: ['锦', '钰', '铭', '鑫', '瑞', '钟', '铃', '银', '钢', '锋', '刚', '利', '剑', '钊', '钧'],
                meaning: '坚强、刚毅、果断'
            },
            '木': {
                chars: ['林', '森', '柏', '松', '梅', '桂', '荣', '华', '茂', '芳', '芬', '莲', '蓝', '竹', '杨'],
                meaning: '生机、活力、成长'
            },
            '水': {
                chars: ['江', '河', '海', '波', '浪', '涛', '润', '泽', '清', '洁', '淼', '洋', '沁', '汇', '霖'],
                meaning: '智慧、灵动、包容'
            },
            '火': {
                chars: ['炎', '焰', '烨', '辉', '明', '亮', '光', '灿', '晖', '晨', '昊', '阳', '旭', '曦', '炫'],
                meaning: '热情、光明、积极'
            },
            '土': {
                chars: ['土', '坤', '培', '城', '坚', '均', '坦', '垒', '境', '塘', '墨', '坡', '地', '圳', '埔'],
                meaning: '稳重、踏实、包容'
            }
        };

        // 诗词取名字库
        this.poetryChars = {
            male: {
                chars: ['轩', '宇', '昊', '博', '晨', '俊', '豪', '志', '文', '武', '智', '勇', '成', '达', '远'],
                sources: ['气宇轩昂', '博古通今', '志在四方', '成竹在胸', '文韬武略']
            },
            female: {
                chars: ['雨', '雪', '月', '花', '春', '夏', '秋', '冬', '美', '丽', '娴', '静', '雅', '琴', '诗'],
                sources: ['窈窕淑女', '秀外慧中', '琴棋书画', '诗书礼仪', '兰心蕙质']
            },
            neutral: {
                chars: ['安', '宁', '和', '平', '乐', '欣', '悦', '康', '健', '福', '寿', '吉', '祥', '瑞', '祺'],
                sources: ['安居乐业', '和谐美满', '欣欣向荣', '康健平安', '吉祥如意']
            }
        };

        // 寓意吉祥字库
        this.meaningfulChars = {
            health: ['康', '健', '强', '壮', '泰', '安'],
            wisdom: ['智', '慧', '聪', '明', '睿', '哲'],
            success: ['成', '功', '达', '胜', '优', '杰'],
            beauty: ['美', '丽', '雅', '秀', '娴', '静'],
            nature: ['山', '水', '云', '天', '星', '月'],
            virtue: ['德', '善', '仁', '义', '礼', '信']
        };

        // 现代流行字库
        this.modernChars = {
            trendy: ['涵', '轩', '浩', '宇', '梓', '子', '一', '艺', '可', '欣'],
            unique: ['琦', '瑞', '泽', '承', '宸', '昱', '煜', '晟', '恺', '颖'],
            elegant: ['雅', '静', '娴', '淑', '慧', '颜', '姿', '容', '婷', '妍']
        };

        // 笔画数据
        this.strokeCount = {
            '一': 1, '丁': 2, '七': 2, '万': 3, '三': 3, '上': 3, '下': 3,
            '不': 4, '中': 4, '丹': 4, '为': 4, '主': 5, '乐': 5, '书': 4,
            // ... 这里应该有完整的汉字笔画数据库
        };
    }

    // 绑定事件
    bindEvents() {
        const form = document.getElementById('namingForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.startNaming();
            });
        }
    }

    // 开始取名流程
    async startNaming() {
        const formData = this.getFormData();
        if (!this.validateForm(formData)) {
            return;
        }

        this.showLoading();

        try {
            // 模拟处理时间
            await this.processNaming(formData);
            const names = await this.generateNames(formData);
            this.showResults(names);
        } catch (error) {
            console.error('取名过程出错:', error);
            alert('取名过程中出现错误，请稍后重试');
        }
    }

    // 获取表单数据
    getFormData() {
        return {
            surname: document.getElementById('surname').value.trim(),
            gender: document.getElementById('gender').value,
            birthDate: document.getElementById('birthDate').value,
            birthTime: document.getElementById('birthTime').value,
            requirements: document.getElementById('requirements').value.trim(),
            modes: Array.from(document.querySelectorAll('input[name="modes"]:checked'))
                .map(cb => cb.value)
        };
    }

    // 验证表单
    validateForm(data) {
        if (!data.surname) {
            alert('请输入姓氏');
            return false;
        }
        if (!data.gender) {
            alert('请选择性别');
            return false;
        }
        if (data.modes.length === 0) {
            alert('请至少选择一种取名方式');
            return false;
        }
        return true;
    }

    // 显示加载状态
    showLoading() {
        document.getElementById('loadingSection').style.display = 'block';
        document.getElementById('resultsSection').style.display = 'none';

        // 滚动到加载区域
        document.getElementById('loadingSection').scrollIntoView({
            behavior: 'smooth'
        });
    }

    // 处理取名过程（模拟步骤）
    async processNaming(formData) {
        const steps = document.querySelectorAll('.step');

        for (let i = 0; i < steps.length; i++) {
            // 重置所有步骤状态
            steps.forEach(step => step.classList.remove('active'));

            // 激活当前步骤
            steps[i].classList.add('active');

            // 等待一段时间模拟处理
            await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
        }
    }

    // 生成名字
    async generateNames(formData) {
        const names = [];
        const { surname, gender, modes, requirements } = formData;

        // 根据选择的模式生成名字
        for (const mode of modes) {
            const modeNames = this.generateNamesByMode(surname, gender, mode, requirements);
            names.push(...modeNames);
        }

        // 去重并限制数量
        const uniqueNames = [...new Set(names.map(n => n.fullName))]
            .slice(0, 6)
            .map(fullName => names.find(n => n.fullName === fullName));

        // 计算评分和详细信息
        return uniqueNames.map(name => ({
            ...name,
            score: this.calculateScore(name),
            details: this.generateNameDetails(name)
        }));
    }

    // 按模式生成名字
    generateNamesByMode(surname, gender, mode, requirements) {
        const names = [];

        switch (mode) {
            case 'traditional':
                names.push(...this.generateTraditionalNames(surname, gender));
                break;
            case 'poetry':
                names.push(...this.generatePoetryNames(surname, gender));
                break;
            case 'meaning':
                names.push(...this.generateMeaningfulNames(surname, gender, requirements));
                break;
            case 'modern':
                names.push(...this.generateModernNames(surname, gender));
                break;
        }

        return names;
    }

    // 传统五行取名
    generateTraditionalNames(surname, gender) {
        const names = [];
        const elements = Object.keys(this.fiveElements);

        // 随机选择五行元素
        const selectedElements = this.shuffleArray([...elements]).slice(0, 2);

        for (const element of selectedElements) {
            const chars = this.fiveElements[element].chars;
            const firstName = this.getRandomChars(chars, 1);
            const secondName = gender === 'female' ?
                this.getRandomChars(['儿', '娜', '妍', '婷', '雅'], 1) :
                this.getRandomChars(['轩', '宇', '博', '文', '武'], 1);

            names.push({
                fullName: surname + firstName + secondName,
                firstName: firstName + secondName,
                mode: 'traditional',
                element: element,
                meaning: `${this.fiveElements[element].meaning}，寓意吉祥`
            });
        }

        return names;
    }

    // 诗词典故取名
    generatePoetryNames(surname, gender) {
        const names = [];
        const genderKey = gender === 'female' ? 'female' : gender === 'male' ? 'male' : 'neutral';
        const poetryData = this.poetryChars[genderKey];

        for (let i = 0; i < 2; i++) {
            const chars = this.getRandomChars(poetryData.chars, 2);
            const source = poetryData.sources[Math.floor(Math.random() * poetryData.sources.length)];

            names.push({
                fullName: surname + chars,
                firstName: chars,
                mode: 'poetry',
                meaning: `取自"${source}"，富有诗意`
            });
        }

        return names;
    }

    // 寓意取名
    generateMeaningfulNames(surname, gender, requirements) {
        const names = [];
        const categories = Object.keys(this.meaningfulChars);

        // 根据要求选择合适的寓意类别
        let selectedCategories = categories;
        if (requirements.includes('健康')) {
            selectedCategories = ['health', 'virtue'];
        } else if (requirements.includes('聪明') || requirements.includes('智慧')) {
            selectedCategories = ['wisdom', 'success'];
        } else if (requirements.includes('美丽') || requirements.includes('漂亮')) {
            selectedCategories = ['beauty', 'nature'];
        }

        for (let i = 0; i < 2; i++) {
            const category = selectedCategories[Math.floor(Math.random() * selectedCategories.length)];
            const chars = this.getRandomChars(this.meaningfulChars[category], 2);

            names.push({
                fullName: surname + chars,
                firstName: chars,
                mode: 'meaning',
                category: category,
                meaning: `寓意${this.getCategoryMeaning(category)}`
            });
        }

        return names;
    }

    // 现代时尚取名
    generateModernNames(surname, gender) {
        const names = [];
        const categories = Object.keys(this.modernChars);

        for (const category of categories.slice(0, 2)) {
            const chars = this.getRandomChars(this.modernChars[category], 2);

            names.push({
                fullName: surname + chars,
                firstName: chars,
                mode: 'modern',
                meaning: `现代${category === 'trendy' ? '时尚' : category === 'unique' ? '独特' : '优雅'}风格`
            });
        }

        return names;
    }

    // 计算名字评分
    calculateScore(name) {
        let score = 70; // 基础分

        // 笔画评分 (20分)
        const strokeScore = this.calculateStrokeScore(name.fullName);
        score += strokeScore * 0.2;

        // 音韵评分 (10分)
        const phoneticScore = this.calculatePhoneticScore(name.fullName);
        score += phoneticScore * 0.1;

        // 寓意评分 (10分)
        const meaningScore = name.meaning ? 8 : 5;
        score += meaningScore;

        return Math.min(100, Math.round(score));
    }

    // 计算笔画评分
    calculateStrokeScore(fullName) {
        // 简化的笔画计算
        const totalStrokes = fullName.split('').reduce((sum, char) => {
            return sum + (this.strokeCount[char] || this.estimateStrokes(char));
        }, 0);

        // 根据总笔画数评分
        if (totalStrokes >= 15 && totalStrokes <= 25) {
            return 9;
        } else if (totalStrokes >= 12 && totalStrokes <= 30) {
            return 7;
        } else {
            return 5;
        }
    }

    // 估算汉字笔画数
    estimateStrokes(char) {
        // 简单的笔画估算规则
        const complexity = char.charCodeAt(0);
        if (complexity < 0x5000) return 8;
        if (complexity < 0x7000) return 12;
        if (complexity < 0x8000) return 15;
        return 10;
    }

    // 计算音韵评分
    calculatePhoneticScore(fullName) {
        // 简化的音韵评分
        return Math.floor(Math.random() * 3) + 7;
    }

    // 生成名字详细信息
    generateNameDetails(name) {
        const details = [];

        if (name.element) {
            details.push(`五行${name.element}`);
        }

        if (name.mode === 'poetry') {
            details.push('诗词出处');
        }

        if (name.mode === 'modern') {
            details.push('现代时尚');
        }

        details.push(`${name.firstName.length}字名`);

        return details;
    }

    // 获取类别含义
    getCategoryMeaning(category) {
        const meanings = {
            health: '健康平安',
            wisdom: '聪明智慧',
            success: '事业成功',
            beauty: '美丽动人',
            nature: '自然和谐',
            virtue: '品德高尚'
        };
        return meanings[category] || '吉祥如意';
    }

    // 工具方法：随机获取字符
    getRandomChars(charArray, count) {
        const shuffled = this.shuffleArray([...charArray]);
        return shuffled.slice(0, count).join('');
    }

    // 工具方法：数组打乱
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // 显示结果
    showResults(names) {
        document.getElementById('loadingSection').style.display = 'none';
        document.getElementById('resultsSection').style.display = 'block';

        const container = document.getElementById('resultsContainer');
        container.innerHTML = '';

        names.forEach(name => {
            const nameCard = this.createNameCard(name);
            container.appendChild(nameCard);
        });

        // 滚动到结果区域
        document.getElementById('resultsSection').scrollIntoView({
            behavior: 'smooth'
        });
    }

    // 创建名字卡片
    createNameCard(name) {
        const card = document.createElement('div');
        card.className = 'name-card';

        card.innerHTML = `
            <div class="name-display">${name.fullName}</div>
            <div class="name-score">
                <span>⭐</span>
                <span>${name.score}分</span>
            </div>
            <div class="name-meaning">${name.meaning}</div>
            <div class="name-details">
                ${name.details.map(detail => `<span class="detail-tag">${detail}</span>`).join('')}
            </div>
        `;

        return card;
    }
}

// 全局函数
function generateMore() {
    const tool = window.namingTool;
    if (tool) {
        tool.startNaming();
    }
}

function contactExpert() {
    const contactSection = document.querySelector('.contact-section');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 显示联系提示
    alert('请联系我们的专家团队，为您提供更专业的取名服务！\n微信: naming-expert\n电话: 400-123-4567');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    window.namingTool = new ChineseNamingTool();

    // 添加一些交互效果
    addInteractiveEffects();
});

// 添加交互效果
function addInteractiveEffects() {
    // 表单输入焦点效果
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });

    // 服务卡片悬停效果
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}