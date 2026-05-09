public class Cntnumsdigit {
    public static void main(String[] args) {
        int rev = 0;
        int num = 12345;
        int cnt = 0;
        while (num != 0) {
            int rem = num % 10;
            cnt++;
            num /= 10;
        }
        System.out.println("Given Num Cnt is:" + cnt);
    }
}
