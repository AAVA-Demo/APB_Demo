(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ui.router',
    'dashboard.module',
    'cardManagement.module',
    'spendingAnalytics.module'
  ])
  .config(['$stateProvider', '$urlRouterProvider', '$httpProvider', function($stateProvider, $urlRouterProvider, $httpProvider) {
    $httpProvider.interceptors.push('authInterceptor');
    $urlRouterProvider.otherwise('/dashboard');
    $stateProvider
      .state('dashboard', {
        url: '/dashboard',
        templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
        controller: 'dashboardController',
        controllerAs: 'vm'
      })
      .state('cards', {
        url: '/cards',
        templateUrl: 'src/app/modules/cards/views/card-list.html',
        controller: 'cardListController',
        controllerAs: 'vm'
      })
      .state('analytics', {
        url: '/analytics',
        templateUrl: 'src/app/modules/analytics/views/analytics-dashboard.html',
        controller: 'analyticsController',
        controllerAs: 'vm'
      });
  }]);
})();