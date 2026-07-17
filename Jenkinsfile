pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Source downloaded'
            }
        }

        stage('Verify') {
            steps {
                sh 'ls -la'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                rsync -av --delete ./ root@192.168.171.128:/var/lib/docker/volumes/apachevolume/_data/
                '''
            }
        }
        stage('Verify Deployment') {
            steps {
                sh '''
                curl -f http://192.168.171.128:8080
                '''
            }
        }
    }
}
