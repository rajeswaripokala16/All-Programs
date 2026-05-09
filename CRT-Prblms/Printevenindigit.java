public class Printevenindigit {
    public static void main(String[] args) {
        int rev = 0;
        int num = 12345;
        while (num != 0) {
            int rem = num % 10;
            if (rem % 2 == 0) {
                System.out.println("Even num in a digit:" + rem);
            }
            num /= 10;
        }
    }
}
