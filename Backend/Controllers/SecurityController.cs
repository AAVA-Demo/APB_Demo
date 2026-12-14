using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioManagementSystem.Models;
using PortfolioManagementSystem.Services;

namespace PortfolioManagementSystem.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class SecurityController : ControllerBase
    {
        private readonly ISecurityService _service;

        public SecurityController(ISecurityService service)
        {
            _service = service;
        }

        [HttpGet("sso")]
        public async Task<ActionResult<SSOConfiguration>> GetSSOConfiguration()
        {
            var config = await _service.GetSSOConfigurationAsync();
            return Ok(config);
        }

        [HttpPut("sso")]
        public async Task<ActionResult<SSOConfiguration>> UpdateSSOConfiguration([FromBody] SSOConfiguration config)
        {
            var updated = await _service.UpdateSSOConfigurationAsync(config);
            return Ok(updated);
        }

        [HttpGet("encryption")]
        public async Task<ActionResult<EncryptionSettings>> GetEncryptionSettings()
        {
            var settings = await _service.GetEncryptionSettingsAsync();
            return Ok(settings);
        }

        [HttpPut("encryption")]
        public async Task<ActionResult<EncryptionSettings>> UpdateEncryptionSettings([FromBody] EncryptionSettings settings)
        {
            var updated = await _service.UpdateEncryptionSettingsAsync(settings);
            return Ok(updated);
        }

        [HttpGet("access-attempts")]
        public async Task<ActionResult<List<AccessAttempt>>> GetAccessAttempts()
        {
            var attempts = await _service.GetAccessAttemptsAsync();
            return Ok(attempts);
        }

        [HttpGet("verify-encryption")]
        public async Task<ActionResult<object>> VerifyEncryptedConnection()
        {
            var status = await _service.VerifyEncryptedConnectionAsync();
            return Ok(status);
        }
    }
}