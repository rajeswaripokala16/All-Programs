import java.util.Scanner;

public class PrintAsciiValChar {
    public static void main(String[] args) {
        Scanner sin = new Scanner(System.in);
        System.out.println("Enter u r string:");
        String str = sin.nextLine();
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            System.out.println(+ch);
        }
    }
}
