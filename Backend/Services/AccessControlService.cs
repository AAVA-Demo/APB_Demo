using PortfolioManagementSystem.Data;
using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public class AccessControlService : IAccessControlService
    {
        private readonly JsonDataRepository _repository;

        public AccessControlService(JsonDataRepository repository)
        {
            _repository = repository;
        }

        public async Task<List<Role>> GetRolesAsync()
        {
            return await _repository.ReadAsync<Role>("roles.json");
        }

        public async Task<Role> CreateRoleAsync(Role role)
        {
            var roles = await GetRolesAsync();
            role.Id = roles.Any() ? roles.Max(r => r.Id) + 1 : 1;
            roles.Add(role);
            await _repository.WriteAsync("roles.json", roles);
            return role;
        }

        public async Task<Role> UpdateRoleAsync(int id, Role role)
        {
            var roles = await GetRolesAsync();
            var existing = roles.FirstOrDefault(r => r.Id == id);
            if (existing != null)
            {
                existing.Name = role.Name;
                existing.Description = role.Description;
                existing.Permissions = role.Permissions;
                await _repository.WriteAsync("roles.json", roles);
            }
            return existing!;
        }

        public async Task DeleteRoleAsync(int id)
        {
            var roles = await GetRolesAsync();
            roles.RemoveAll(r => r.Id == id);
            await _repository.WriteAsync("roles.json", roles);
        }

        public async Task<List<Permission>> GetPermissionsAsync()
        {
            return await _repository.ReadAsync<Permission>("permissions.json");
        }

        public async Task AssignRolePermissionsAsync(int roleId, List<int> permissionIds)
        {
            var roles = await GetRolesAsync();
            var permissions = await GetPermissionsAsync();
            var role = roles.FirstOrDefault(r => r.Id == roleId);
            if (role != null)
            {
                role.Permissions = permissions.Where(p => permissionIds.Contains(p.Id)).Select(p => p.Name).ToList();
                await _repository.WriteAsync("roles.json", roles);
            }
        }

        public async Task<UserPermission> GetUserPermissionsAsync(int userId)
        {
            var users = await _repository.ReadAsync<User>("users.json");
            var user = users.FirstOrDefault(u => u.Id == userId);
            if (user != null)
            {
                return new UserPermission
                {
                    UserId = user.Id,
                    Username = user.Username,
                    Roles = user.Roles,
                    DirectPermissions = user.Permissions,
                    EffectivePermissions = user.Permissions.Concat(user.Roles).ToList()
                };
            }
            return null!;
        }

        public async Task UpdateUserPermissionsAsync(int userId, List<string> roles, List<string> permissions)
        {
            var users = await _repository.ReadAsync<User>("users.json");
            var user = users.FirstOrDefault(u => u.Id == userId);
            if (user != null)
            {
                user.Roles = roles;
                user.Permissions = permissions;
                await _repository.WriteAsync("users.json", users);
            }
        }
    }
}