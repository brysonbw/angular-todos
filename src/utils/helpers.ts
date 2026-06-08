function GUUID(): string {
  if (crypto && typeof crypto?.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  // Fallback
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export { GUUID };
