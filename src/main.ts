import app from "./app";
import { sequelize } from "./infrastructure/database/sequelize";
import { envSchema } from "./shared/schemas/env.schema";

let PORT = 3000;

(async () => {
  try {
    // Validate environment variables
    const envConfig = envSchema.parse(process.env);
    console.log('Environment variables validated successfully.');

    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Try to listen on port, if in use, try next port
    const server = app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

    server.on('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        console.log(`Port ${PORT} in use, trying ${PORT + 1}...`);
        PORT += 1;
        server.listen(PORT);
      } else {
        console.error('Server error:', err);
      }
    });
  } catch (error) {
    if (error instanceof Error) {
      console.error('Validation or connection error:', error.message);
    } else {
      console.error('Unknown error:', error);
    }
    process.exit(1);
  }
})();