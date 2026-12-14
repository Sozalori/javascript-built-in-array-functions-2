function isPalindrome(string) {
  // Start coding here
  const word = string.trim();
  const reversedWord = word.split("").reverse().join("");

  return word === reversedWord;
}

//Example case
console.log(isPalindrome("reviver"));// true
console.log(isPalindrome("บวบ"));// true
console.log(isPalindrome("deliver"));// false