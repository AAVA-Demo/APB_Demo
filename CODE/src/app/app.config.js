(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/', {
        redirectTo: '/dashboard'
      })
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/dashboard.view.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/cardManagement/card-management.view.html',
        controller: 'CardManagementController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/analytics-dashboard.view.html',
        controller: 'AnalyticsDashboardController',
        controllerAs: 'vm'
      })
      .when('/transaction-analytics', {
        templateUrl: 'src/app/transactionAnalytics/transaction-analytics.view.html',
        controller: 'TransactionAnalyticsController',
        controllerAs: 'vm'
      })
      .when('/cc-dashboard', {
        templateUrl: 'src/app/ccDashboard/cc-dashboard.view.html',
        controller: 'CCDashboardController',
        controllerAs: 'vm'
      })
      .when('/monitoring', {
        templateUrl: 'src/app/cardMonitoring/card-monitoring.view.html',
        controller: 'CardMonitoringController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/'
      });
  }]);
})();