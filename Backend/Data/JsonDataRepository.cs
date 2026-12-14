using System.Text.Json;
using Microsoft.Extensions.Configuration;

namespace PortfolioManagementSystem.Data
{
    public class JsonDataRepository
    {
        private readonly string _basePath;
        private readonly JsonSerializerOptions _jsonOptions;

        public JsonDataRepository(IConfiguration configuration)
        {
            _basePath = configuration["DataStorage:BasePath"] ?? "Data";
            if (!Directory.Exists(_basePath))
            {
                Directory.CreateDirectory(_basePath);
            }

            _jsonOptions = new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true,
                WriteIndented = true
            };
        }

        public async Task<List<T>> ReadAsync<T>(string fileName)
        {
            var filePath = Path.Combine(_basePath, fileName);
            if (!File.Exists(filePath))
            {
                return new List<T>();
            }

            var json = await File.ReadAllTextAsync(filePath);
            return JsonSerializer.Deserialize<List<T>>(json, _jsonOptions) ?? new List<T>();
        }

        public async Task WriteAsync<T>(string fileName, List<T> data)
        {
            var filePath = Path.Combine(_basePath, fileName);
            var json = JsonSerializer.Serialize(data, _jsonOptions);
            await File.WriteAllTextAsync(filePath, json);
        }

        public async Task<T?> ReadSingleAsync<T>(string fileName)
        {
            var filePath = Path.Combine(_basePath, fileName);
            if (!File.Exists(filePath))
            {
                return default;
            }

            var json = await File.ReadAllTextAsync(filePath);
            return JsonSerializer.Deserialize<T>(json, _jsonOptions);
        }

        public async Task WriteSingleAsync<T>(string fileName, T data)
        {
            var filePath = Path.Combine(_basePath, fileName);
            var json = JsonSerializer.Serialize(data, _jsonOptions);
            await File.WriteAllTextAsync(filePath, json);
        }
    }
}