(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'creditCardDashboard',
    'transactionManagement',
    'spendingAnalytics'
  ]).config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/transactions', {
        templateUrl: 'src/app/modules/transactions/views/transactions.html',
        controller: 'TransactionController',
        controllerAs: 'vm'
      })
      .when('/transactions/:transactionId', {
        templateUrl: 'src/app/modules/transactions/views/transaction-detail.html',
        controller: 'TransactionController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/modules/analytics/views/analytics.html',
        controller: 'AnalyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }]);
})();