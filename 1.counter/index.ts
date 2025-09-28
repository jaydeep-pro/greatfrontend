/**
 * 🔹 Problem Restatement

We need to implement a closure (makeCounter) that:

Accepts an optional integer initialValue.

Returns a function (counter).

Each time counter() is called:

First call → returns initialValue (or 0 if not given).

Each subsequent call → returns the next incremented integer.

🔹 Key Concepts

Closure → A function that "remembers" variables from its lexical scope, even after the outer function has returned.

State preservation → We need to persist the counter value across multiple function calls.

Default parameter → initialValue = 0 ensures the counter starts at 0 if nothing is passed.

🔹 Step-by-Step Approach

Accept initialValue in makeCounter.

Store this in a local variable count.

Return an inner function that:

Returns the current value of count.

Increments count for the next call.
 */

export default function makeCounter(initialValue = 0) {
  let count = initialValue;

  return function(){
    const current = count;
    count = count + 1;
    return current;
  }
}
