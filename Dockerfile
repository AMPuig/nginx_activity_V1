FROM docker.io/library/nginx:alpine

# Remove default nginx welcome page
RUN rm -rf /usr/share/nginx/html/*

# Copy your static site files into nginx's serving directory
COPY Puig_site.html /usr/share/nginx/html/index.html
COPY about_me.html /usr/share/nginx/html/about_me.html
COPY script.js /usr/share/nginx/html/script.js

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
