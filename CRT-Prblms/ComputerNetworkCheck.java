// checking of every computer can connect to every other computer or not using BFS

import java.util.*;

public class ComputerNetworkCheck {
    private int V; // number of vertices (computers)
    private LinkedList<Integer> adjList; // adjacency list representation of the graph
    private boolean visited[]; // to keep track of visited vertices
    private Queue<Integer> queue; // to perform BFS

    public ComputerNetworkCheck(int V) {
        this.V = V;
        adjList = new LinkedList<>();
        visited = new boolean[V];
        queue = new LinkedList<>();
    }

    public void addEdge(int v, int w) {
        adjList.add(v);
        adjList.add(w);
    }

    public void BFS(int start) {
        visited[start] = true;
        queue.add(start);

        while (!queue.isEmpty()) {
            int current = queue.poll();
            System.out.print(current + " ");

            for (int i = 0; i < adjList.size(); i++) {
                if (adjList.get(i) == current) {
                    int neighbor = adjList.get(i + 1);
                    if (!visited[neighbor]) {
                        visited[neighbor] = true;
                        queue.add(neighbor);
                    }
                }
            }
        }
    }

    public static void main(String[] args) {
        ComputerNetworkCheck network = new ComputerNetworkCheck(5);
        network.addEdge(0, 1);
        network.addEdge(0, 2);
        network.addEdge(1, 3);
        network.addEdge(2, 4);

        System.out.println("BFS starting from vertex 0:");
        network.BFS(0);
    }
}
