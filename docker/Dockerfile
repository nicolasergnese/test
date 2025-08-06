FROM node:10.21.0-alpine3.11 as build-stage
WORKDIR /app

COPY app/package*.json ./
COPY app/.env.template ./.env
COPY app/jvjr-entrypoint.sh .
COPY app/jvjr-env.json .
RUN npm install
COPY app ./
RUN npm run build

FROM registry.opsilab.eng.it/nginx:stable-alpine as production-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html/[prj-name]

COPY --from=build-stage /app/jvjr-entrypoint.sh /
COPY --from=build-stage /app/jvjr-env.json /
RUN chmod a+x jvjr-entrypoint.sh; chmod -R a+rw /usr/share/nginx
EXPOSE 8080

ENTRYPOINT [ "/jvjr-entrypoint.sh", "/usr/share/nginx/html/[prj-name]/js", "[prj-name]", "app" ]
CMD ["nginx", "-g", "daemon off;"]
