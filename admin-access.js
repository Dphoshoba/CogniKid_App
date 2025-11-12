// Admin Access Script
console.log('🔑 Setting up Admin Access...');

// Create admin user data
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

console.log('✅ Admin Access Granted!');
console.log('👤 Admin User:', adminUser.name);
console.log('⭐ Premium Status: ACTIVE');
console.log('🔑 Admin Status: ACTIVE');
console.log('📅 Premium Expiry:', adminUser.premiumExpiry.toDateString());
console.log('');
console.log('🎉 You now have full access to:');
console.log('   • All Premium courses and content');
console.log('   • Advanced analytics and reporting');
console.log('   • Admin dashboard and controls');
console.log('   • All age groups and learning paths');
console.log('');
console.log('🚀 Ready to explore the Premium sections!');
console.log('💡 Refresh the page to see the Admin button in the navigation!');