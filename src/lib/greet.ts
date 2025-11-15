export function greet(name: string): string {
  const now = new Date();
  return `Hello, ${name}! Today is ${now.toDateString()}.`;
}
