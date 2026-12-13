(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: '/api',
      timeout: 10000
    })
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/', {
          redirectTo: '/dashboard'
        })
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/kpi-dashboard', {
          templateUrl: 'src/app/dashboard/kpi-dashboard.html',
          controller: 'KPIDashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/cards/card-list.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/multi-cards', {
          templateUrl: 'src/app/cards/multi-card-view.html',
          controller: 'MultiCardController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .when('/spending-analytics', {
          templateUrl: 'src/app/analytics/spending-analytics.html',
          controller: 'SpendingAnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }])
    .run(['$rootScope', '$location', 'AuthService', function($rootScope, $location, AuthService) {
      $rootScope.$on('$routeChangeStart', function(event, next, current) {
        if (!AuthService.isAuthenticated()) {
          AuthService.mockLogin();
        }
      });
    }]);
})();