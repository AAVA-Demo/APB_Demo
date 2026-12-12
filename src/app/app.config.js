(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', function($routeProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/modules/creditCard/views/card-portfolio.html',
        controller: 'CardPortfolioController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/modules/analytics/views/analytics-dashboard.html',
        controller: 'AnalyticsDashboardController',
        controllerAs: 'vm'
      })
      .otherwise({ redirectTo: '/dashboard' });
  }]);
})();