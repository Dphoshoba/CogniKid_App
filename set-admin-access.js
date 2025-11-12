// Complete Admin Access Setup
console.log('🔧 Setting up complete admin access...');

// Clear any existing user data
localStorage.removeItem('user');

// Create admin user with all privileges
const adminUser = {
  id: 'admin123',
  name: 'Admin User',
  email: 'admin@cognikid.app',
  isPremium: true,
  isAdmin: true,
  premiumExpiry: new Date(Date.now() + 10 * 365 * 24 * 60 * 60 * 1000), // 10 years
  preferences: {
    theme: 'light',
    notifications: true
  }
};

// Store in localStorage
localStorage.setItem('user', JSON.stringify(adminUser));

// Verify the data was stored
const storedUser = JSON.parse(localStorage.getItem('user'));
console.log('✅ Admin Access Successfully Set!');
console.log('👤 User:', storedUser.name);
console.log('📧 Email:', storedUser.email);
console.log('⭐ Premium:', storedUser.isPremium ? 'ACTIVE' : 'INACTIVE');
console.log('🔑 Admin:', storedUser.isAdmin ? 'ACTIVE' : 'INACTIVE');
console.log('📅 Premium Expiry:', new Date(storedUser.premiumExpiry).toDateString());
console.log('');
console.log('🎉 You now have:');
console.log('   • Full admin access');
console.log('   • Premium subscription');
console.log('   • Access to all courses');
console.log('   • Admin dashboard');
console.log('');
console.log('🚀 Please refresh the page to see the changes!');
console.log('💡 You should now see:');
console.log('   • 🔧 Admin button in navigation');
console.log('   • 🚪 Sign Out button');
console.log('   • Working Premium page');









