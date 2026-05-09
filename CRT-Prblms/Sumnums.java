
import java.util.*;

public class Sumnums {
    public static void main(String[] args) {
        Scanner sin = new Scanner(System.in);
        System.out.println("Enter a num:");
        int num = sin.nextInt();

        int sum = 0;
        for (int i = 1; i <= num; i++) {
            sum = sum + i;

        }

        System.out.println(sum);

    }
}
