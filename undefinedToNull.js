

/**
 * @param {any} arg
 * @returns {any}
 */
function undefinedToNull(arg) {
  if (arg === undefined) return null

  if (Array.isArray(arg)){
    return arg.map(item => undefinedToNull(item))
  }

  if (arg !== null && typeof arg === 'object'){
    const cleanObj = {}
    for(const key in arg){
      if (Object.hasOwn(arg, key)){
          cleanObj[key] = undefinedToNull(arg[key])
      }
    }
    return cleanObj
  }
  return arg
}


// Know about why we should not use Object.Entries() in this function?

const sample = {
  a: undefined, 
  b: { 
    c: { 
      d: undefined, 
      e: ['BFE.dev', undefined]
    } 
  }
};

console.log(undefinedToNull(sample))
