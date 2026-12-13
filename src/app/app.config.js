(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$httpProvider', '$locationProvider', function($routeProvider, $httpProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/modules/card-management/views/card-management.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/modules/analytics/views/spending-analytics.html',
          controller: 'SpendingAnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $httpProvider.interceptors.push('HttpInterceptorService');
    }])
    .constant('API_CONFIG', {
      baseUrl: 'https://api.creditcard.demo',
      timeout: 30000
    })
    .run(['$rootScope', function($rootScope) {
      $rootScope.currentUser = { userId: 'user123', name: 'Demo User' };
    }]);
})();