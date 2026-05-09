
import java.util.*;
import java.util.Arrays;

public class BinaryCheck {
    public static void main(String[] args) {
        int[] arr = { 3, 6, 7, 9, 8, 10, 5, 4 }; // 0, 1, 2, 3, 4, 5, 6, 7
        int target = 10;
        int len = arr.length;

        int left = 0;
        int right = len - 1;
        boolean search = false;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) {
                search = true;
                break;

            } else if (arr[mid] < target) {
                left = mid + 1;

            } else {
                right = mid - 1;

            }
        }

        if (!search) {
            System.out.println("Element not found.");
        } else {
            System.out.println("Element found");
        }

    }
}

// System.out.println(Arrays.binarySearch(arr, target));
// public static void Binarysearch(int[] arr, int target, int len) {
// int left = 0;
// int right = len - 1;
// boolean search = false;
// while (left <= right) {
// int mid = left + (right - left) / 2;
// if (arr[mid] == target) {
// search = true;
// break;

// } else if (arr[mid] < target) {
// left = mid + 1;

// } else {
// right = mid - 1;

// }
// }

// if (!search) {
// System.out.println("Element not found.");
// } else {
// System.out.println("Element found");
// }

// // if (!search) {
// // System.out.println("Element will be found at idx:");
// // }
// // return -1;
// }
// }
