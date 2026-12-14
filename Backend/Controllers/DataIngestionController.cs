using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioManagementSystem.Models;
using PortfolioManagementSystem.Services;

namespace PortfolioManagementSystem.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/data-ingestion")]
    public class DataIngestionController : ControllerBase
    {
        private readonly IDataIngestionService _service;

        public DataIngestionController(IDataIngestionService service)
        {
            _service = service;
        }

        [HttpGet("sources")]
        public async Task<ActionResult<List<DataSource>>> GetDataSources()
        {
            var sources = await _service.GetDataSourcesAsync();
            return Ok(sources);
        }

        [HttpPost("sources")]
        public async Task<ActionResult<DataSource>> CreateDataSource([FromBody] DataSource source)
        {
            var created = await _service.CreateDataSourceAsync(source);
            return CreatedAtAction(nameof(GetDataSources), new { id = created.Id }, created);
        }

        [HttpPut("sources/{id}")]
        public async Task<ActionResult<DataSource>> UpdateDataSource(int id, [FromBody] DataSource source)
        {
            var updated = await _service.UpdateDataSourceAsync(id, source);
            return Ok(updated);
        }

        [HttpDelete("sources/{id}")]
        public async Task<IActionResult> DeleteDataSource(int id)
        {
            await _service.DeleteDataSourceAsync(id);
            return NoContent();
        }

        [HttpGet("pipelines")]
        public async Task<ActionResult<List<IngestionPipeline>>> GetPipelines()
        {
            var pipelines = await _service.GetPipelinesAsync();
            return Ok(pipelines);
        }

        [HttpPost("pipelines")]
        public async Task<ActionResult<IngestionPipeline>> CreatePipeline([FromBody] IngestionPipeline pipeline)
        {
            var created = await _service.CreatePipelineAsync(pipeline);
            return CreatedAtAction(nameof(GetPipelines), new { id = created.Id }, created);
        }

        [HttpPost("pipelines/{id}/activate")]
        public async Task<IActionResult> ActivatePipeline(int id)
        {
            await _service.ActivatePipelineAsync(id);
            return Ok();
        }

        [HttpPost("pipelines/{id}/run")]
        public async Task<ActionResult<IngestionResult>> RunPipeline(int id)
        {
            var result = await _service.RunPipelineAsync(id);
            return Ok(result);
        }

        [HttpGet("pipelines/{id}/history")]
        public async Task<ActionResult<List<IngestionResult>>> GetIngestionHistory(int id)
        {
            var history = await _service.GetIngestionHistoryAsync(id);
            return Ok(history);
        }
    }
}