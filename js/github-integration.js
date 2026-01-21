/**
 * GitHub Integration Module
 * Fetches and displays GitHub repositories and statistics
 */

class GitHubIntegration {
  constructor() {
    this.username = "yourusername"; // Replace with your GitHub username
    this.baseURL = "https://api.github.com";
    this.repositories = [];
    this.init();
  }

  init() {
    this.fetchRepositories();
    this.fetchUserStats();
  }

  async fetchRepositories() {
    try {
      const response = await fetch(
        `${this.baseURL}/users/${this.username}/repos?sort=updated&per_page=6`,
      );
      const data = await response.json();

      if (Array.isArray(data)) {
        this.repositories = data;
        this.displayRepositories();
      }
    } catch (error) {
      console.error("Error fetching repositories:", error);
      this.displayFallbackRepositories();
    }
  }

  async fetchUserStats() {
    try {
      const response = await fetch(`${this.baseURL}/users/${this.username}`);
      const data = await response.json();

      if (data) {
        this.updateUserStats(data);
      }
    } catch (error) {
      console.error("Error fetching user stats:", error);
      this.displayFallbackStats();
    }
  }

  displayRepositories() {
    const container = document.getElementById("repositories");
    if (!container) return;

    container.innerHTML = "";

    this.repositories.forEach((repo) => {
      const repoCard = this.createRepositoryCard(repo);
      container.appendChild(repoCard);
    });

    // Add "View More" button
    const viewMoreBtn = document.createElement("div");
    viewMoreBtn.className = "view-more-container";
    viewMoreBtn.innerHTML = `
            <a href="https://github.com/${this.username}" target="_blank" class="btn btn-primary view-more-btn">
                <i data-lucide="github"></i>
                View All Repositories
            </a>
        `;
    container.appendChild(viewMoreBtn);

    lucide.createIcons();
  }

  createRepositoryCard(repo) {
    const card = document.createElement("div");
    card.className = "repository-card";

    const languageColor = this.getLanguageColor(repo.language);
    const updatedDate = this.formatDate(repo.updated_at);
    const description = repo.description || "No description available";

    card.innerHTML = `
            <div class="repo-header">
                <h3 class="repo-name">
                    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                        <i data-lucide="book"></i>
                        ${repo.name}
                    </a>
                </h3>
                <div class="repo-stats">
                    <span class="repo-stat" title="Stars">
                        <i data-lucide="star"></i>
                        ${this.formatNumber(repo.stargazers_count)}
                    </span>
                    <span class="repo-stat" title="Forks">
                        <i data-lucide="git-fork"></i>
                        ${this.formatNumber(repo.forks_count)}
                    </span>
                </div>
            </div>
            
            <p class="repo-description">${description}</p>
            
            <div class="repo-meta">
                ${
                  repo.language
                    ? `
                    <span class="repo-language">
                        <span class="language-color" style="background-color: ${languageColor}"></span>
                        ${repo.language}
                    </span>
                `
                    : ""
                }
                <span class="repo-updated">Updated ${updatedDate}</span>
            </div>
            
            ${
              repo.topics && repo.topics.length > 0
                ? `
                <div class="repo-topics">
                    ${repo.topics
                      .slice(0, 3)
                      .map(
                        (topic) => `
                        <span class="topic-tag">${topic}</span>
                    `,
                      )
                      .join("")}
                </div>
            `
                : ""
            }
        `;

    return card;
  }

  updateUserStats(userData) {
    // Update repository count
    const repoCount = document.getElementById("repo-count");
    if (repoCount) {
      this.animateCounter(repoCount, 0, userData.public_repos, 2000);
    }

    // Update other stats if available
    // Note: Following count is not available in public API anymore
    // This is a demonstration of how you would update stats

    const starCount = document.getElementById("star-count");
    const forkCount = document.getElementById("fork-count");

    // Calculate total stars and forks from repositories
    const totalStars = this.repositories.reduce(
      (sum, repo) => sum + repo.stargazers_count,
      0,
    );
    const totalForks = this.repositories.reduce(
      (sum, repo) => sum + repo.forks_count,
      0,
    );

    if (starCount) {
      this.animateCounter(starCount, 0, totalStars, 2500);
    }

    if (forkCount) {
      this.animateCounter(forkCount, 0, totalForks, 2500);
    }
  }

  displayFallbackRepositories() {
    const container = document.getElementById("repositories");
    if (!container) return;

    const fallbackRepos = [
      {
        name: "knowledge-verse",
        description:
          "A comprehensive platform for education, AI, and digital innovation",
        language: "JavaScript",
        stargazers_count: 156,
        forks_count: 42,
        updated_at: "2024-01-15T00:00:00Z",
        html_url: "#",
        topics: ["education", "ai", "platform"],
      },
      {
        name: "department-portal",
        description: "Government department portal with citizen services",
        language: "React",
        stargazers_count: 89,
        forks_count: 23,
        updated_at: "2024-01-10T00:00:00Z",
        html_url: "#",
        topics: ["government", "react", "portal"],
      },
      {
        name: "ai-study-assistant",
        description: "AI-powered study assistant for personalized learning",
        language: "Python",
        stargazers_count: 234,
        forks_count: 67,
        updated_at: "2024-01-08T00:00:00Z",
        html_url: "#",
        topics: ["ai", "python", "education"],
      },
    ];

    this.repositories = fallbackRepos;
    this.displayRepositories();
  }

