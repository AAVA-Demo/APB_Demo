(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'creditCard.dashboard',
    'creditCard.cardManagement',
    'creditCard.analytics'
  ])
  .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/card-management/card-list.html',
        controller: 'CardListController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/analytics-dashboard.html',
        controller: 'AnalyticsDashboardController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }])
  .constant('API_CONFIG', {
    baseUrl: '/api',
    endpoints: {
      cards: '/cards',
      userProfile: '/user/profile',
      transactions: '/transactions',
      categoryBreakdown: '/analytics/category-breakdown'
    }
  });
})();