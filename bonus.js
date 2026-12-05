// Write a function to find the longest common prefix string amongst an array of strings.
// If there is no common prefix, return an empty string "".

var longestCommonPrefix = function (strs) {

    if (strs.length === 0) {
        return "";
    }
    //                       frist word
    for (let i = 0; i < strs[0].length; i++) {

        let char = strs[0][i];  // chars of the frist word

        for (let j = 1; j < strs.length; j++) {
            if (strs[j][i] !== char) {
                return strs[0].slice(0, i);
            }
        }
    }
    return strs[0];
};

// test
// console.log(longestCommonPrefix(["flower", "flow", "flight"]));//fl
// console.log(longestCommonPrefix(["dog", "racecar", "car"]));// empty string
// console.log(longestCommonPrefix(["apple", "application", "apply"]));//appl