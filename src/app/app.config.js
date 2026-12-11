(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
    $httpProvider.interceptors.push('httpInterceptor');
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/views/dashboard.html',
        controller: 'dashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/creditCard/views/card-list.html',
        controller: 'cardListController',
        controllerAs: 'vm'
      })
      .when('/cards/:cardId', {
        templateUrl: 'src/app/creditCard/views/card-details.html',
        controller: 'cardDetailsController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/views/analytics.html',
        controller: 'analyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }]).constant('API_CONFIG', {
    baseUrl: 'https://api.creditcard.demo',
    endpoints: {
      dashboard: '/api/dashboard/kpis',
      userCards: '/api/users',
      cards: '/api/cards',
      analytics: '/api/analytics'
    }
  });
})();