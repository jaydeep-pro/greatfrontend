function debounce<T extends (...args: any[]) => any>(fn: T, delay: number): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null;

  return function (...args: Parameters<T>): void {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// Usage example
const logInput = debounce((value: string) => console.log(value), 500);

const input = document.getElementById("search") as HTMLInputElement;
input.addEventListener("input", (e) => logInput((e.target as HTMLInputElement).value));
