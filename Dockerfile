FROM nginx:alpine
COPY *.html /usr/share/nginx/html/
COPY cnc-for-aerospace.html /usr/share/nginx/html/index.html
