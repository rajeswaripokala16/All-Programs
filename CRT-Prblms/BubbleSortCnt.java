public class BubbleSortCnt {
    public static void main(String[] args) {
        int[] arr = { 5, 6, 7, 8, 4, 3, 2, 1 };
        int curr = arr[0];
        int cnt = 0;
        for (int i = 0; i < arr.length - 1; i++) {
            for (int j = 0; j < arr.length - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    cnt++;
                }
            }
        }

        System.out.println("Count of swaps: " + cnt);

    }
}
