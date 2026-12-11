import http from "node:http";
import fs from "node:fs";

const server = http.createServer(
    (request, response) => {

        console.log(
            request.method,
            request.url
        );


        // =================================
        // GET /
        // Download HTML page
        // =================================

        if (request.method === "GET" &&
            request.url === "/") {

            fs.readFile(
                "pages/login.html",
                (error, data) => {

                    if (error) {

                        response.statusCode = 500;

                        response.end(
                            "Error loading page"
                        );

                        return;
                    }


                    response.writeHead(
                        200,
                        {
                            "Content-Type":
                                "text/html"
                        }
                    );

                    response.end(data);
                }
            );

            return;
        }

        if (request.method === "GET" &&
            request.url.endsWith(".html")) {

            const fileName =
                request.url.substring(1);

            fs.readFile(
                fileName,
                (error, data) => {

                    if (error) {

                        response.statusCode = 500;

                        response.end(
                            "Error loading page"
                        );

                        return;
                    }


                    response.writeHead(
                        200,
                        {
                            "Content-Type":
                                "text/html"
                        }
                    );

                    response.end(data);
                }
            );

            return;
        }

        // =================================
        // GET *.css
        // Download CSS file
        // =================================

        if (request.method === "GET" &&
            request.url.endsWith(".css")) {

            const fileName =
                request.url.substring(1);


            fs.readFile(
                fileName,
                (error, data) => {

                    if (error) {

                        response.statusCode =
                            404;

                        response.end(
                            "CSS file not found"
                        );

                        return;
                    }


                    response.writeHead(
                        200,
                        {
                            "Content-Type":
                                "text/css"
                        }
                    );


                    response.end(data);
                }
            );


            return;
        }



        // =================================
        // GET *.js
        // Download JavaScript file
        // =================================

        if (request.method === "GET" &&
            request.url.endsWith(".js")) {

            const fileName =
                request.url.substring(1);


            fs.readFile(
                fileName,
                (error, data) => {

                    if (error) {

                        response.statusCode =
                            404;

                        response.end(
                            "JavaScript file not found"
                        );

                        return;
                    }


                    response.writeHead(
                        200,
                        {
                            "Content-Type":
                                "text/javascript"
                        }
                    );


                    response.end(data);
                }
            );


            return;
        }
        response.statusCode = 404;


        response.end(
            "Page not found"
        );

    }
);

server.listen(
    3000,
    () => {

        console.log(
            "Server running at " +
            "http://localhost:3000"
        );

    }
);