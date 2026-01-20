/**
 * Projects Data Module
 * Centralized data structure for all projects
 */

const projectsData = [
    {
        id: 1,
        title: 'AI-Powered Content Generator',
        description: '대규모 언어 모델을 활용한 자동 컨텐츠 생성 플랫폼. 마케팅 팀의 생산성을 300% 향상시켰습니다.',
        image: 'assets/projects/ai-content.jpg',
        tags: ['LLM', 'Python', 'API'],
        categories: ['ai', 'planning'],
        demoUrl: 'https://demo.example.com/ai-content',
        codeUrl: 'https://github.com/seoseong/ai-content-gen',
        featured: true
    },
    {
        id: 2,
        title: 'Data Analytics Dashboard',
        description: 'Real-time 데이터 분석 및 시각화 대시보드. 임원진의 의사결정 속도를 30% 단축했습니다.',
        image: 'assets/projects/analytics.jpg',
        tags: ['React', 'Python', 'PostgreSQL'],
        categories: ['web', 'ai'],
        demoUrl: 'https://demo.example.com/analytics',
        codeUrl: 'https://github.com/seoseong/analytics-dashboard',
        featured: true
    },
    {
        id: 3,
        title: 'ML Pipeline Automation',
        description: '머신러닝 모델 개발 및 배포 자동화 플랫폼. 모델 출시 시간을 80% 단축했습니다.',
        image: 'assets/projects/ml-pipeline.jpg',
        tags: ['Docker', 'Kubernetes', 'TensorFlow'],
        categories: ['ai', 'planning'],
        demoUrl: 'https://demo.example.com/ml-pipeline',
        codeUrl: 'https://github.com/seoseong/ml-pipeline',
        featured: true
    },
    {
        id: 4,
        title: 'Customer AI Assistant',
        description: '고객 지원 자동화 AI 챗봇. 상담 시간 및 비용을 50% 절감했습니다.',
        image: 'assets/projects/chat-ai.jpg',
        tags: ['GPT-4', 'Node.js', 'MongoDB'],
        categories: ['ai', 'web'],
        demoUrl: 'https://demo.example.com/ai-assistant',
        codeUrl: 'https://github.com/seoseong/customer-ai',
        featured: false
    },
    {
        id: 5,
        title: 'AI Strategy Planning Tool',
        description: 'AI 도입 전략 수립 및 로드맵 자동 생성 도구. 20개 이상의 기업에서 사용 중입니다.',
        image: 'assets/projects/strategy.jpg',
        tags: ['AI Planning', 'React', 'GPT-4'],
        categories: ['planning', 'web'],
        demoUrl: 'https://demo.example.com/strategy',
        codeUrl: 'https://github.com/seoseong/ai-strategy',
        featured: false
    },
    {
        id: 6,
        title: 'Team Knowledge Base',
        description: '팀 내 AI 학습 자료 및 최적 사례 공유 플랫폼. 팀 역량 강화에 기여했습니다.',
        image: 'assets/projects/knowledge.jpg',
        tags: ['NextJS', 'RAG', 'PostgreSQL'],
        categories: ['web', 'ai'],
        demoUrl: 'https://demo.example.com/knowledge',
        codeUrl: 'https://github.com/seoseong/knowledge-base',
        featured: false
    }
];

/**
 * Get all available categories from projects
 */
function getAllCategories() {
    const categoriesSet = new Set();
    projectsData.forEach(project => {
        project.categories.forEach(cat => categoriesSet.add(cat));
    });
    return Array.from(categoriesSet);
}

/**
 * Get featured projects
 */
function getFeaturedProjects() {
    return projectsData.filter(project => project.featured);
}

/**
 * Filter projects by category
 */
function filterProjectsByCategory(category) {
    if (category === 'all') {
        return projectsData;
    }
    return projectsData.filter(project =>
        project.categories.includes(category)
    );
}