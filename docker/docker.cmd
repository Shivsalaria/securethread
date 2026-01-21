
# PULL LATEST IMAGE UPDATE
 docker pull securethreadops2025/rtf-server:1.0.0

# FOR RUN DOCKER 
 docker compose -f docker-compose.yml -f docker-compose.local.yml up

# FOR STOP DOCKER 
docker compose -f docker-compose.yml -f docker-compose.local.yml down
