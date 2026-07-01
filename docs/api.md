# API Documentation

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/me |

---

## Posts

| Method | Endpoint |
|---------|----------|
| GET | /api/posts |
| GET | /api/posts/:id |
| POST | /api/posts |
| PUT | /api/posts/:id |
| DELETE | /api/posts/:id |
| PUT | /api/posts/:id/like |

---

## Comments

| Method | Endpoint |
|---------|----------|
| GET | /api/comments/:postId |
| POST | /api/comments/:postId |
| PUT | /api/comments/:commentId |
| DELETE | /api/comments/:commentId |