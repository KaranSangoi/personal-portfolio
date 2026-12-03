#!/usr/bin/env node
// Runs the Tina CLI without the old "esm" loader, which breaks on Node 20+.
require("@tinacms/cli/dist").init(process.argv);
