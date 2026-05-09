
import java.util.*;
import java.util.Map;
import java.util.HashMap;

public class HashMapEx {
    public static void main(String[] args) {
        HashMap<Integer, String> hmap = new HashMap<>();
        String hm = "Raj";
        System.out.println(hm.hashCode());

        hmap.put(101, "Raji");
        hmap.put(102, "Yashu");
        hmap.put(103, "Lucky");

        System.out.println(hmap);

    }
}
