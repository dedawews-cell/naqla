import com.sun.net.httpserver.HttpServer;
import java.net.InetSocketAddress;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

public class Naqla {
    public static void main(String[] args) throws Exception {
        var types = Map.of("club.js","text/javascript","language.js","text/javascript","sw.js","text/javascript","chess.js","text/javascript","manifest.webmanifest","application/manifest+json","icon192.png","image/png","icon512.png","image/png","index.html","text/html","app.js","text/javascript","style.css","text/css");
        var server = HttpServer.create(new InetSocketAddress("127.0.0.1",8795),0);
        server.createContext("/", exchange -> {
            try (exchange) {
                String path = exchange.getRequestURI().getPath();
                String file = path.equals("/") ? "index.html" : path.substring(1);
                if (!types.containsKey(file)) {
                    exchange.sendResponseHeaders(404,-1);
                    return;
                }
                byte[] data = Files.readAllBytes(Path.of(file));
                exchange.getResponseHeaders().set("Content-Type",types.get(file) + (file.endsWith(".png") ? "" : "; charset=utf-8"));
                exchange.sendResponseHeaders(200,data.length);
                exchange.getResponseBody().write(data);
            }
        });
        server.start();
        System.out.println("http://127.0.0.1:8795");
    }
}



