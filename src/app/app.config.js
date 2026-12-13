(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', function($routeProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/cards/card-list.html',
          controller: 'CardListController',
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
    .constant('API_CONFIG', {
      baseUrl: '/api',
      endpoints: {
        creditCards: '/creditcards',
        transactions: '/transactions'
      }
    });
})();