(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute', 'dashboardModule', 'cardsModule', 'analyticsModule'])
    .constant('API_CONFIG', {
      baseUrl: 'https://api.creditcard.demo',
      endpoints: {
        cards: '/api/cards',
        userCards: '/api/users',
        transactions: '/api/transactions',
        monthlySpend: '/api/transactions/monthly'
      }
    })
    .config(['$routeProvider', function($routeProvider) {
      $routeProvider
        .when('/', {
          redirectTo: '/dashboard'
        })
        .when('/dashboard', {
          templateUrl: 'src/app/modules/dashboard/dashboard.view.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/modules/cards/cardList.view.html',
          controller: 'MultiCardController',
          controllerAs: 'vm'
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/modules/cards/cardDetail.view.html',
          controller: 'MultiCardController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/modules/analytics/analytics.view.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/'
        });
    }])
    .run(['$http', 'authService', function($http, authService) {
      $http.defaults.headers.common['Authorization'] = 'Bearer ' + authService.getToken();
    }]);
})();