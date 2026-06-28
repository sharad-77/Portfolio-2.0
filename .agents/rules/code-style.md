---
description: Code style guidelines for this frontend React + TypeScript project.
globs: []
---

# Code Style Guidelines

## Formatting Standards

- **Prettier**: 2-space indentation, single quotes, trailing commas, no semicolons
- **Print width**: 80 characters
- **ESLint**: No unused imports/variables, consistent import ordering, prefer `const` when values are not reassigned

## Naming Conventions

````typescript
// ✅ Variables and functions - camelCase
const userAccountBalance = 1000
const calculateMonthlyPayment = () => {}

// ✅ Event Handlers - Event-driven naming prefix (on[Event][Action])
// Good
const onClickSubmit = () => {}
const onClickSubmitButton = () => {}
const onChangeSearchInput = () => {}
// Bad
const handleSubmit = () => {}
const handleSearch = () => {}

// ✅ Constants - SCREAMING_SNAKE_CASE
const API_ENDPOINTS = {
  USERS: '/api/users',
  ORDERS: '/api/orders',
} as const

// ✅ Types and Classes - PascalCase
class UserService {}
type UserAccountData = {}
type ButtonProps = {} // Component props suffix with 'Props'

// ✅ Files and directories - kebab-case
// user-profile.component.tsx
// user-profile.styles.ts

// ❌ NEVER use abbreviations in variable names
// Bad
const users = data.map((u) => u.name)
const field = items.find((f) => f.id === id)

// Good
const users = data.map((user) => user.name)
const field = items.find((item) => item.id === id)
const fieldMetadata = inlineFields.find(
  (fieldMetadataItem) => fieldMetadataItem.name === fieldName
)```

## Function Structure
```typescript
// ✅ Required parameters first, optional last
const processUserData = (
  user: User,
  options: ProcessingOptions,
  callback?: (result: ProcessedUser) => void
): ProcessedUser => {
  const processedUser = transformUserData(user)
  applyOptions(processedUser, options)

  if (callback) {
    callback(processedUser)
  }

  return processedUser
}
````

## Export Rules

- Export a component, function, type, constant, or class only when it is used in another file.
- Keep symbols non-exported when they are only used within the same file.
- Avoid adding `export` preemptively during code generation.
