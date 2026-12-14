using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public interface IDataIngestionService
    {
        Task<List<DataSource>> GetDataSourcesAsync();
        Task<DataSource> CreateDataSourceAsync(DataSource source);
        Task<DataSource> UpdateDataSourceAsync(int id, DataSource source);
        Task DeleteDataSourceAsync(int id);
        Task<List<IngestionPipeline>> GetPipelinesAsync();
        Task<IngestionPipeline> CreatePipelineAsync(IngestionPipeline pipeline);
        Task ActivatePipelineAsync(int id);
        Task<IngestionResult> RunPipelineAsync(int id);
        Task<List<IngestionResult>> GetIngestionHistoryAsync(int pipelineId);
    }
}