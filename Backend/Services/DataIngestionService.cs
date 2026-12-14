using PortfolioManagementSystem.Data;
using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public class DataIngestionService : IDataIngestionService
    {
        private readonly JsonDataRepository _repository;

        public DataIngestionService(JsonDataRepository repository)
        {
            _repository = repository;
        }

        public async Task<List<DataSource>> GetDataSourcesAsync()
        {
            return await _repository.ReadAsync<DataSource>("data-sources.json");
        }

        public async Task<DataSource> CreateDataSourceAsync(DataSource source)
        {
            var sources = await GetDataSourcesAsync();
            source.Id = sources.Any() ? sources.Max(s => s.Id) + 1 : 1;
            sources.Add(source);
            await _repository.WriteAsync("data-sources.json", sources);
            return source;
        }

        public async Task<DataSource> UpdateDataSourceAsync(int id, DataSource source)
        {
            var sources = await GetDataSourcesAsync();
            var existing = sources.FirstOrDefault(s => s.Id == id);
            if (existing != null)
            {
                existing.Name = source.Name;
                existing.Type = source.Type;
                existing.ConnectionString = source.ConnectionString;
                existing.IsActive = source.IsActive;
                await _repository.WriteAsync("data-sources.json", sources);
            }
            return existing!;
        }

        public async Task DeleteDataSourceAsync(int id)
        {
            var sources = await GetDataSourcesAsync();
            sources.RemoveAll(s => s.Id == id);
            await _repository.WriteAsync("data-sources.json", sources);
        }

        public async Task<List<IngestionPipeline>> GetPipelinesAsync()
        {
            return await _repository.ReadAsync<IngestionPipeline>("ingestion-pipelines.json");
        }

        public async Task<IngestionPipeline> CreatePipelineAsync(IngestionPipeline pipeline)
        {
            var pipelines = await GetPipelinesAsync();
            pipeline.Id = pipelines.Any() ? pipelines.Max(p => p.Id) + 1 : 1;
            pipeline.Status = "Created";
            pipelines.Add(pipeline);
            await _repository.WriteAsync("ingestion-pipelines.json", pipelines);
            return pipeline;
        }

        public async Task ActivatePipelineAsync(int id)
        {
            var pipelines = await GetPipelinesAsync();
            var pipeline = pipelines.FirstOrDefault(p => p.Id == id);
            if (pipeline != null)
            {
                pipeline.Status = "Active";
                await _repository.WriteAsync("ingestion-pipelines.json", pipelines);
            }
        }

        public async Task<IngestionResult> RunPipelineAsync(int id)
        {
            var result = new IngestionResult
            {
                PipelineId = id,
                RecordsProcessed = 100,
                RecordsValid = 95,
                RecordsInvalid = 5,
                Errors = new List<string>(),
                Timestamp = DateTime.UtcNow
            };

            var history = await _repository.ReadAsync<IngestionResult>("ingestion-history.json");
            history.Add(result);
            await _repository.WriteAsync("ingestion-history.json", history);

            return result;
        }

        public async Task<List<IngestionResult>> GetIngestionHistoryAsync(int pipelineId)
        {
            var history = await _repository.ReadAsync<IngestionResult>("ingestion-history.json");
            return history.Where(h => h.PipelineId == pipelineId).ToList();
        }
    }
}