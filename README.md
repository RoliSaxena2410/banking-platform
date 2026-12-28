# Pravora – Digital Banking Platform

A modern, responsive digital banking platform designed to provide a seamless and secure banking experience. Built with React, Next.js, TypeScript, and a scalable full-stack architecture, Pravora aims to bring essential banking services together through an intuitive interface.

\<p align="center">   \*\*Modern Banking. Simplified.\*\* \</p>

---

## Overview

Pravora is a personal full-stack banking application developed to explore real-world digital banking workflows, frontend architecture, secure authentication, API integration, and cloud deployment.

The application is designed around common banking operations, including account management, transaction tracking, payments, cards, savings, and user profile management.

The project is being developed incrementally, starting with the frontend experience and progressing towards backend services, database integration, automated testing, and AWS deployment.

## Key Features

### Authentication & User Management

- Login and registration interfaces
- Form validation and error handling
- Password visibility toggle
- Forgot password and OTP-based recovery flow
- User profile and account settings

### Banking Dashboard

- Overview of banking activities
- Account balance and account summaries
- Recent transactions
- Quick access to banking services

### Banking Services

- Account management
- Transaction history
- Payments
- Card management
- Savings overview
- Loan management

### Security & Reliability

- Planned JWT-based authentication
- OAuth 2.0 and OpenID Connect integration
- Role-based access control (RBAC)
- Input validation and secure API communication
- Automated testing and accessibility checks

## Technology Stack

| Layer              | Technologies                                       |
| ------------------ | -------------------------------------------------- |
| Frontend           | Next.js, React 19, TypeScript                      |
| Styling            | Tailwind CSS, shadcn/ui                            |
| Forms & Validation | React Hook Form, Zod                               |
| State Management   | Redux Toolkit                                      |
| API Integration    | RTK Query, REST APIs                               |
| Backend            | Node.js, NestJS, TypeScript                        |
| API Documentation  | Swagger                                            |
| Database           | PostgreSQL                                         |
| ORM                | Prisma                                             |
| Caching            | Redis                                              |
| Authentication     | JWT, OAuth 2.0, OIDC                               |
| Testing            | Jest, React Testing Library, Playwright, Supertest |
| Code Quality       | SonarQube                                          |
| CI/CD              | GitHub Actions                                     |
| Containerization   | Docker                                             |
| Cloud              | AWS                                                |

## Application Architecture

The planned architecture separates the frontend, backend, data layer, and infrastructure to support maintainability and future scalability.

```text
                 User
                   |
                   v
          Next.js / React UI
                   |
                   v
          Redux Toolkit / RTK Query
                   |
                   v
             REST APIs
                   |
                   v
            NestJS Backend
                   |
          +--------+--------+
          |        |        |
          v        v        v
      PostgreSQL  Redis  Authentication
          |
          v
       Prisma ORM

          AWS Infrastructure
  S3 | CloudFront | API Gateway
  Lambda | RDS | Cognito | IAM
  CloudWatch
```

*Note: This represents the planned target architecture. Components will be integrated as development progresses.*

## Project Structure

```text
banking-platform/
│
├── src/
│   ├── app/
│   │   ├── login/
│   │   ├── register/
│   │   ├── dashboard/
│   │   ├── accounts/
│   │   ├── transactions/
│   │   ├── payments/
│   │   ├── cards/
│   │   ├── savings/
│   │   ├── loans/
│   │   ├── profile/
│   │   └── settings/
│   │
│   └── components/
│       ├── auth/
│       ├── layout/
│       └── ui/
│
├── public/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/RoliSaxena2410/banking-platform.git
```

Navigate to the project directory:

```bash
cd banking-platform
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

## Development Roadmap

- [x] Initial Next.js application setup
- [x] Banking UI and navigation structure
- [x] Login page UI and client-side validation
- [x] Registration page UI
- [x] Forgot password modal and OTP flow integration
- [ ] React Hook Form and Zod integration
- [ ] Redux Toolkit application setup
- [ ] RTK Query API integration
- [ ] NestJS backend development
- [ ] PostgreSQL database integration using Prisma
- [ ] Secure authentication and authorization
- [ ] Banking API development
- [ ] Jest and React Testing Library
- [ ] Playwright end-to-end testing
- [ ] Docker containerization
- [ ] GitHub Actions CI/CD pipeline
- [ ] AWS deployment
- [ ] Accessibility and performance optimization

## Engineering Focus

This project focuses on applying software engineering practices used in modern digital banking applications:

- Component-driven frontend development
- Reusable UI architecture
- Type-safe development with TypeScript
- Centralized state management
- API-driven application design
- Authentication and authorization patterns
- Responsive design and accessibility
- Automated testing and code quality
- Containerization and cloud deployment

## Screenshots

Application screenshots will be added as the features and workflows are completed.

| Login       | Dashboard   |
| ----------- | ----------- |
| Coming soon | Coming soon |

## Disclaimer

Pravora is an educational and portfolio project created to demonstrate modern web development and digital banking concepts.

It is not a real banking service. Do not use real financial information, credentials, or sensitive personal data.

## Author

**Roli Saxena**

Senior Frontend Developer | React | TypeScript | Digital Banking

[GitHub](https://github.com/RoliSaxena2410)

---

*Built with a focus on modern frontend engineering, digital banking workflows, and scalable application architecture.*
