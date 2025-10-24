/**
 * Application Configuration
 */

module.exports = {
    app: {
      name: 'DevOps Git Project',
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development'
    },
    server: {
      port: process.env.PORT || 3000,
      host: process.env.HOST || 'localhost'
    },
    git: {
      repository: 'https://github.com/YOUR_USERNAME/devops-git-project',
      branch: process.env.GIT_BRANCH || 'main'
    }
  };