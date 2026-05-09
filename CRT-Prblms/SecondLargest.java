public class SecondLargest {
    public static void main(String[] args) {
        int[] arr = { 2, 5, 7, 9, 8, 1, 3, 4 }; // 1 2 3 4 5 7 8 9
        int largest = Integer.MIN_VALUE;
        int secsmallest = Integer.MIN_VALUE;
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] > largest) {
                secsmallest = largest;
                largest = arr[i];
            } else if (arr[i] > secsmallest && arr[i] != largest) {
                secsmallest = arr[i];
            }
        }

        System.out.println("Second Smallest Ele is :" + secsmallest); // Ans: 8
    }
}
