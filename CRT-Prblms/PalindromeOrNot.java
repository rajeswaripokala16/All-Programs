public class PalindromeOrNot {
    public static void main(String[] args) {
        int rev = 0;
        int num = 12345;
        while (num != 0) {
            int rem = num % 10;
            rev = (rev * 10) + rem;
            num /= 10;
        }

        if (num == rev) {
            System.out.println("Num is Palindrome:" + rev);
        } else {
            System.out.println("Not a Palindrome:" + rev);
        }

    }
}
