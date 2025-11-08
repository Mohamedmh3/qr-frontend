# API Response Format Alignment Fixes ✅

## Problem
After fixing authentication persistence, the frontend was still getting 401 Unauthorized errors when accessing protected routes like `/api/teams/`. The issue was a complete mismatch between the backend API response format and the frontend TypeScript interfaces.

**Logs showing the issue:**
```
INFO: User logged in: testmail@gmail.com
POST /api/login/ HTTP/1.1" 200 903
WARNING: Unauthorized: /api/teams/
GET /api/teams/ HTTP/1.1" 401 58
```

---

## Root Causes

### 1. **Token Structure Mismatch** ❌
**Backend Returns:**
```json
{
  "user": {...},
  "tokens": {
    "access": "<jwt>",
    "refresh": "<jwt>"
  },
  "message": "Login successful"
}
```

**Frontend Expected:**
```json
{
  "user": {...},
  "access": "<jwt>",
  "refresh": "<jwt>"
}
```

**Result:** Tokens were `undefined`, Authorization header was empty

---

### 2. **Field Name Mismatches** ❌

| Entity | Backend Field | Frontend Expected | Status |
|--------|--------------|------------------|---------|
| Team | `team_name` | `name` | ❌ Wrong |
| Team | `team_id` (string) | `team_id` (number) | ❌ Wrong type |
| Game | `game_name` | `name` | ❌ Wrong |
| Game | `game_description` | `description` | ❌ Wrong |
| Game | `game_id` (string) | `game_id` (number) | ❌ Wrong type |
| Result | `played_at` | `completed_at` | ❌ Wrong |
| Result | `result_id` (string) | `result_id` (number) | ❌ Wrong type |
| User | `id` (string) | `user_id` (number) | ❌ Wrong |

---

### 3. **Response Wrapper Mismatch** ❌

**Backend Returns:**
```json
{
  "teams": [...],
  "count": 2
}
```

**Frontend Expected:**
```json
[...]  // Direct array
```

**Result:** `undefined` when accessing teams/games/results

---

## Fixes Applied

### 1. **Updated AuthResponse Interface** ✅

**File:** `src/shared/types/index.ts`

```typescript
// Before ❌
export interface AuthResponse {
  user: User;
  access: string;
  refresh: string;
}

// After ✅
export interface AuthResponse {
  user: User;
  tokens: {
    access: string;
    refresh: string;
  };
  message: string;
}
```

---

### 2. **Updated Auth Mutations to Extract Tokens** ✅

**File:** `src/services/queries/useAuth.ts`

```typescript
// Before ❌
setAuth(data.user, data.access, data.refresh);

// After ✅
setAuth(data.user, data.tokens.access, data.tokens.refresh);
```

**Applied to both:**
- `useLogin()`
- `useRegister()`

---

### 3. **Updated All Type Interfaces** ✅

**File:** `src/shared/types/index.ts`

#### User Interface:
```typescript
export interface User {
  id: string; // MongoDB ObjectId as string (24 chars)
  name: string;
  email: string;
  role?: string;
  qr_id: string;
  qr_image_url: string;
  is_active?: boolean;
  date_joined?: string;
  last_login?: string | null;
}
```

#### Team Interface:
```typescript
export interface Team {
  team_id: string; // Format: "TEAM-XXXXXX"
  team_name: string; // Changed from 'name'
  user: string; // User ID as string
  user_name?: string;
  total_games?: number;
  created_at: string;
  updated_at?: string;
  is_active?: boolean;
}
```

#### Game Interface:
```typescript
export interface Game {
  game_id: string; // Format: "GAME-XXXXXX"
  game_name: string; // Changed from 'name'
  game_description?: string; // Changed from 'description'
  max_points: number;
  min_points?: number;
  is_active?: boolean;
  total_plays?: number;
  created_at?: string;
  updated_at?: string;
}
```

#### Result Interface:
```typescript
export interface Result {
  result_id: string; // Format: "RESULT-XXXXXX"
  user: string;
  user_name?: string;
  team: string; // Team ID: "TEAM-XXXXXX"
  team_name?: string;
  game: string; // Game ID: "GAME-XXXXXX"
  game_name?: string;
  points_scored: number;
  played_at: string; // Changed from 'completed_at'
  notes?: string;
  verified_by_admin?: boolean;
  admin_user?: string | null;
  admin_name?: string | null;
}
```

---

### 4. **Updated Service Methods** ✅

**File:** `src/services/team.service.ts`

```typescript
// Get teams - extract from wrapper
getTeams: async (): Promise<Team[]> => {
  const response = await apiClient.get<{ teams: Team[]; count: number }>('/teams/');
  return response.data.teams; // ✅ Extract teams array
}

// Create team - use team_name field
createTeam: async (name: string): Promise<Team> => {
  const response = await apiClient.post<Team>('/teams/', { team_name: name });
  return response.data;
}

// All methods now use string IDs
getTeam: async (teamId: string) => { ... }
updateTeam: async (teamId: string, name: string) => { ... }
deleteTeam: async (teamId: string) => { ... }
```

**File:** `src/services/game.service.ts`

```typescript
// Get games - extract from wrapper
getGames: async (): Promise<Game[]> => {
  const response = await apiClient.get<{ games: Game[]; count: number }>('/games/');
  return response.data.games; // ✅ Extract games array
}

// Get results - extract from wrapper
getResults: async (teamId: string): Promise<Result[]> => {
  const response = await apiClient.get<{ results: Result[]; count: number }>(`/results/?team=${teamId}`);
  return response.data.results; // ✅ Extract results array
}
```

