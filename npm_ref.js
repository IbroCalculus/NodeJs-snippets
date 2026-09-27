/*
npm (Node Package Manager) is the Node.js equivalent of Python's pip. 
Whereas Python libraries are hosted on PyPI (Python Package Index). Node.js libraries are hosted on the npm registry.


npm list -g --depth=0   // view all installed packages globally. NB: --depth=0: Limits the output to only top-level dependencies (ignores nested dependencies). It can be omitted.
npm list --depth=0      // view all installed packages locally 

============ INSTALLING PACKAGE (CHECK ALSO: dependencies.txt) ==============

npm install       // This will install the package in the current directory listed in package.json. It will also create a node_modules folder in the working directory.
npm install <package_name>                                          OR npm i <package_name>
npm install express@5.1.0                                           Installing a specific version
npm install <package1_name> <package2_name> <package3_name>         Installing multiple packages

package.json file becomes something like:

      "dependencies": {
        "express": "...",
        "mysql2": "...",
        "zod": "..."
      }


---------- UNINSTALLING A PACKAGE ----------
  cmd > npm uninstall lodash   
  
  
---------- Updating Packages ---------- 
  cmd > npm update

---------- Outdated Packages (Inspect outdated packages) ----------
  cmd > npm outdated


---------- NPX ------------
npx allows you to execute packages/tools, often without permanently installing them globally.



================= Global vs Local Packages ==================
Global packages are installed in the global node_modules directory, which is not part of your project.
Local packages are installed in the project's node_modules directory, which is part of your project.

cmd > npm install -g some-package           ( The -g means global. )
cmd > npm install some-package              ( This installs the package locally. )




 */
