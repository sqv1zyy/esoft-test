function isValidBrackets(s) {
  if (s.length % 2 !== 0) {
    return false;
  }

  const pairs = {
    ')': '(',
    ']': '[',
    '}': '{',
  };

  const stack = [];

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];

    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (ch in pairs) {
      if (stack.length === 0 || stack.pop() !== pairs[ch]) {
        return false;
      }
    } else {
      return false;
    }
  }

  return stack.length === 0;
}

module.exports = { isValidBrackets };