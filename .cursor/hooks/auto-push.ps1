# Commits and pushes any pending changes to GitHub when an agent turn ends.
# Fails open: problems are logged to stderr and never block the agent.
$null = [Console]::In.ReadToEnd()

try {
  Set-Location (git rev-parse --show-toplevel 2>$null)
  $changes = git status --porcelain
  if (-not $changes) { Write-Output '{}'; exit 0 }

  $files = ($changes | ForEach-Object { $_.Substring(3) } | Select-Object -First 6) -join ", "
  $count = ($changes | Measure-Object).Count
  $suffix = if ($count -gt 6) { " (+$($count - 6) more)" } else { "" }

  git add -A | Out-Null
  git commit -m "Update: $files$suffix" -m "Auto-committed by the Grok Build auto-push hook." | Out-Null
  $branch = git rev-parse --abbrev-ref HEAD
  git push origin $branch 2>&1 | Out-Null
} catch {
  [Console]::Error.WriteLine("auto-push hook: $_")
}

Write-Output '{}'
exit 0
