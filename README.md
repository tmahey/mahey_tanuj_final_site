
## Run with Docker (Production Build on localhost:5575)

1. Clone the repository:
    git clone https://github.com/tmahey/mahey_tanuj_final_site.git
    cd mahey_tanuj_final_site

2. Build the Docker image:
    docker build -t mahey_tanuj_coding_assignment14 .

3. Start the container:
    docker run -d -p 5575:5575 --name mahey_tanuj_coding_assignment14 mahey_tanuj_coding_assignment14

4. Open http://localhost:5575 (or http://127.0.0.1:5575) in your browser.

5. To stop and delete the container:
    docker stop mahey_tanuj_coding_assignment14
    docker rm mahey_tanuj_coding_assignment14

## Local Development, Storybook & Quality Checks

- Install dependencies: `npm install`
- Run dev server: `npm start`
- Run Storybook: `npm run storybook`
- Run Prettier check: `npm run format:check`
- Run ESLint: `npm run lint`
- Run unit tests: `CI=true npm test`