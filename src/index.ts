import { createApp } from "./app/createApp";

async function startServer() {
  const app = await createApp();
  const port = 4000;

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/graphql`);
  });
}

startServer().catch((error: unknown) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
