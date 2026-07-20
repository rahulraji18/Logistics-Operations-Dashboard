import app from "./app";
import { initializeDatabase } from "./db";

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  await initializeDatabase();
  console.log(process.env.DATABASE_URL, 'process.env.DATABASE_URL')

  console.log(`Server running on port: ${PORT}`);
});