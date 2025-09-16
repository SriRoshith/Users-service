import Router from 'koa-router';
import User from '../models/User';
import Koa from 'koa';
import { ParameterizedContext } from 'koa';
export const router = new Router({ prefix: '/users' });

router.post('/', async (ctx: ParameterizedContext<any, any, { name: string; email: string }>) => {
  const { name, email } = ctx.request.body;
  const user = await User.create({ name, email });
  ctx.status = 201;
  ctx.body = user;
});
router.get('/:id', async (ctx) => {
  console.log('Fetching user with id:', ctx.params.id);
  const user = await User.findById(ctx.params.id);
  if (!user) ctx.throw(404, 'User not found');
  ctx.body = user;
});

router.get('/', async (ctx) => {
  ctx.body = await User.find().limit(50);
});

router.put('/:id', async (ctx: ParameterizedContext<any, any, { name?: string; email?: string }>) => {
  const update = ctx.request.body as Partial<{ name: string; email: string }>;
  const user = await User.findByIdAndUpdate(ctx.params.id, update, { new: true });
  if (!user) ctx.throw(404);
  ctx.body = user;
});

router.delete('/:id', async (ctx) => {
  await User.findByIdAndDelete(ctx.params.id);
  ctx.status = 204;
});
