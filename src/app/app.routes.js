(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.view.html',
          controller: 'DashboardController',
          controllerAs: 'vm',
          requireAuth: true
        })
        .when('/cards', {
          templateUrl: 'src/app/card-management/card-list.view.html',
          controller: 'CardListController',
          controllerAs: 'vm',
          requireAuth: true
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/card-management/card-detail.view.html',
          controller: 'CardDetailController',
          controllerAs: 'vm',
          requireAuth: true
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/analytics.view.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm',
          requireAuth: true
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $locationProvider.hashPrefix('!');
    }]);
})();