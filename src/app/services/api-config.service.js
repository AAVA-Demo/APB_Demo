(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: '/api',
      endpoints: {
        dashboard: '/dashboard',
        categoryAnalytics: '/analytics/category',
        monthlyTrends: '/trends/monthly'
      },
      timeout: 5000
    });
})();