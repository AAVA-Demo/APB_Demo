(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: '/api',
      endpoints: {
        cards: '/cards',
        transactions: '/transactions',
        analyticsMonthly: '/analytics/monthly',
        analyticsByCard: '/analytics/by-card',
        analyticsByCategory: '/analytics/by-category'
      },
      timeout: 30000
    })
    .config(['$stateProvider', '$urlRouterProvider', '$httpProvider', function($stateProvider, $urlRouterProvider, $httpProvider) {
      $httpProvider.interceptors.push('apiInterceptor');
      $urlRouterProvider.otherwise('/dashboard');
      $stateProvider
        .state('dashboard', {
          url: '/dashboard',
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .state('transactions', {
          url: '/transactions',
          templateUrl: 'src/app/transactions/views/transaction-list.html',
          controller: 'TransactionController',
          controllerAs: 'vm'
        })
        .state('transactionDetail', {
          url: '/transactions/:transactionId',
          templateUrl: 'src/app/transactions/views/transaction-detail.html',
          controller: 'TransactionController',
          controllerAs: 'vm'
        })
        .state('analytics', {
          url: '/analytics',
          templateUrl: 'src/app/analytics/views/analytics-dashboard.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        });
    }]);
})();