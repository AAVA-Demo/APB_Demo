(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/views/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/portfolio', {
        templateUrl: 'src/app/creditCard/views/card-portfolio.html',
        controller: 'CardPortfolioController',
        controllerAs: 'vm'
      })
      .when('/portfolio/:cardId', {
        templateUrl: 'src/app/creditCard/views/card-detail.html',
        controller: 'CardPortfolioController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/views/analytics.html',
        controller: 'AnalyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }]).run(['$rootScope', '$location', function($rootScope, $location) {
    $rootScope.$on('$routeChangeError', function(event, current, previous, rejection) {
      console.error('Route change error:', rejection);
      $location.path('/dashboard');
    });
  }]);
})();