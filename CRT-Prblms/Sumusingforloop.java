import java.util.Scanner;

public class Sumusingforloop {
    public static void main(String[] args) {
        Scanner sin = new Scanner(System.in);
        System.out.println("Enter a num");
        int num = sin.nextInt();
        int sum = 0;
        for (int i = 1; i <= num; i++) {
            sum += i;
        }
        System.out.println("Sum:" + sum);
    }
}
