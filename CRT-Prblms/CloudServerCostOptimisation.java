public class CloudServerCostOptimisation {

    public static void main(String[] args) {
        int[] costs = { 10, 15, 20 };
        int n = 3;
        int totalCost = 0;

        for (int i = 0; i < n; i++) {
            totalCost += costs[i];
        }

        System.out.println("Total cost of cloud servers: " + totalCost);

    }

}
