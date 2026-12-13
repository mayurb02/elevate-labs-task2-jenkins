# DevOps Internship - Task 2: Simple Jenkins Pipeline for CI/CD

## Objective
Set up a Jenkins CI/CD pipeline using a declarative `Jenkinsfile` to automatically build, test, and deploy a containerized Node.js web application using Docker.

## Tech Stack
- **CI/CD Tool:** Jenkins
- **Containerization:** Docker
- **Application:** Node.js (Express)
- **Version Control:** Git & GitHub

## Pipeline Stages (`Jenkinsfile`)
1. **Build:** Builds the Docker image (`jenkins-demo-app:latest`) from the `Dockerfile`.
2. **Test:** Executes `npm test` inside a temporary container to validate the build.
3. **Deploy:** Stops any old running container and deploys the updated container on port `3000`.

---

## Interview Questions & Answers

### 1. What is Jenkins, and how is it used in CI/CD?
Jenkins is an open-source automation server written in Java used to implement Continuous Integration and Continuous Delivery (CI/CD). Whenever developers push code changes to a repository, Jenkins automatically triggers pipelines to build, test, and deploy the application, reducing manual errors and speeding up software delivery.

### 2. What is a Jenkinsfile?
A `Jenkinsfile` is a text file stored in the root of a project's Git repository that defines the entire CI/CD pipeline as code (Pipeline-as-Code). It specifies the stages, steps, environment variables, and post-build actions that Jenkins executes.

### 3. How do you create and configure Jenkins pipelines?
1. Create a `Jenkinsfile` in the Git repository.
2. Open the Jenkins Dashboard and click **New Item** → select **Pipeline** → enter a job name.
3. Under **Build Triggers**, enable **Poll SCM** (e.g., `* * * * *`) or **GitHub hook trigger for GITScm polling** to trigger builds on code commits.
4. Under **Pipeline**, set Definition to **Pipeline script from SCM**, choose **Git**, enter the repository URL and branch (`main`), and specify `Jenkinsfile` as the Script Path.

### 4. What are some common stages in a Jenkins pipeline?
- **Checkout / Clone:** Pulls the latest source code from Git.
- **Build:** Compiles code, installs dependencies, or builds a Docker image.
- **Test:** Runs unit, integration, or automated tests.
- **Deploy:** Deploys the verified artifact or container to a staging or production environment.

### 5. What is the difference between a declarative and scripted Jenkins pipeline?
- **Declarative Pipeline:** Uses a structured, opinionated syntax starting with a `pipeline { }` block. It is easier to read, write, and validate, making it ideal for standard CI/CD workflows.
- **Scripted Pipeline:** Uses a `node { }` block written in full Groovy code. It offers maximum flexibility and complex conditional logic but requires deeper Groovy knowledge and has a steeper learning curve.
