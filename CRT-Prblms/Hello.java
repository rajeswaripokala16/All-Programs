import java.util.*;

class Hello {
    public static void main(String[] args) {

        int[] arr = { 2, 5, 6, 8, 9, 5, 4, 3, 2, 4, 4, 6 };
        Arrays.sort(arr);
        int cnt = 1;
        for (int i = 1; i <= arr.length; i++) {
            if (i < arr.length && arr[i] == arr[i - 1]) {
                cnt++;
            } else {
                System.out.println(arr[i - 1] + "->" + cnt);
                cnt = 1;

            }
        }

    }
}