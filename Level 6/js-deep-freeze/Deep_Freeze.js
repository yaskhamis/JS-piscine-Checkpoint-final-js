// I don't know why it didn't pass in the exam.

//function deepFreeze(obj) {
//  Object.values(obj).forEach((value) => {
//    if (typeof value === "object" && value !== null) deepFreeze(value);
//  });
//  return Object.freeze(obj);
//}

// might work?
function deepFreeze(obj) {
  if (Object.isFrozen(obj)) return obj; // primitives, null and already-frozen objects stop here
  Object.freeze(obj);
  Object.values(obj).forEach(deepFreeze);
  return obj;
}

const data = {
  user: "Alice",
  stats: {
    score: 100,
    achievements: ["gold", "silver"],
  },
};

deepFreeze(data);

data.user = "Bob"; // This should fail
data.stats.score = 200; // This should fail
data.stats.achievements.push("bronze"); // This should fail

console.log(data);
