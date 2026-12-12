(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_ENDPOINTS', {
      cards: '/api/cards',
      cardsSummary: '/api/cards/summary',
      transactions: '/api/transactions'
    })
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.view.html',
          controller: 'dashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/creditCard/views/cardList.view.html',
          controller: 'cardListController',
          controllerAs: 'vm'
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/creditCard/views/cardDetail.view.html',
          controller: 'cardDetailController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/views/analytics.view.html',
          controller: 'analyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $httpProvider.interceptors.push('authInterceptor');
    }]);
})();