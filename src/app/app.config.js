(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/views/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/views/cards/multi-card-view.html',
          controller: 'MultiCardController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/views/analytics/spending-analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }])
    .constant('API_ENDPOINTS', {
      AUTH_VALIDATE: '/api/auth/validate',
      CARDS_SUMMARY: '/api/cards/summary',
      USER_CARDS: '/api/users/:userId/cards',
      CARD_DETAILS: '/api/cards/:cardId',
      TRANSACTIONS: '/api/transactions',
      CATEGORIES: '/api/categories'
    });
})();