# Troubleshoot and report issues

Isolate an installation, agent, production, or export problem while keeping the project available for another attempt.

## Installation or launch fails

Confirm the EXE or DMG matches your system architecture and comes from the intended release, then [verify its SHA-256](@docs/install/#section-2). Keep the exact security or launch message if the operating system stops the app. Check model or rendering issues after the app opens.

## The agent is missing or fails on a request

Make sure the CLI opens in a terminal and can complete a small request with the same model. Then verify the path and model settings in the workbench. Use the provider's error to check authentication, connectivity, and quota. See [Connect an agent](@docs/agents/) for setup details.

## Production stopped or the playback is out of date

Reopen the project and check its stage and pending reviews. If the workbench still shows an earlier preview, produce the current plan. For a keyframe issue, record the scene name and aspect ratio before reproducing it. For narration failures, check the selected method and service connection. For export failures, check disk space and write access to the destination.

## Back up and report a reproducible problem

Back up the entire project folder and associated assets. Collect the app and operating system version, model, failing stage, exact error, and the shortest reproduction steps. Remove secrets and private material before attaching screenshots, logs, or excerpts to [GitHub Issues](https://github.com/makesynt/seqvio-studio/issues).
