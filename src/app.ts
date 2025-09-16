import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import { router } from './controllers/controller';

const app = new Koa();
app.use(bodyParser());
app.use(router.routes());
app.use(router.allowedMethods());

export default app;
