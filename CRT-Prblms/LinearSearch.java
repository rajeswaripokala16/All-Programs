public class LinearSearch {
    public static void main(String[] args) {
        int[] arr = { 1, 2, 3, 4, 5, 6, 7 };
        int target = 5;
        for (int i = 0; i < arr.length - 1; i++) {
            if (arr[i] == target) {
                System.out.println("Element will be found:");
            }
        }

        System.out.println("Element will not found");

    }
}
