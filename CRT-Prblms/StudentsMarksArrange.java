public class StudentsMarksArrange {
    public static void main(String[] args) {

        int[] Students = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };

        for (int i = 0; i < Students.length - 1; i++) {
            for (int j = 0; j < Students.length - i - 1; j++) {
                if (Students[j] > Students[j + 1]) {
                    int temp = Students[j];
                    Students[j] = Students[j + 1];
                    Students[j + 1] = temp;
                }
            }
        }

        for (int i = 0; i < Students.length; i++) {
            System.out.println(Students[i] + " ");
        }

    }
}
