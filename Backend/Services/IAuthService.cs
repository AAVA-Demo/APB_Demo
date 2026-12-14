using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public interface IAuthService
    {
        Task<LoginResponse> LoginAsync(LoginRequest request);
    }
}