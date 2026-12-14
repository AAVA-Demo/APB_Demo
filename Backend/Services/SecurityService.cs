using PortfolioManagementSystem.Data;
using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public class SecurityService : ISecurityService
    {
        private readonly JsonDataRepository _repository;

        public SecurityService(JsonDataRepository repository)
        {
            _repository = repository;
        }

        public async Task<SSOConfiguration> GetSSOConfigurationAsync()
        {
            return await _repository.ReadSingleAsync<SSOConfiguration>("sso-config.json") ?? new SSOConfiguration();
        }

        public async Task<SSOConfiguration> UpdateSSOConfigurationAsync(SSOConfiguration config)
        {
            await _repository.WriteSingleAsync("sso-config.json", config);
            return config;
        }

        public async Task<EncryptionSettings> GetEncryptionSettingsAsync()
        {
            return await _repository.ReadSingleAsync<EncryptionSettings>("encryption-settings.json") ?? new EncryptionSettings();
        }

        public async Task<EncryptionSettings> UpdateEncryptionSettingsAsync(EncryptionSettings settings)
        {
            await _repository.WriteSingleAsync("encryption-settings.json", settings);
            return settings;
        }

        public async Task<List<AccessAttempt>> GetAccessAttemptsAsync()
        {
            return await _repository.ReadAsync<AccessAttempt>("access-attempts.json");
        }

        public async Task<object> VerifyEncryptedConnectionAsync()
        {
            return await Task.FromResult(new { isEncrypted = true, protocol = "TLS1.3" });
        }
    }
}