(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/card-management', {
          templateUrl: 'src/app/card-management/card-management.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/card-comparison', {
          templateUrl: 'src/app/card-management/card-comparison.html',
          controller: 'CardComparisonController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $httpProvider.interceptors.push('HttpInterceptor');
    }])
    .constant('API_ENDPOINTS', {
      BASE_URL: '/api',
      CARDS: '/api/cards',
      USER_CARDS: '/api/user/cards',
      TRANSACTIONS: '/api/transactions',
      AUTH: '/api/auth'
    });
})();