---

### 5. **Updated React Query Hooks** ✅

**Files:**
- `src/services/queries/useTeams.ts`
- `src/services/queries/useGames.ts`

All hooks now use string IDs:
```typescript
// Before ❌
export const useTeam = (teamId: number | undefined) => { ... }
export const useDeleteTeam = () => {
  mutationFn: (teamId: number) => { ... }
}

// After ✅
export const useTeam = (teamId: string | undefined) => { ... }
export const useDeleteTeam = () => {
  mutationFn: (teamId: string) => { ... }
}
```

---

### 6. **Updated UI Components** ✅

**Files:**
- `src/features/teams/pages/TeamsListPage.tsx`
- `src/features/teams/pages/TeamDetailsPage.tsx`

```typescript
// Before ❌
<h3>{team.name}</h3>
<h3>{game.name}</h3>
<p>{game.description}</p>
<p>{new Date(result.completed_at).toLocaleString()}</p>

// After ✅
<h3>{team.team_name}</h3>
<h3>{game.game_name}</h3>
<p>{game.game_description}</p>
<p>{new Date(result.played_at).toLocaleString()}</p>
```

---

## API Response Examples

### Login Response:
```json
{
  "user": {
    "id": "6905abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "qr_id": "QR-AB12CD34",
    "qr_image_url": "/media/qr_codes/QR-AB12CD34.png"
  },
  "tokens": {
    "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login successful"
}
```

### Teams List Response:
```json
{
  "teams": [
    {
      "team_id": "TEAM-ABCD1234",
      "team_name": "Warriors Alpha",
      "user": "6905abc123...",
      "user_name": "John Doe",
      "total_games": 5,
      "created_at": "2025-11-06T01:00:00Z",
      "updated_at": "2025-11-06T01:30:00Z",
      "is_active": true
    }
  ],
  "count": 1
}
```

### Games List Response:
```json
{
  "games": [
    {
      "game_id": "GAME-XYZ98765",
      "game_name": "Basketball",
      "game_description": "Score as many baskets as possible",
      "max_points": 100,
      "min_points": 0,
      "is_active": true,
      "total_plays": 25,
      "created_at": "2025-11-01T10:00:00Z"
    }
  ],
  "count": 1
}
```

---

## Testing Checklist

- ✅ Login returns tokens in nested structure
- ✅ Tokens are extracted and saved to localStorage
- ✅ Authorization header includes Bearer token
- ✅ Teams endpoint returns data successfully
- ✅ Team names display correctly (team_name)
- ✅ Games endpoint returns data successfully
- ✅ Game names display correctly (game_name)
- ✅ Results show played_at timestamp
- ✅ All IDs are strings (TEAM-XXX, GAME-XXX, RESULT-XXX)

---

## Files Modified

### Type Definitions:
1. ✅ `src/shared/types/index.ts` - All interfaces updated

### Services:
2. ✅ `src/services/team.service.ts` - Response unwrapping, field names, string IDs
3. ✅ `src/services/game.service.ts` - Response unwrapping, string IDs

### React Query Hooks:
4. ✅ `src/services/queries/useAuth.ts` - Token extraction
5. ✅ `src/services/queries/useTeams.ts` - String IDs
6. ✅ `src/services/queries/useGames.ts` - String IDs

### UI Components:
7. ✅ `src/features/teams/pages/TeamsListPage.tsx` - team_name
8. ✅ `src/features/teams/pages/TeamDetailsPage.tsx` - game_name, played_at

---

## How Authorization Now Works

### 1. Login Flow:
```
User submits login → Backend returns tokens nested in "tokens" object
→ Frontend extracts data.tokens.access and data.tokens.refresh
→ Zustand saves to localStorage
→ Authorization header ready: "Bearer eyJhbGci..."
```

### 2. API Request Flow:
```
User clicks "My Teams"
→ axios interceptor reads token from Zustand: useAuthStore.getState().token
→ Adds header: Authorization: Bearer <token>
→ Backend validates JWT
→ Returns: { "teams": [...], "count": X }
→ Frontend extracts: response.data.teams
→ Display team with team.team_name
```

### 3. Token Storage:
```
localStorage['auth-storage'] = {
  "state": {
    "user": {...},
    "token": "eyJhbGci...",
    "refreshToken": "eyJhbGci...",
    "isAuthenticated": true
  },
  "version": 0
}
```

---

## Verification Steps

### 1. Check Token in Browser Console:
```javascript
JSON.parse(localStorage.getItem('auth-storage'))
// Should show: { state: { token: "eyJ...", isAuthenticated: true } }
```

### 2. Check Network Tab:
- Login request → Response has `tokens.access`
- Teams request → Request has `Authorization: Bearer eyJ...`
- Teams response → Has `teams` array wrapper

### 3. Check Console Logs:
```
✅ "Login success, received data: { user: {...}, tokens: {...} }"
✅ "Tokens: { access: 'eyJ...', refresh: 'eyJ...' }"
✅ "Setting auth: { user: 'John Doe', hasToken: true }"
✅ "Auth state after login: { isAuthenticated: true, token: 'eyJ...' }"
```

---

## Result

**All API response mismatches have been resolved!** The frontend now:
- ✅ Extracts tokens from nested `tokens` object
- ✅ Sends proper `Authorization: Bearer <token>` header
- ✅ Uses correct field names (`team_name`, `game_name`, `played_at`)
- ✅ Handles string IDs for all entities
- ✅ Unwraps array responses from `{ teams: [...] }` wrappers
- ✅ Maintains authentication across page refreshes

**No more 401 errors!** 🎉
