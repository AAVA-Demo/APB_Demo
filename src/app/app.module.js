(function() {
  'use strict';
  angular.module('creditCardApp', ['ui.router', 'chart.js', 'app.dashboard', 'app.transactions', 'app.analytics'])
    .config(['$stateProvider', '$urlRouterProvider', function($stateProvider, $urlRouterProvider) {
      $urlRouterProvider.otherwise('/dashboard');
      $stateProvider
        .state('dashboard', {
          url: '/dashboard',
          templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm',
          resolve: {
            auth: ['AuthService', function(AuthService) {
              return AuthService.isAuthenticated();
            }]
          }
        })
        .state('transactions', {
          url: '/transactions',
          templateUrl: 'src/app/modules/transactions/views/transaction-list.html',
          controller: 'TransactionController',
          controllerAs: 'vm',
          resolve: {
            auth: ['AuthService', function(AuthService) {
              return AuthService.isAuthenticated();
            }]
          }
        })
        .state('transactionDetail', {
          url: '/transactions/:transactionId',
          templateUrl: 'src/app/modules/transactions/views/transaction-detail.html',
          controller: 'TransactionController',
          controllerAs: 'vm',
          resolve: {
            auth: ['AuthService', function(AuthService) {
              return AuthService.isAuthenticated();
            }]
          }
        })
        .state('analytics', {
          url: '/analytics',
          templateUrl: 'src/app/modules/analytics/views/analytics-dashboard.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm',
          resolve: {
            auth: ['AuthService', function(AuthService) {
              return AuthService.isAuthenticated();
            }]
          }
        });
    }])
    .run(['$rootScope', '$state', 'AuthService', function($rootScope, $state, AuthService) {
      $rootScope.$on('$stateChangeError', function(event, toState, toParams, fromState, fromParams, error) {
        if (error === 'AUTH_REQUIRED') {
          $state.go('dashboard');
        }
      });
    }]);
})();