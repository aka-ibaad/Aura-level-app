$modules = @(
  "prisma",
  "auth",
  "user",
  "profile",
  "mission",
  "aura-points",
  "level",
  "streak",
  "leaderboard",
  "achievement",
  "notification",
  "social",
  "feed",
  "battle",
  "ai-coach",
  "subscription",
  "admin"
)

foreach ($m in $modules) {
  Write-Host "Scaffolding module: $m"
  npx nest g module $m --no-spec
  if ($m -ne "prisma") {
    npx nest g controller $m --no-spec
    npx nest g service $m --no-spec
  } else {
    npx nest g service $m --no-spec
  }
}

Write-Host "All modules scaffolded successfully!"
