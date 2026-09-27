/*

A module is a reusable piece of code that can expose functionality to other parts of your application.
It can be your custom codes or third-party libraries. They get imported into a project file

Modules can be imported in two ways: 
1. Using CommonJS (require / module.exports):                       i.e; const math = require("./modules.js");
2. Using ES6 Modules (import / export) (Modern and RECOMMENDED):    i.e; import { sum } from "./modules.js";

NB: To enable Es6 import statement, add "type": "module" in package.json file
    To enable CommonJS, either remove "type" property from package.json file, or make it "type": "commonjs"


==================== Examples (Creating your own modules and importing) ====================

====== 1. Using CommonJS ======

-------------- a. Export (math.js) --------------
      function add(a, b) {
        return a + b;
      }

      function subtract(a, b) {
        return a - b;
      }

      // Export as an object
      module.exports = { add, subtract };


-------------- b. Import (main.js) --------------
    // Import the entire module object
    const math = require("./math");

    console.log(math.add(5, 3));      // 8
    console.log(math.subtract(5, 3)); // 2

    // Or destructure directly
    const { add } = require("./math");
    console.log(add(10, 4));          // 14


====== 2. Using Es6 Modules ======

-------------- a. Export (math.js) --------------
    // Named exports
    export function add(a, b) {
      return a + b;
    }

    export function subtract(a, b) {
      return a - b;
    }



    // Optional: Default export (one per file)
    export default function multiply(a, b) {
      return a * b;
    }



-------------- b. Import (main.js) --------------
    // Named imports (must use curly braces and match names exactly)
    import { add, subtract } from "./math.js";

    // Default import (no braces, name can be anything)
    import multiply from "./math.js";

    console.log(add(5, 3));        // 8
    console.log(subtract(5, 3));   // 2
    console.log(multiply(5, 3));   // 15



============================ Example 2 (Using built-in modules) ==================
    import fs from "node:fs";
    import path from "node:path";
    import os from "node:os";
    import crypto from "node:crypto";



============================ Example 3 (Using third-party modules) ==================
    import express from "express";              (npm install express)
    import bodyParser from "body-parser";       (npm install body-parser)




 */
