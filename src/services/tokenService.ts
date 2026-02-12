import { ref } from "vue";

let accessToken: string | null = null;
const permissions = ref<string[]>([]);
let permissionsLoaded = false;
let permissionsPromise: Promise<void> | null = null;

const tokenService = {
  getAccessToken() {
    return accessToken;
  },

  setAccessToken(token: string) {
    accessToken = token;
  },

  removeAccessToken() {
    accessToken = null;
  },

  getRefreshToken() {
    return null;
  },

  setRefreshToken(token: string) {},

  removeRefreshToken() {},

  getPermissions() {
    return permissions.value;
  },

  setPermissions(perms: string[]) {
    permissions.value = perms;
    permissionsLoaded = true;
    if (permissionsPromise) {
      permissionsPromise = null;
    }
  },

  removePermissions() {
    permissions.value = [];
    permissionsLoaded = false;
  },

  arePermissionsLoaded() {
    return permissionsLoaded;
  },

  async ensurePermissionsLoaded(axiosInstance: any): Promise<void> {
    if (permissionsLoaded && permissions.value.length > 0) {
      return Promise.resolve();
    }

    try {
      const response = await axiosInstance.post(
        "/auth/refresh-token",
        {},
        {
          withCredentials: true,
        }
      );

      if (response.data.permissions) {
        this.setPermissions(response.data.permissions);
      }
    } catch (error) {}
  },

  waitForPermissions(): Promise<void> {
    if (permissionsLoaded) {
      return Promise.resolve();
    }

    if (!permissionsPromise) {
      permissionsPromise = new Promise((resolve) => {
        const checkInterval = setInterval(() => {
          if (permissionsLoaded) {
            clearInterval(checkInterval);
            resolve();
          }
        }, 50);

        setTimeout(() => {
          clearInterval(checkInterval);
          resolve();
        }, 3000);
      });
    }

    return permissionsPromise;
  },

  hasPermission(permission: string): boolean {
    return permissions.value ? permissions.value.includes(permission) : false;
  },

  hasAllPermissions(requiredPermissions: string[]): boolean {
    if (!permissions.value || permissions.value.length === 0) return false;

    return requiredPermissions.every((perm) =>
      permissions.value!.includes(perm)
    );
  },

  saveTokens(accessToken: string, refreshToken?: string) {
    this.setAccessToken(accessToken);
  },

  clearTokens() {
    this.removeAccessToken();
  },

  hasValidAccessToken() {
    return !!this.getAccessToken();
  },

  hasRefreshToken() {
    return true;
  },

  decodeToken(token: string) {
    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      return null;
    }
  },

  isTokenExpired(token: string) {
    if (!token) return true;

    const decoded = this.decodeToken(token);
    if (!decoded || !decoded.exp) return true;

    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime + 30;
  },

  getUserFromToken(token: string) {
    const decoded = this.decodeToken(token);
    if (!decoded) return null;

    return {
      id:
        decoded[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
        ] || decoded.nameid,
      username:
        decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] ||
        decoded.unique_name,
      email:
        decoded[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
        ] || decoded.email,
    };
  },
};

export default tokenService;
