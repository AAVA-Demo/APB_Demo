(function() {
  'use strict';
  angular.module('creditDashboardApp', ['ngRoute', 'creditDashboard'])
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/credit-dashboard/views/credit-dashboard.html',
          controller: 'CardDashboardController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $locationProvider.hashPrefix('');
    }]);
})();