import { defineHandler } from 'nitro';

export default defineHandler(async () => {
  return { status: 'ok' };
});
