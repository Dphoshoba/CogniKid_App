interface AdminUser {
  id: string;
  name: string;
  email: string;
  isPremium: boolean;
  isAdmin: boolean;
  premiumExpiry?: Date;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
}

class AdminService {
  private static instance: AdminService;

  private constructor() {}

  static getInstance(): AdminService {
    if (!AdminService.instance) {
      AdminService.instance = new AdminService();
    }
    return AdminService.instance;
  }

  createAdminUser(): AdminUser {
    const adminUser: AdminUser = {
      id: 'admin123',
      name: 'Admin User',
      email: 'admin@cognikid.app',
      isPremium: true,
      isAdmin: true,
      premiumExpiry: new Date(Date.now() + 10 * 365 * 24 * 60 * 60 * 1000), // 10 years from now
      preferences: {
        theme: 'light',
        notifications: true,
      }
    };

    // Store admin user in localStorage
    localStorage.setItem('user', JSON.stringify(adminUser));
    return adminUser;
  }

  removeAdminUser(): void {
    localStorage.removeItem('user');
  }
}

export default AdminService;















