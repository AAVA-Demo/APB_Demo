(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute', 'dashboardModule', 'analyticsModule', 'cardManagementModule'])
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/views/analytics-dashboard.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .when('/card-management', {
          templateUrl: 'src/app/card-management/views/card-management.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .otherwise({ redirectTo: '/dashboard' });
    }])
    .run(['$rootScope', 'AuthService', function($rootScope, AuthService) {
      AuthService.initSession();
    }]);
})();