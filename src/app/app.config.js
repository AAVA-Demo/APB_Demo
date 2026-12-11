(function() {
  'use strict';
  angular.module('creditCardApp').config(AppConfig);
  AppConfig.$inject = ['$routeProvider', '$locationProvider'];
  function AppConfig($routeProvider, $locationProvider) {
    $routeProvider
      .when('/portfolio', {
        templateUrl: 'src/app/portfolio/views/portfolio.html',
        controller: 'portfolioController',
        controllerAs: 'vm'
      })
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/views/dashboard.html',
        controller: 'dashboardController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/views/analytics.html',
        controller: 'analyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/portfolio'
      });
  }
})();