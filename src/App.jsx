import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const features = [
    {
      icon: '⚡',
      title: 'Automated Testing',
      desc: 'Every push triggers npm test via GitHub Actions, ensuring code quality before merge.',
    },
    {
      icon: '📦',
      title: 'Build Artifacts',
      desc: 'Production builds are created and stored as GitHub artifacts or Docker images automatically.',
    },
    {
      icon: '🔄',
      title: 'Continuous Deployment',
      desc: 'Merge to main triggers automatic deployment to Firebase Hosting within seconds.',
    },
    {
      icon: '🔒',
      title: 'Secure Secrets',
      desc: 'Firebase tokens, AWS keys, and API secrets are safely stored in GitHub Secrets.',
    },
    {
      icon: '🌐',
      title: 'Custom Domain',
      desc: 'Connect your own domain to Firebase Hosting with automatic SSL certificate provisioning.',
    },
    {
      icon: '📊',
      title: 'Pipeline Monitoring',
      desc: 'Real-time build status, deployment logs, and notification alerts for every workflow run.',
    },
  ]

  const pipelineSteps = [
    { icon: '📥', label: 'Push Code', status: 'completed' },
    { icon: '🧪', label: 'Run Tests', status: 'completed' },
    { icon: '🏗️', label: 'Build', status: 'completed' },
    { icon: '📦', label: 'Artifacts', status: 'active' },
    { icon: '🚀', label: 'Deploy', status: 'pending' },
  ]

  const statusCards = [
    {
      title: 'CI Build',
      status: 'success',
      statusText: 'Passed',
      details: [
        { label: 'Branch', value: 'main' },
        { label: 'Commit', value: 'a7f3b2c' },
        { label: 'Duration', value: '2m 34s' },
        { label: 'Tests', value: '6/6 passed' },
      ],
    },
    {
      title: 'Firebase Deploy',
      status: 'running',
      statusText: 'Deploying',
      details: [
        { label: 'Target', value: 'Firebase Hosting' },
        { label: 'Channel', value: 'Production' },
        { label: 'Progress', value: '78%' },
        { label: 'ETA', value: '~45s' },
      ],
    },
    {
      title: 'Docker Build',
      status: 'success',
      statusText: 'Published',
      details: [
        { label: 'Registry', value: 'ghcr.io' },
        { label: 'Tag', value: 'v1.2.0' },
        { label: 'Size', value: '142 MB' },
        { label: 'Layers', value: '12' },
      ],
    },
  ]

  return (
    <div id="app-root">
      {/* Background Orbs */}
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="nav-inner">
          <div className="nav-logo">
            <div className="nav-logo-icon">🔗</div>
            <span>CI/CD Lab</span>
          </div>
          <ul className="nav-links">
            <li><a href="#hero">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#pipeline">Pipeline</a></li>
            <li><a href="#workflow">Workflow</a></li>
          </ul>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="nav-cta">
            GitHub →
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Experiment 10 — Full Stack Development
          </div>
          <h1>
            Automated{' '}
            <span className="gradient-text">CI/CD Pipeline</span>
            <br />
            with GitHub Actions
          </h1>
          <p className="hero-subtitle">
            Build, test, and deploy React applications to Firebase Hosting automatically.
            Configure custom domains and container registries with a complete DevOps workflow.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" id="btn-view-pipeline">
              🚀 View Pipeline
            </button>
            <button className="btn-secondary" id="btn-view-docs">
              📄 View Docs
            </button>
          </div>
          <div className="stats-bar">
            <div className="stat-item">
              <div className="stat-value">100%</div>
              <div className="stat-label">Tests Passing</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">&lt; 3m</div>
              <div className="stat-label">Build Time</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">Auto</div>
              <div className="stat-label">Deployment</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">SSL</div>
              <div className="stat-label">Custom Domain</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" id="features">
        <div className="section-header">
          <span className="section-tag">Capabilities</span>
          <h2 className="section-title">Key Features</h2>
          <p className="section-subtitle">
            A comprehensive CI/CD setup covering testing, building, deployment, and monitoring.
          </p>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i} id={`feature-${i}`}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pipeline Section */}
      <section className="section" id="pipeline">
        <div className="section-header">
          <span className="section-tag">DevOps</span>
          <h2 className="section-title">Pipeline Status</h2>
          <p className="section-subtitle">
            Real-time visualization of the CI/CD pipeline stages and deployment progress.
          </p>
        </div>
        <div className="pipeline-container">
          {/* Pipeline Visual */}
          <div className="pipeline-visual">
            {pipelineSteps.map((step, i) => (
              <span key={i} style={{ display: 'contents' }}>
                <div className="pipeline-step">
                  <div className={`step-circle ${step.status}`}>{step.icon}</div>
                  <span className="step-label">{step.label}</span>
                </div>
                {i < pipelineSteps.length - 1 && (
                  <div className="pipeline-arrow">→</div>
                )}
              </span>
            ))}
          </div>

          {/* Status Grid */}
          <div className="status-grid">
            {statusCards.map((card, i) => (
              <div className="status-card" key={i} id={`status-${i}`}>
                <div className="status-card-header">
                  <span className="status-card-title">{card.title}</span>
                  <span className={`status-badge ${card.status}`}>{card.statusText}</span>
                </div>
                <div className="status-details">
                  {card.details.map((d, j) => (
                    <div className="status-row" key={j}>
                      <span className="status-row-label">{d.label}</span>
                      <span className="status-row-value">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="tech-strip">
            {[
              { icon: '⚛️', name: 'React' },
              { icon: '⚡', name: 'Vite' },
              { icon: '🐙', name: 'GitHub' },
              { icon: '🔥', name: 'Firebase' },
              { icon: '🐳', name: 'Docker' },
              { icon: '☁️', name: 'AWS' },
            ].map((t, i) => (
              <div className="tech-item" key={i}>
                <span className="tech-icon">{t.icon}</span>
                <span className="tech-name">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="section" id="workflow">
        <div className="section-header">
          <span className="section-tag">Configuration</span>
          <h2 className="section-title">GitHub Actions Workflow</h2>
          <p className="section-subtitle">
            The YAML workflow that powers the entire CI/CD pipeline.
          </p>
        </div>
        <div className="workflow-section">
          <div className="code-block">
            <div className="code-header">
              <div className="code-dots">
                <span className="code-dot red"></span>
                <span className="code-dot yellow"></span>
                <span className="code-dot green"></span>
              </div>
              <span className="code-filename">.github/workflows/ci-cd.yml</span>
            </div>
            <div className="code-body">
              <pre>{`name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm test
      - run: npm run build
      - uses: actions/upload-artifact@v4
        with:
          name: production-build
          path: dist/

  deploy-firebase:
    needs: build-and-test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/download-artifact@v4
      - run: npm ci
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          firebaseServiceAccount: \${{ secrets.FIREBASE_SA }}
          projectId: your-project-id
          channelId: live`}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="footer">
        <div className="footer-inner">
          <p className="footer-text">
            © 2026 Experiment 10 — CI/CD with GitHub Actions & Firebase
          </p>
          <div className="footer-links">
            <a href="https://github.com/features/actions" target="_blank" rel="noreferrer">
              GitHub Actions
            </a>
            <a href="https://firebase.google.com/docs/hosting" target="_blank" rel="noreferrer">
              Firebase Hosting
            </a>
            <a href="https://docs.docker.com" target="_blank" rel="noreferrer">
              Docker Docs
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
