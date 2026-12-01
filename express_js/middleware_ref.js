/*
 Middleware in Express.js is a function that runs between the request coming from the client and the response being sent by the server.
 Middleware executes during the request-response cycle, typically before the endpoint (route handler) sends its response.
 However, middleware can also execute after a route handler if you explicitly register it that way.
 Middleware can be used to perform tasks such as logging, authentication, and authorization.

 Middleware can be applied globally to all routes, or it can be applied to specific routes.
 Globally: app.use(middlewareFunction);
 Specific: app.get('/route', middlewareFunction, routeHandler);

Middleware is useful for tasks that should happen during request processing.
Examples:
Middleware	            Purpose
express.json()	        Parses incoming JSON bodies
cors()	                Sets CORS response headers
Authentication	        Checks whether a user is authenticated
Logging	                Logs incoming requests
Validation	            Validates request data
Rate limiting	        Limits excessive requests


 In express.js, middleware is implemented as follows: app.use(function);
 E.g:
 app.use(express.json());  // Parses JSON request bodies
 app.use(express.urlencoded({ extended: true }));  // Parses form data
 app.use(express.static('public'));  // Serves static files

 CHECK: app.js in ejs_view_engine_ref as well on usage.

NB: There are third party middleware packages. E.g: hemet, passport, CORS, morgan,

*/


const express = require('express');
const cors = require('cors');                 // CORS middleware middleware package
const morgan = require('morgan');
const app = express();

app.use(cors());        // CORS middleware middleware package
app.use(morgan('dev')); // Logs requests to the console

// This will execute for every request
app.use((req, res, next) => {
    console.log(`New request made`);
    console.log(`host: ${req.host}`);
    console.log(`path: ${req.path}`);
    console.log(`Method: ${req.method}`);
    next();
});

/* 
OR, more readable:
const middlewareFunction = (req, res, next) => {
    console.log(`New request made`);
    console.log(`host: ${req.host}`);
    console.log(`path: ${req.path}`);
    console.log(`Method: ${req.method}`);
    next();
});

app.use(middlewareFunction);
*/

app.use((req, res, next) => {
    console.log("Second middleware");
    next();
});

const specificMiddleWareFunction = (req, res, next) => {
  console.log("This is a specific route's middleware");
  next();
};

/*
NB: next() tells Express: "I'm done with my current middleware. Continue processing the request."
    Without next(), the request will not proceed to the next handler unless the middleware sends a response or otherwise completes the request.
*/

// Middleware 3 - Runs **after** response is sent
// app.use((req, res, next) => {
//     res.on('finish', () => {
//         console.log("Final Middleware: Response sent to client");
//     });
//     next();
// });


app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {                    // 'finish' is called after middleware is finished
        const duration = Date.now() - start;
        console.log(`Request to ${req.path} took ${duration}ms`);
    });
    next();
});

app.get('/', (req, res) => {
    res.send('Hello Ibrahim! You are running');
});

app.get('/about', specificMiddleWareFunction, (req, res) => {
    res.send('About Page');
});




app.listen(3003, '127.0.0.1', () => {
    console.log('Listening on  127.0.0.1:3003');

}
);