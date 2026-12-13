(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/transactions', {
          templateUrl: 'src/app/transactions/transactions.html',
          controller: 'TransactionController',
          controllerAs: 'vm'
        })
        .when('/transactions/:cardId', {
          templateUrl: 'src/app/transactions/transactions.html',
          controller: 'TransactionController',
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
    }])
    .constant('API_ENDPOINTS', {
      creditCards: '/api/creditcards',
      transactions: '/api/transactions',
      analytics: '/api/analytics/spending'
    });
})();