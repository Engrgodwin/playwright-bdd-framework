pipeline {
  agent any

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh 'npm ci'
        sh 'npx playwright install --with-deps'
      }
    }

    stage('Run Tests') {
      steps {
        sh 'npm run test'
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'playwright-report/**'
    }
  }
}
