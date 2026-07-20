const fibs = (num) => {
  if (num < 1) return [];

  let fibsArr = [];
  for (let i = 1; i <= num; i++) {
    if (i > 2) {
      fibsArr[i - 1] = fibsArr[i - 2] + fibsArr[i - 3];
    } else {
      fibsArr[i - 1] = i - 1;
    }
  }

  return fibsArr;
};

const fibsRec = (num, arr = []) => {
  if (num == 0) return [];
  if (num == 1) {
    arr[0] = 0;
    return arr;
  }
  if (num == 2) {
    arr[0] = 0;
    arr[1] = 1;
    return arr;
  }
  fibsRec(num - 1, arr);
  arr[num - 1] = arr[num - 2] + arr[num - 3];
  return arr;
};

export { fibs, fibsRec };
