
import java.util.*;

public class FibDp {
    public static void main(String[] args) {
        Scanner sin = new Scanner(System.in);
        System.out.println("Enter n value:");
        int n = sin.nextInt();
        System.out.println(dpfib(n));
        // int[] dp = new int[n];
        // int ans = dpfib(n);
        // System.out.println(ans + " ");

    }

    public static int dpfib(int n) {

        if (n == 0 || n == 1) {
            return n;
        }

        int[] dp = new int[n + 1];

        dp[0] = 0;
        dp[1] = 1;

        for (int i = 2; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }

        return dp[n];

        // if (n <= 1) {
        // return n;
        // }

        // return dpfib(n - 1) + dpfib(n - 2);

    }
}
