(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngStorage',
    'chart.js',
    'dashboard.module',
    'cards.module',
    'analytics.module'
  ])
  .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/', {
        redirectTo: '/dashboard'
      })
      .when('/dashboard', {
        templateUrl: 'src/app/modules/dashboard/views/dashboard-view.html',
        controller: 'dashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/modules/cards/views/multi-card-view.html',
        controller: 'multiCardController',
        controllerAs: 'vm'
      })
      .when('/cards/:cardId', {
        templateUrl: 'src/app/modules/cards/views/card-detail-view.html',
        controller: 'cardDetailController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/modules/analytics/views/analytics-view.html',
        controller: 'analyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }])
  .run(['authService', function(authService) {
    authService.validateSession();
  }]);
})();