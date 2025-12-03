## instructions

Do this from the project folder. The Docker setup will build the React app and serve it with `nginx`.


- Image name: `fitkowsky_mike_ui_garden_build_checks`
- Container name: `fitkowsky_mike_coding_assignment13`
- Host port: `8018` → container port `80`
- Container working dir: `/fitkowsky_mike_ui_garden_build_checks`

Build the image:

```bash
docker build -t fitkowsky_mike_ui_garden_build_checks .
```

Run the site on localhost:8018:

```bash
docker run --name fitkowsky_mike_coding_assignment13 -p 8018:80 -d fitkowsky_mike_ui_garden_build_checks
```

Open your browser to: http://localhost:8018

To stop and remove the container:

```bash
docker stop fitkowsky_mike_coding_assignment13
docker rm fitkowsky_mike_coding_assignment13
```

To remove the image if you want:

```bash
docker rmi fitkowsky_mike_ui_garden_build_checks
```
