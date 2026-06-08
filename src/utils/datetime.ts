function currentYear(): string {
  const date = new Date();
  return date.getFullYear().toString();
}

function formatDate(input: string): string {
  return new Date(input).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export { currentYear, formatDate };
