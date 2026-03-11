namespace Shiron.HonamiSystem.Server.Services;

public interface IDatabaseService {
    string BuildConnectionString();
}

public class DatabaseService(IConfiguration config) : IDatabaseService {
    public string BuildConnectionString() {
        var host = config["DB_HOST"] ?? "127.0.0.1";
        var port = config["DB_PORT"] ?? "5432";
        var dbName = config["DB_NAME"] ?? "honami_dev";
        var user = config["DB_USER"] ?? "honami_dev";
        var pass = config["DB_PASSWORD"] ?? "honami_dev";

        return $"Host={host};Port={port};Database={dbName};Username={user};Password={pass}";
    }
}
