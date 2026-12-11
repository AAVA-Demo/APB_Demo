(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/views/dashboard.html',
        controller: 'dashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/cardManagement/views/card-list.html',
        controller: 'cardManagementController',
        controllerAs: 'vm'
      })
      .when('/cards/compare', {
        templateUrl: 'src/app/cardManagement/views/card-comparison.html',
        controller: 'cardManagementController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/views/spending-analytics.html',
        controller: 'spendingAnalyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }]);
})();