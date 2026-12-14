namespace PortfolioManagementSystem.Models
{
    public class SSOConfiguration
    {
        public int Id { get; set; }
        public string Provider { get; set; } = string.Empty;
        public string ClientId { get; set; } = string.Empty;
        public string Authority { get; set; } = string.Empty;
        public string RedirectUri { get; set; } = string.Empty;
        public bool IsEnabled { get; set; }
    }

    public class EncryptionSettings
    {
        public string EncryptionProtocol { get; set; } = string.Empty;
        public string CertificatePath { get; set; } = string.Empty;
        public bool EnforceHttps { get; set; }
        public bool DataAtRestEncryption { get; set; }
    }

    public class AccessAttempt
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string Username { get; set; } = string.Empty;
        public int ResourceId { get; set; }
        public string ResourceType { get; set; } = string.Empty;
        public string Action { get; set; } = string.Empty;
        public string Result { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; }
        public string IpAddress { get; set; } = string.Empty;
    }
}