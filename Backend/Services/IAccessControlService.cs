using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public interface IAccessControlService
    {
        Task<List<Role>> GetRolesAsync();
        Task<Role> CreateRoleAsync(Role role);
        Task<Role> UpdateRoleAsync(int id, Role role);
        Task DeleteRoleAsync(int id);
        Task<List<Permission>> GetPermissionsAsync();
        Task AssignRolePermissionsAsync(int roleId, List<int> permissionIds);
        Task<UserPermission> GetUserPermissionsAsync(int userId);
        Task UpdateUserPermissionsAsync(int userId, List<string> roles, List<string> permissions);
    }
}