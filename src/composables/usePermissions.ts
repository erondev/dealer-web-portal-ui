import { computed } from "vue";
import tokenService from "@/services/tokenService";

/**
 * Composable to manage user permissions
 *
 * Usage example:
 * ```typescript
 * const { hasPermission, hasAllPermissions, hasAnyPermission, permissions } = usePermissions();
 *
 * // Check a single permission
 * if (hasPermission('users')) {
 *   // User has 'users' permission
 * }
 *
 * // Check multiple permissions (all required)
 * if (hasAllPermissions(['users', 'roles'])) {
 *   // User has both permissions
 * }
 *
 * // Check if user has at least one of the permissions
 * if (hasAnyPermission(['users', 'roles'])) {
 *   // User has at least one of the permissions
 * }
 *
 * // In template with v-if
 * <button v-if="can('users')">Create User</button>
 * ```
 */
export function usePermissions() {
  /**
   * Gets the current user's permission list
   */
  const permissions = computed(() => tokenService.getPermissions() || []);

  /**
   * Checks if the user has a specific permission
   * @param permission - Name of the permission to check
   * @returns true if the user has the permission
   */
  const can = (permission: string): boolean => {
    return tokenService.hasPermission(permission);
  };

  /**
   * Checks if the user has ALL specified permissions
   * @param requiredPermissions - Array of required permissions
   * @returns true if the user has all permissions
   */
  const hasAllPermissions = (requiredPermissions: string[]): boolean => {
    return tokenService.hasAllPermissions(requiredPermissions);
  };

  /**
   * Checks if the user has AT LEAST ONE of the specified permissions
   * @param requiredPermissions - Array of permissions to check
   * @returns true if the user has at least one of the permissions
   */
  const hasAnyPermission = (requiredPermissions: string[]): boolean => {
    if (!permissions.value || permissions.value.length === 0) {
      return false;
    }
    return requiredPermissions.some((permission) =>
      permissions.value.includes(permission)
    );
  };

  return {
    permissions,
    can,
    hasAllPermissions,
    hasAnyPermission,
  };
}
