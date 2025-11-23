// Configuração principal do site
class RedacaoApp {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 6;
        this.userProgress = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadUserProgress();
        this.setupScrollEffects();
    }

    setupEventListeners() {
        // Botão CTA
        document.getElementById('start-learning').addEventListener('click', () => {
            this.scrollToSection('progress-container');
        });

        // Navegação suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    this.scrollToElement(target);
                }
            });
        });

        // Salvar progresso ao sair
        window.addEventListener('beforeunload', () => {
            this.saveUserProgress();
        });
    }

    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        this.scrollToElement(element);
    }

    scrollToElement(element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    setupScrollEffects() {
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = 'var(--shadow)';
            }
        });
    }

    saveUserProgress() {
        localStorage.setItem('redacaoUserProgress', JSON.stringify(this.userProgress));
    }

    loadUserProgress() {
        const saved = localStorage.getItem('redacaoUserProgress');
        if (saved) {
            this.userProgress = JSON.parse(saved);
        }
    }

    updateProgress(step, data) {
        this.userProgress[`step_${step}`] = {
            completed: true,
            timestamp: new Date().toISOString(),
            data: data
        };
        this.saveUserProgress();
    }
}

// Inicializar aplicação quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.redacaoApp = new RedacaoApp();
});

// Utilitários
const Utils = {
    formatarTexto(texto) {
        return texto
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
    },

    contarPalavras(texto) {
        return texto.trim().split(/\s+/).filter(word => word.length > 0).length;
    },

    validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};