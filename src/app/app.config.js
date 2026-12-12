(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_ENDPOINTS', {
      cards: '/api/cards',
      userCards: '/api/cards/user',
      transactions: '/api/transactions',
      monthlyTransactions: '/api/transactions/monthly',
      categorizedTransactions: '/api/transactions/categorized'
    })
    .config(['$routeProvider', function($routeProvider) {
      $routeProvider
        .when('/', {
          redirectTo: '/dashboard'
        })
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/card-portfolio/card-portfolio.html',
          controller: 'CardPortfolioController',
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
    .run(['$http', function($http) {
      $http.defaults.headers.common['Authorization'] = 'Bearer mock-jwt-token';
    }]);
})();