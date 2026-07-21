const merge = (arr, low, mid, high) => {
  let left = low;
  let right = mid + 1;
  let tempArr = [];

  // Merge elements
  while (left <= mid && right <= high) {
    if (arr[left] <= arr[right]) {
      tempArr.push(arr[left++]);
    } else {
      tempArr.push(arr[right++]);
    }
  }

  // Fill remaining elements
  while (left <= mid) {
    tempArr.push(arr[left++]);
  }

  while (right <= high) {
    tempArr.push(arr[right++]);
  }

  // Copy from tempArr -> arr
  for (let i = 0; i < tempArr.length; i++) {
    arr[low + i] = tempArr[i];
  }
};

const mergeSort = (arr, low = 0, high = arr.length - 1) => {
  if (low < high) {
    const mid = Math.floor((low + high) / 2);
    mergeSort(arr, low, mid);
    mergeSort(arr, mid + 1, high);
    merge(arr, low, mid, high);
  }
  return arr;
};

export { mergeSort };
