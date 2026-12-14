using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioManagementSystem.Models;
using PortfolioManagementSystem.Services;

namespace PortfolioManagementSystem.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/access-control")]
    public class AccessControlController : ControllerBase
    {
        private readonly IAccessControlService _service;

        public AccessControlController(IAccessControlService service)
        {
            _service = service;
        }

        [HttpGet("roles")]
        public async Task<ActionResult<List<Role>>> GetRoles()
        {
            var roles = await _service.GetRolesAsync();
            return Ok(roles);
        }

        [HttpPost("roles")]
        public async Task<ActionResult<Role>> CreateRole([FromBody] Role role)
        {
            var created = await _service.CreateRoleAsync(role);
            return CreatedAtAction(nameof(GetRoles), new { id = created.Id }, created);
        }

        [HttpPut("roles/{id}")]
        public async Task<ActionResult<Role>> UpdateRole(int id, [FromBody] Role role)
        {
            var updated = await _service.UpdateRoleAsync(id, role);
            return Ok(updated);
        }

        [HttpDelete("roles/{id}")]
        public async Task<IActionResult> DeleteRole(int id)
        {
            await _service.DeleteRoleAsync(id);
            return NoContent();
        }

        [HttpGet("permissions")]
        public async Task<ActionResult<List<Permission>>> GetPermissions()
        {
            var permissions = await _service.GetPermissionsAsync();
            return Ok(permissions);
        }

        [HttpPost("roles/{roleId}/permissions")]
        public async Task<IActionResult> AssignRolePermissions(int roleId, [FromBody] dynamic request)
        {
            List<int> permissionIds = request.permissionIds.ToObject<List<int>>();
            await _service.AssignRolePermissionsAsync(roleId, permissionIds);
            return Ok();
        }

        [HttpGet("users/{userId}/permissions")]
        public async Task<ActionResult<UserPermission>> GetUserPermissions(int userId)
        {
            var permissions = await _service.GetUserPermissionsAsync(userId);
            return Ok(permissions);
        }

        [HttpPut("users/{userId}/permissions")]
        public async Task<IActionResult> UpdateUserPermissions(int userId, [FromBody] dynamic request)
        {
            List<string> roles = request.roles.ToObject<List<string>>();
            List<string> permissions = request.permissions.ToObject<List<string>>();
            await _service.UpdateUserPermissionsAsync(userId, roles, permissions);
            return Ok();
        }
    }
}