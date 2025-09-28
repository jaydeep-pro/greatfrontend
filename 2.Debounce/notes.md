Debouncing & Throttling in JavaScript
1. Definitions & Key Terms

Debouncing → Ensures a function is executed only after a certain period of inactivity.

Throttling → Ensures a function is executed at most once in a given time interval, no matter how many times it’s triggered.

Key Terms:

High-frequency events: Browser events like scroll, resize, input, mousemove which can fire dozens/hundreds of times per second.

Callback: The function we want to optimize (e.g., API call, DOM update).

Timer: Mechanism (setTimeout, Date.now, or requestAnimationFrame) to control execution.

2. Deep Explanation
🔹 Debouncing

Think of a person typing: you don’t want to send an API request on every keystroke.

Debounce waits until the user stops typing for X ms, then fires the function.

If another event comes before X ms passes, the timer resets.

Effect: collapse multiple events into one final execution.

🔹 Throttling

Imagine someone scrolling continuously. You may want to update a position indicator, but not on every scroll pixel movement.

Throttle ensures the callback runs once every X ms, ignoring extra triggers.

Effect: spread out executions at controlled intervals.

👉 Core difference:

Debounce = wait until silence, then run once.

Throttle = run at intervals, no matter what.

3. Code Examples
(a) Debounce – minimal
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer); // reset if called again
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Usage
const logInput = debounce((e) => console.log(e.target.value), 500);
document.getElementById("search").addEventListener("input", logInput);


👉 Executes only after 500ms of no new typing.

(b) Throttle – minimal
function throttle(fn, limit) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

// Usage
const logScroll = throttle(() => console.log("scrolling..."), 1000);
window.addEventListener("scroll", logScroll);


👉 Executes once per second, no matter how many scrolls happen.

(c) Intermediate – Using both
// API search: debounce (user stops typing)
searchInput.addEventListener("input", debounce(fetchResults, 300));

// Infinite scroll: throttle (limit API calls per second)
window.addEventListener("scroll", throttle(loadMore, 1000));

4. Debugging & Common Pitfalls

Debounce pitfall: Function never fires if user keeps interacting within the delay window. (Sometimes you want immediate mode debounce to fire on the leading edge.)

Throttle pitfall: If interval is too long, UI feels unresponsive; too short, defeats the purpose.

Forgetting fn.apply(this, args) → breaks context and arguments.

5. Performance & Best Practices

Prefer debounce for input fields, resize, autocomplete.

Prefer throttle for scroll, mousemove, resize with continuous interaction.

In React, wrap with useCallback to avoid re-creating debounced/throttled functions every render.

Use libraries like lodash.debounce and lodash.throttle for reliability.

6. Security & Accessibility Notes

Security: These techniques don’t add security directly, but they prevent accidental DoS-like behavior from excessive events flooding APIs.

Accessibility: Avoid over-throttling UI updates (like input feedback), as it can confuse users relying on assistive tech.

7. Interview Answer (Memorize This)

Debouncing and throttling are optimization techniques for high-frequency events in JavaScript.
Debounce ensures a function runs after a pause in events, useful for text input or resize. Throttle ensures a function runs at most once per time interval, useful for scroll or mousemove. Internally, debounce resets a timer with every call, while throttle tracks last execution time. They prevent unnecessary computations, improve performance, and enhance user experience.

8. Quick Summary & Key Takeaways

Debounce → wait until done → collapse multiple events → good for final actions like search.

Throttle → regulate → run at fixed rate → good for continuous actions like scroll.

Both improve performance, UX, and network efficiency.

9. Cheat Sheet
Feature	Debounce	Throttle
Definition	Fires after inactivity (delay passes)	Fires at fixed intervals
Best Use	Search, resize, input	Scroll, mousemove, window resize
Internals	setTimeout reset every call	Track last execution time
Edge Options	Leading/trailing calls	Leading/trailing calls