(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute'])
    .config(['$routeProvider', function($routeProvider) {
      $routeProvider
        .when('/', {
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/cardManager/card-manager.html',
          controller: 'CardManagerController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/analytics.html',
          controller: 'TransactionAnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({ redirectTo: '/' });
    }])
    .run(['$rootScope', 'AuthService', function($rootScope, AuthService) {
      $rootScope.userId = AuthService.getUserId();
    }]);
})();