"use strict";
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get the file URL of the current module
const __filename = fileURLToPath(import.meta.url);

// Derive the directory name
const __dirname = dirname(__filename);

export default [
    {
        context: __dirname,
        entry: "./src/fxp.js",
        mode: "development",
        devtool: "source-map",
        output: {
            path: __dirname,
            filename: "./lib/fxp.mjs",
            library: {
                type: "module"
            }
        },
        experiments: {
            outputModule: true
        },
        module: {
            rules: [
                {
                    test: /\.js$/,
                    loader: "babel-loader"
                }
            ]
        },
        target: "web"
    }
];