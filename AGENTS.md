# Website development

- Edit the tracked static source in dist/. Keep secrets and local configuration out of commits and client code.
- For requested website changes, check the site with sh scripts/check.sh and test the affected interactions. Stage only intended changes and commit the completed work.
- Use the owner's selected GitHub repository. Verify that the commit reached GitHub after each change. Check the main branch hook before pushing manually. When terminal Git access is unavailable, use the authorized GitHub integration if it supports the required writes. Respect branch protection and never force-push.
- If access is missing or the destination is ambiguous, preserve local commits and tell the owner what remains. Treat the private preview and Vercel production as separate deployments.
