(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
          controller: 'dashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/modules/creditCard/views/card-list.html',
          controller: 'cardListController',
          controllerAs: 'vm'
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/modules/creditCard/views/card-details.html',
          controller: 'cardDetailsController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/modules/analytics/views/transaction-list.html',
          controller: 'transactionAnalyticsController',
          controllerAs: 'vm'
        })
        .when('/analytics/insights', {
          templateUrl: 'src/app/modules/analytics/views/category-insights.html',
          controller: 'transactionAnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }])
    .constant('API_ENDPOINTS', {
      CARDS: '/api/cards',
      CARD_SUMMARY: '/api/cards/summary',
      CARD_TRENDS: '/api/cards/:cardId/trends',
      TRANSACTIONS: '/api/transactions'
    });
})();