(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ui.router',
    'ngAnimate',
    'dashboard.module',
    'analytics.module',
    'cardManagement.module'
  ])
  .config(['$stateProvider', '$urlRouterProvider', function($stateProvider, $urlRouterProvider) {
    $urlRouterProvider.otherwise('/dashboard');
    $stateProvider
      .state('dashboard', {
        url: '/dashboard',
        templateUrl: 'src/app/modules/dashboard/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .state('cards', {
        url: '/cards',
        templateUrl: 'src/app/modules/card-management/card-list.html',
        controller: 'CardManagementController',
        controllerAs: 'vm'
      })
      .state('cardDetail', {
        url: '/cards/:cardId',
        templateUrl: 'src/app/modules/card-management/card-detail.html',
        controller: 'CardManagementController',
        controllerAs: 'vm'
      })
      .state('analytics', {
        url: '/analytics',
        templateUrl: 'src/app/modules/analytics/analytics.html',
        controller: 'AnalyticsController',
        controllerAs: 'vm'
      });
  }])
  .constant('API_CONFIG', {
    baseUrl: 'https://api.creditcard.demo',
    endpoints: {
      cards: '/api/cards',
      userCards: '/api/users/:userId/cards',
      transactions: '/api/transactions',
      transactionsSummary: '/api/transactions/summary',
      categorizedTransactions: '/api/transactions/categorized',
      cardTransactions: '/api/cards/:cardId/transactions'
    }
  })
  .run(['$http', function($http) {
    $http.defaults.headers.common['Authorization'] = 'Bearer mock-jwt-token';
  }]);
})();