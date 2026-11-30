/* 學生分組系統 — Worker 進入點
   /api/state、/api/action 走 D1；其餘交給靜態資源（public/）。 */
import { bad } from './lib.js';
import { handleState, handleAction, handlePeerEvalExport, handleInternalStudents } from './api.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      const db = env.DB;
      if (!db) return bad('D1 binding "DB" 未設定', 500);
      try {
        if (url.pathname === '/api/state' && request.method === 'GET') return await handleState(request, env, db);
        if (url.pathname === '/api/action' && request.method === 'POST') return await handleAction(request, env, db, await request.json());
        if (url.pathname === '/api/export/peer-eval' && request.method === 'GET') return await handlePeerEvalExport(request, env, db, url);
        if (url.pathname === '/api/internal/students' && request.method === 'GET') return await handleInternalStudents(request, env, db, url);
        return bad('Not found', 404);
      } catch (err) {
        console.error(err);
        return bad(String((err && err.stack) || (err && err.message) || err), 500);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
