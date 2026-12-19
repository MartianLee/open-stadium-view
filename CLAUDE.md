# Open Stadium View working rules

1. Do only the first open ticket in the [ticket queue](docs/superpowers/plans/2026-12-16-stadium-view.md). Check the related sections of the [design](docs/design.md) and the handoff notes. After verification, update only that ticket and stop. Do not run the next ticket, call yourself recursively, or start separate agents.
2. Use Vite + React + TypeScript + Three.js, npm and Vitest. Keep existing documents and add only the configuration files you need. When you add the first file to a folder, remove its .gitkeep.
3. Do not use ticket sellers' seating charts, photos of the view from seats, private drawings, or live booking and price data. For real venues, use only figures from public sources. Record the sources and whether each value is confirmed, calculated or estimated in `docs/venues/`, then generate the venue from our own parameters and basic shapes. Databases, servers and photo uploads are out of scope.
4. Manage the selection with a single seat ID. The UI must not read seeds directly or recompute coordinates. Obstacle rendering and verdicts use the same meshes.
5. Write tests first for coordinates and verdicts. When you finish, report the test, build and browser results separately. Do not check off anything you could not run, and record why.
