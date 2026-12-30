FROM node:24.21.0-bookworm-slim
WORKDIR /lab
ENV NG_CLI_ANALYTICS=false
EXPOSE 4200
CMD ["npm","start","--","--host","0.0.0.0","--poll","750"]
