import { recordAction } from '../../features/analytics/analyticsSlice';

export const analyticsMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  if (action && typeof action.type === 'string' && !action.type.startsWith('analytics/')) {
    const status = action.type.endsWith('/pending')
      ? 'pending'
      : action.type.endsWith('/fulfilled')
      ? 'fulfilled'
      : action.type.endsWith('/rejected')
      ? 'rejected'
      : 'sync';

    store.dispatch(
      recordAction({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        type: action.type,
        status,
        timestamp: new Date().toLocaleTimeString(),
        meta:
          typeof action.payload === 'object' && action.payload !== null
            ? Array.isArray(action.payload)
              ? `Array(${action.payload.length})`
              : Object.keys(action.payload).slice(0, 4).join(', ') || 'object'
            : action.payload !== undefined
            ? String(action.payload)
            : '—'
      })
    );
  }

  return result;
};
