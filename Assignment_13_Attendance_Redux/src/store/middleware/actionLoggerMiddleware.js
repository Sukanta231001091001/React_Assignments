import { logAction } from '../../features/analytics/analyticsSlice';

export const actionLoggerMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  if (action && typeof action.type === 'string' && !action.type.startsWith('analytics/')) {
    const phase = action.type.endsWith('/pending')
      ? 'pending'
      : action.type.endsWith('/fulfilled')
      ? 'fulfilled'
      : action.type.endsWith('/rejected')
      ? 'rejected'
      : 'action';

    store.dispatch(
      logAction({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        type: action.type,
        phase,
        time: new Date().toLocaleTimeString(),
        detail:
          action.payload && typeof action.payload === 'object'
            ? Array.isArray(action.payload)
              ? `Array(${action.payload.length})`
              : Object.keys(action.payload).slice(0, 4).join(', ')
            : action.payload !== undefined
            ? String(action.payload)
            : '—'
      })
    );
  }

  return result;
};
