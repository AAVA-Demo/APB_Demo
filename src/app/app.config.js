(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', function($routeProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/views/dashboard.html',
        controller: 'dashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/views/cards.html',
        controller: 'cardController',
        controllerAs: 'vm'
      })
      .when('/cards/:cardId', {
        templateUrl: 'src/app/views/cardDetail.html',
        controller: 'cardController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/views/analytics.html',
        controller: 'analyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }])
  .constant('API_ENDPOINTS', {
    cards: '/api/cards',
    transactions: '/api/transactions',
    monthlyTransactions: '/api/transactions/monthly',
    categorizedTransactions: '/api/transactions/categorized',
    cardTransactions: '/api/transactions/card'
  });
})();