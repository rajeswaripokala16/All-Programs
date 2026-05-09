public class ClimbingStairs {
    public static void main(String[] args) {
        int n = 10;
        int a = 1;
        int b = 2;

        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }

        System.out.println(b);

    }
}
