(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm',
        resolve: {
          kpiData: ['DashboardService', 'AuthService', function(DashboardService, AuthService) {
            var userId = AuthService.getCurrentUserId();
            return DashboardService.loadKPIData(userId);
          }]
        }
      })
      .when('/cards', {
        templateUrl: 'src/app/cards/card-management.html',
        controller: 'CardManagementController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/spending-analytics.html',
        controller: 'SpendingAnalyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }]);
})();