# Revolut's Hello World

This application is written in NodeJS using Express.js for serving HTTP traffic.

I would be also reasonable to use Python or GoLang.

## Running the app

Node is required, I have been using v20.11.1

```bash
npm install
node src/app.js
```

Or use it in Docker

```bash
docker build -f Dockerfile -t revolut:app .
docker run -p 3000:3000 revolut:app
```

## Running tests

```sh
npm run test
```

The test configuration is a bit dodgy, it was my first time building test suite using jest and I ran into issues while having exported functions and writing `jest` test later, so package.json has some non-default configuration.

More - [StackOverflow](https://stackoverflow.com/questions/35756479/does-jest-support-es6-import-export)

## Using the app

Putting the data

```bash
❯ curl -X PUT 127.0.0.1:3000/hello/john -H "Content-Type: application/json" -d '{"dateOfBirth": "1996-05-13"}'
{"message":"User john saved successfully"}%
```

Retrieving the data

```bash
❯ curl 127.0.0.1:3000/hello/john
{"message":"Hello, john! Your birthday is in 271 day(s)"}%
```

## Diagram and scaling

Use [mermaid.live](https://mermaid.live/)

```mermaid
graph TD
    A[Public IP] -->|"HTTP"| B(EC2)
    B -->|"Port :3000"| C
    C(Apps Container)
```

Basic EC2 architecture diagram is made using Mermaid JS.

For scaling purposes and high availability these things need to be considered:

- Database - persistent, remote storage, preferably managed instance with backups
- Deployment scaling, multiple replicas, multi-AZ deployment
  - Kubernetes can be used for blue-green or canary deployments
- SQS-like queue service for putting users
- Read-only endpoint for GET requests (might be reasonable to use cache)

## Deployment

Basic deployment using `docker-compose` and `docker rollout`.

More information about docker-rollout can be found here - [docker-rollout](https://github.com/wowu/docker-rollout).

Use `docker-compose.yml` for local development.
Use `docker-compose-persistent.yml` for deployment on remote systems.

Remote system needs to have access to given repository, also the docker-compose file must end up on remote system as well. Very basic implementation could look like this at the end of the CI/CD pipeline:

```sh
rsync --ignore-existing docker-compose-persistent.yml user@some-ip:/home/app
ssh -t user@some-ip 'docker rollout /home/app/docker-compose-persistent'
```

More reasonable deployment method would use Ansible or Terraform for example.

With Kubernetes, ArgoCD and Helm could be used.

### LLM Information

Online LLMs have been used for syntax help and for developing tests.
