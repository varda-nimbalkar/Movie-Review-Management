# Contributing to Movie Review Backend

Thank you for contributing to the Movie Review Backend project! 🎉

## Getting Started

1. Clone the repository
2. Create a virtual environment: `python -m venv .venv`
3. Activate: `.venv\Scripts\Activate.ps1` (Windows) or `source .venv/bin/activate` (Mac/Linux)
4. Install dependencies: `pip install -r requirements.txt`
5. Copy `.env.example` to `.env` and configure

## Branch Naming Convention

Use the person identifier system:
- `feature/p<number>-<feature-name>`
- `bugfix/p<number>-<bug-name>`

Examples:
- `feature/p1-auth-login`
- `bugfix/p2-movie-upload`

## Commit Message Format

```
<type>: <subject>

<body>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:
- `feat: add user registration endpoint`
- `fix: resolve JWT token expiration issue`

## Pull Request Process

1. Create feature branch from `develop`
2. Make your changes
3. Write/update tests
4. Ensure all tests pass
5. Push to your branch
6. Create PR to `develop`
7. Request review from team members
8. Address review comments
9. Merge after approval

## Code Standards

- Follow PEP 8 style guide
- Write docstrings for functions
- Add type hints
- Keep functions small and focused
- Write unit tests for new features

## Testing

```bash
pytest
```

## Questions?

Ask in team chat or check the documentation!
