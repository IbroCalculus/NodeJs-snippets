/*
NPM (Node Package Manager) is the default package management tool distributed with Node.js.
npm (Node Package Manager) is the Node.js equivalent of Python's pip. 
Whereas Python libraries are hosted on PyPI (Python Package Index). Node.js libraries are hosted on the npm registry.
The NPM Registry is an online repository where developers publish JavaScript packages.


npm list -g --depth=0   // view all installed packages globally. NB: --depth=0: Limits the output to only top-level dependencies (ignores nested dependencies). It can be omitted.
npm list --depth=0      // view all installed packages locally 


============== What is a package? ==============
A package is reusable code distributed for installation and use in other projects.
Example: 
  lodash	        Utility functions
  axios	          HTTP requests
  express	        Node.js web framework
  dayjs	          Date manipulation
  react	          Building user interfaces
  mongoose	      MongoDB object modeling

For example, instead of implementing HTTP request functionality yourself, you can install Axios: npm install axios
Then use it:

    const axios = require('axios');

    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        console.log(response.data);
      });



============ INSTALLING PACKAGE (CHECK ALSO: dependencies.txt) ==============

npm init -y       // Use this when initialising a new nodejs project in a folder. It will create a package.json file in your current directory.
npm install       // This is useful for an existing project with a package.json file. It will install the package(s) from the current directory listed in package.json. It will also create a node_modules folder in the working directory.
npm install <package_name>                                              OR npm i <package_name>
    npm install express@5.1.0                                           Installing a specific version
    npm install <package1_name> <package2_name> <package3_name>         Installing multiple packages

package.json file becomes something like:

      "dependencies": {
        "express": "...",
        "mysql2": "...",
        "zod": "..."
      }


---------- npm commands ----------
  cmd > npm uninstall lodash                                                      # Uninstall a package locally
  cmd > npm outdated  (FOR LOCAL),             npm outdated -g (FOR GLOBAL)       # Check for outdated packages
  cmd > npm update <package_name> (FOR LOCAL), npm update -g <package_name>       # Update an outdated packages
  cmd > npm update  (FOR LOCAL), npm update -g  (FOR GLOBAL)                      # Update all outdated package
  cmd > npm list -g --depth=0                                # List all globally installed packages. --depth=0 means only show top-level packages.
  cmd > npm list --depth=0                                   # List all locally installed packages.
  cmd > npm root -g                                   # Show the path to the global node_modules directory. (This is where npm installs global packages.)

  NB: Global vs Local Packages: 
  Global packages are installed in the global node_modules directory, while local packages are installed in the project's node_modules directory.

---------- NPM vs NPX ------------
NPM installs and manages packages, while NPX executes package binaries without requiring a permanent global installation.
npx allows you to execute packages/tools, often without permanently installing them globally.



================= Global vs Local Packages ==================
Global packages are installed in the global node_modules directory, which is not part of your project.
Local packages are installed in the project's node_modules directory, which is part of your project.

cmd > npm install -g some-package           ( The -g means global. )
cmd > npm install some-package              ( This installs the package locally. )



=================== npm commands ===================
npm init ...    (Used to create a new Node.js project. It will create a package.json file in your current directory.)
npm create ...  (Used to create a new project (e.g., vite) from a template.)




======================= npm scripts =======================
package.json can contain a "scripts" section that defines custom commands for your project. These scripts can be run using npm run <script_name>.
For example, you can define a script to start your application or run tests. Here's an example of a "scripts" section in package.json:

    "scripts": {
        "start": "node index.js",       # npm run start: will execute index.js in nodejs
        "lint": "eslint ."              # npm run lint: will execute eslint on the current directory
    }

------------------- To run a script -------------------

    cmd > npm run lint
    cmd > npm run start


 */
