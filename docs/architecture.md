# Architecture
React (port 5173) → REST API → Spring Boot (port 8080) → Supabase PostgreSQL

## Tables
- users: id, name, email, password, role, created_at
- leagues: id, name, game, status, max_teams, prize_pool, start_date, description, created_at
- teams: id, league_id, name, tag, captain_name, status, wins, losses, created_at