import Fastify from 'fastify';
import { registerRoutes } from './routes.js';

const app = Fastify({ logger: true });

app.get('/health', async () => ({ status: 'ok', service: 'sparki-api' }));
registerRoutes(app);

const start = async () => {
  try {
    await app.listen({ port: Number(process.env.PORT || 4000), host: '0.0.0.0' });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
