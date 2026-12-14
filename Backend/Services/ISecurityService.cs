using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public interface ISecurityService
    {
        Task<SSOConfiguration> GetSSOConfigurationAsync();
        Task<SSOConfiguration> UpdateSSOConfigurationAsync(SSOConfiguration config);
        Task<EncryptionSettings> GetEncryptionSettingsAsync();
        Task<EncryptionSettings> UpdateEncryptionSettingsAsync(EncryptionSettings settings);
        Task<List<AccessAttempt>> GetAccessAttemptsAsync();
        Task<object> VerifyEncryptedConnectionAsync();
    }
}