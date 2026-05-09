import java.util.Scanner;

public class CountDigitsnum {

    public static void main(String[] args) {
        Scanner sin = new Scanner(System.in);
        System.out.println("Enter n val:");
        int n = sin.nextInt();
        int cnt = 0;
        while (n != 0) {
            int rem = n % 10;
            cnt++;
            n /= 10;
        }

        System.out.println("Cnt in a digits:" + cnt);
    }

}
