(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/views/dashboard.html',
        controller: 'dashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/views/card-selection.html',
        controller: 'cardSelectionController',
        controllerAs: 'vm'
      })
      .when('/cards/:cardId', {
        templateUrl: 'src/app/views/card-details.html',
        controller: 'cardDetailsController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/views/analytics.html',
        controller: 'analyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }]);
})();