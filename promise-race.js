/**
 * @param {Iterable<any>} promises
 * @return {Promise}
 */
function race(promises) {
  // Edge Case 1: Check if the input is null or not iterable
  if (!promises || typeof promises[Symbol.iterator] !== 'function') {
    return Promise.reject(new TypeError('Argument is not iterable'));
  }

  return new Promise((resolve, reject) => {
    let hasItems = false;

    for (const item of promises) {
      hasItems = true;
      Promise.resolve(item).then(resolve, reject);
    }

    // Edge Case 2: An empty iterable should remain pending forever.
    // Our loop won't execute, leaving the Promise pending, which is correct!
  });
}