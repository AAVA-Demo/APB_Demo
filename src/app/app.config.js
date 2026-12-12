(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/transactions', {
          templateUrl: 'src/app/transactions/views/transaction-list.html',
          controller: 'TransactionController',
          controllerAs: 'vm'
        })
        .when('/transactions/:id', {
          templateUrl: 'src/app/transactions/views/transaction-detail.html',
          controller: 'TransactionController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/views/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }])
    .constant('API_CONFIG', {
      baseUrl: 'https://api.creditcard.demo',
      endpoints: {
        cards: '/api/cards',
        transactions: '/api/transactions',
        analytics: '/api/analytics'
      },
      refreshInterval: 60000
    })
    .run(['$http', 'authService', function($http, authService) {
      $http.defaults.headers.common['Authorization'] = 'Bearer ' + authService.getToken();
    }]);
})();