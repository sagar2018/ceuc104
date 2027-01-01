// CEUC104 - Main JavaScript
// Navigation, Interactivity, and Utilities

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeCodeBlocks();
    setActiveNavLink();
    initializeScrollToTop();
});

/**
 * Initialize Navigation
 */
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when link is clicked
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInside = hamburger.contains(event.target) || navMenu.contains(event.target);
            if (!isClickInside && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

/**
 * Set Active Navigation Link
 */
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Initialize Code Blocks with Copy Functionality
 */
function initializeCodeBlocks() {
    const codeBlocks = document.querySelectorAll('.code-block');

    codeBlocks.forEach((block, index) => {
        // Add copy button
        const copyBtn = document.createElement('button');
        copyBtn.className = 'code-copy-btn';
        copyBtn.textContent = 'Copy Code';
        copyBtn.setAttribute('aria-label', 'Copy code');
        copyBtn.setAttribute('type', 'button');

        block.style.position = 'relative';
        block.appendChild(copyBtn);

        // Copy functionality
        copyBtn.addEventListener('click', function() {
            const code = block.textContent.replace('Copy Code', '').trim();
            navigator.clipboard.writeText(code).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = 'Copied!';
                copyBtn.style.backgroundColor = 'var(--success-color)';
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                    copyBtn.style.backgroundColor = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy:', err);
                copyBtn.textContent = 'Copy Failed';
                setTimeout(() => {
                    copyBtn.textContent = 'Copy Code';
                }, 2000);
            });
        });
    });
}

/**
 * Initialize Scroll to Top Button
 */
function initializeScrollToTop() {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.id = 'scroll-to-top';
    scrollTopBtn.textContent = '↑';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    scrollTopBtn.setAttribute('type', 'button');
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        display: none;
        width: 3rem;
        height: 3rem;
        background-color: var(--secondary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.5rem;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: var(--shadow-lg);
    `;

    document.body.appendChild(scrollTopBtn);

    // Show/hide button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    // Scroll to top
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effects
    scrollTopBtn.addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.1)';
    });

    scrollTopBtn.addEventListener('mouseout', function() {
        this.style.transform = 'scale(1)';
    });
}

/**
 * Table of Contents Generator
 */
function generateTableOfContents(contentSelector, tocSelector) {
    const content = document.querySelector(contentSelector);
    const tocContainer = document.querySelector(tocSelector);

    if (!content || !tocContainer) return;

    const headings = content.querySelectorAll('h2, h3');
    const tocList = document.createElement('ul');

    headings.forEach((heading, index) => {
        const id = heading.id || `heading-${index}`;
        heading.id = id;

        const level = heading.tagName === 'H2' ? 1 : 2;
        const li = document.createElement('li');
        li.style.marginLeft = level > 1 ? '1.5rem' : '0';

        const link = document.createElement('a');
        link.href = `#${id}`;
        link.textContent = heading.textContent;

        li.appendChild(link);
        tocList.appendChild(li);
    });

    tocContainer.appendChild(tocList);
}

/**
 * Search Functionality
 */
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    if (!searchInput) return;

    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase().trim();

        if (query.length === 0) {
            if (searchResults) {
                searchResults.innerHTML = '';
            }
            return;
        }

        // Placeholder for search implementation
        // In a real scenario, this would search through indexed content
        performSearch(query);
    });
}

function performSearch(query) {
    // This would be replaced with actual search logic
    console.log('Searching for:', query);
}

/**
 * Filter Tables
 */
function initializeTableFilter(inputSelector, tableSelector) {
    const input = document.querySelector(inputSelector);
    const table = document.querySelector(tableSelector);

    if (!input || !table) return;

    input.addEventListener('keyup', function() {
        const filter = this.value.toUpperCase();
        const rows = table.querySelectorAll('tbody tr');

        rows.forEach(row => {
            const text = row.textContent.toUpperCase();
            if (text.includes(filter)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

/**
 * Tabs Component
 */
class Tabs {
    constructor(tabsContainer) {
        this.container = tabsContainer;
        this.tabButtons = this.container.querySelectorAll('[data-tab]');
        this.tabPanes = this.container.querySelectorAll('[data-pane]');

        this.init();
    }

    init() {
        this.tabButtons.forEach(button => {
            button.addEventListener('click', (e) => this.selectTab(e.target));
        });

        // Show first tab by default
        if (this.tabButtons.length > 0) {
            this.selectTab(this.tabButtons[0]);
        }
    }

    selectTab(button) {
        const tabName = button.getAttribute('data-tab');

        // Hide all panes
        this.tabPanes.forEach(pane => pane.style.display = 'none');

        // Remove active from all buttons
        this.tabButtons.forEach(btn => btn.classList.remove('active'));

        // Show selected pane
        const pane = this.container.querySelector(`[data-pane="${tabName}"]`);
        if (pane) {
            pane.style.display = 'block';
        }

        // Add active to button
        button.classList.add('active');
    }
}

function initializeTabs() {
    const tabsContainers = document.querySelectorAll('[role="tablist"]');
    tabsContainers.forEach(container => {
        new Tabs(container);
    });
}

/**
 * Accordion Component
 */
class Accordion {
    constructor(container) {
        this.container = container;
        this.items = this.container.querySelectorAll('.accordion-item');

        this.init();
    }

    init() {
        this.items.forEach(item => {
            const header = item.querySelector('.accordion-header');
            if (header) {
                header.addEventListener('click', () => this.toggleItem(item));
            }
        });
    }

    toggleItem(item) {
        const isActive = item.classList.contains('active');

        // Close all items
        this.items.forEach(i => {
            i.classList.remove('active');
            const content = i.querySelector('.accordion-content');
            if (content) {
                content.style.display = 'none';
            }
        });

        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
            const content = item.querySelector('.accordion-content');
            if (content) {
                content.style.display = 'block';
            }
        }
    }
}

function initializeAccordions() {
    const accordions = document.querySelectorAll('.accordion');
    accordions.forEach(accordion => {
        new Accordion(accordion);
    });
}

/**
 * Local Storage Utilities
 */
const StorageManager = {
    set: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('LocalStorage error:', e);
            return false;
        }
    },

    get: function(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('LocalStorage error:', e);
            return null;
        }
    },

    remove: function(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('LocalStorage error:', e);
            return false;
        }
    },

    clear: function() {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('LocalStorage error:', e);
            return false;
        }
    }
};

/**
 * Page Performance Utilities
 */
function logPageMetrics() {
    if (window.performance && window.performance.timing) {
        const timing = window.performance.timing;
        const pageLoadTime = timing.loadEventEnd - timing.navigationStart;
        console.log('Page Load Time:', pageLoadTime, 'ms');
    }
}

/**
 * Initialize All Components
 */
function initializeAll() {
    initializeNavigation();
    initializeCodeBlocks();
    setActiveNavLink();
    initializeScrollToTop();
    initializeTabs();
    initializeAccordions();
    logPageMetrics();
}

// Run on page load if not already running
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAll);
} else {
    initializeAll();
}
