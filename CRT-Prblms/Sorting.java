import java.util.Scanner;

public class Sorting {
    public static void main(String[] args) {
        Scanner sin = new Scanner(System.in);
        System.out.println("Enter size of arr:");
        int n = sin.nextInt();
        int[] arr = new int[n];

        System.out.println("Enter u r arr elemets:");

        for (int i = 0; i < n; i++) {
            arr[i] = sin.nextInt();
        }

        for (int i = 0; i < n; i++) {
            System.out.println(arr[i] + " ");
        }

    }
}
