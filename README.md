# Pulse-Tribe

Pulse-Tribe is a **social media app built with Ruby on Rails**.

It is designed for creating a community space where users can:

1. Create an account and sign in
2. Share posts and updates
3. Interact through likes, comments, and follows
4. Discover activity across the platform feed

## Key Features

- JWT authentication
- Session management
- Redux-powered state management

## Tech Stack

- Ruby on Rails (API/backend)
- React (frontend)
- MySQL (database)

## Getting Started

### Prerequisites

- Ruby (matching the project `.ruby-version` if present)
- Bundler
- MySQL

### Setup

```bash
bundle install
bin/rails db:create db:migrate db:seed
```

### Run the app

```bash
bin/rails server
```

Then open: `http://localhost:3000`

## Running Tests

```bash
bin/rails test
```

## Core Rails Commands

```bash
bin/rails console
bin/rails routes
bin/rails db:migrate
```

## Notes

- Keep secrets out of source control (use Rails credentials or environment variables).
- Update this README as features evolve (authentication, profiles, messaging, notifications, media uploads, etc.).