  displayFallbackStats() {
    // Fallback stats for demonstration
    const stats = {
      repo_count: 42,
      star_count: 156,
      fork_count: 89,
    };

    Object.keys(stats).forEach((key) => {
      const element = document.getElementById(`${key}`);
      if (element) {
        this.animateCounter(element, 0, stats[key], 2000);
      }
    });
  }

  /* ===== UTILITY METHODS ===== */
  getLanguageColor(language) {
    const colors = {
      JavaScript: "#f1e05a",
      Python: "#3572A5",
      React: "#61dafb",
      Vue: "#4fc08d",
      "C++": "#f34b7d",
      Java: "#b07219",
      TypeScript: "#2b7489",
      HTML: "#e34c26",
      CSS: "#563d7c",
      PHP: "#4F5D95",
      Ruby: "#701516",
      Go: "#00ADD8",
      Rust: "#dea584",
      Swift: "#ffac45",
      Kotlin: "#F18E33",
      default: "#ccc",
    };

    return colors[language] || colors.default;
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "today";
    if (diffDays === 1) return "yesterday";
    if (diffDays < 30) return `${diffDays} days ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  }

  formatNumber(num) {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k";
    }
    return num.toString();
  }

  animateCounter(element, start, end, duration) {
    const increment = end / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current);
    }, 16);
  }

  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

// Enhanced CSS for GitHub section
const githubStyles = `
<style>
.github-section {
    background: var(--bg-secondary);
    position: relative;
    overflow: hidden;
}

.github-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
        radial-gradient(circle at 20% 80%, rgba(108, 99, 255, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(0, 212, 255, 0.1) 0%, transparent 50%);
    pointer-events: none;
}

.github-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 3rem;
    flex-wrap: wrap;
    gap: 2rem;
}

.github-stats {
    display: flex;
    gap: 3rem;
}

.stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.stat i {
    width: 32px;
    height: 32px;
    color: var(--accent);
    margin-bottom: 0.5rem;
}

.stat-number {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text-primary);
    font-family: var(--font-display);
}

.stat-label {
    font-size: 0.9rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 1px;
}

.github-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    background: var(--gradient-primary);
    color: white;
    text-decoration: none;
    border-radius: var(--radius-md);
    font-weight: 500;
    transition: var(--transition-normal);
    position: relative;
    overflow: hidden;
}

.github-cta::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
}

.github-cta:hover::before {
    left: 100%;
}

.github-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(108, 99, 255, 0.3);
}

.repositories-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
}

.repository-card {
    background: var(--bg-card);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-lg);
    padding: 2rem;
    transition: var(--transition-normal);
    position: relative;
    overflow: hidden;
}

.repository-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--gradient-primary);
    transform: scaleX(0);
    transition: transform 0.3s ease;
}

.repository-card:hover::before {
    transform: scaleX(1);
}

.repository-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--glass-shadow);
    border-color: var(--accent);
}

.repo-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem;
}

.repo-name a {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-primary);
    text-decoration: none;
    font-size: 1.3rem;
    font-weight: 600;
    transition: color var(--transition-fast);
}

.repo-name a:hover {
    color: var(--accent);
}

.repo-stats {
    display: flex;
    gap: 1rem;
}

.repo-stat {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    color: var(--text-secondary);
    font-size: 0.9rem;
}

.repo-stat i {
    width: 16px;
    height: 16px;
}

.repo-description {
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
    line-height: 1.6;
}

.repo-meta {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    margin-bottom: 1rem;
}

.repo-language {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-secondary);
    font-size: 0.9rem;
}

.language-color {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    display: inline-block;
}

.repo-updated {
    color: var(--text-secondary);
    font-size: 0.9rem;
}

.repo-topics {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.topic-tag {
    background: rgba(0, 212, 255, 0.1);
    color: var(--accent);
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.8rem;
    border: 1px solid rgba(0, 212, 255, 0.2);
}

.view-more-container {
    text-align: center;
    margin-top: 3rem;
}

.view-more-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    background: transparent;
    color: var(--accent);
    border: 2px solid var(--accent);
    border-radius: var(--radius-md);
    text-decoration: none;
    font-weight: 500;
    transition: var(--transition-normal);
}

.view-more-btn:hover {
    background: var(--accent);
    color: white;
    box-shadow: 0 0 20px var(--accent-glow);
}

/* Responsive Design */
@media (max-width: 768px) {
    .github-header {
        flex-direction: column;
        text-align: center;
    }
    
    .github-stats {
        gap: 2rem;
    }
    
    .repositories-grid {
        grid-template-columns: 1fr;
    }
    
    .repo-header {
        flex-direction: column;
        gap: 1rem;
    }
    
    .repo-stats {
        align-self: flex-start;
    }
}

@media (max-width: 480px) {
    .stat-number {
        font-size: 1.5rem;
    }
    
    .repository-card {
        padding: 1.5rem;
    }
    
    .repo-name a {
        font-size: 1.1rem;
    }
}
</style>
`;

// Add styles to head
document.head.insertAdjacentHTML("beforeend", githubStyles);

// Initialize GitHub Integration
document.addEventListener("DOMContentLoaded", () => {
  window.githubIntegration = new GitHubIntegration();
});
