(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_BASE_URL', 'https://api.creditcard.demo')
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/card-management/views/card-list.html',
          controller: 'CardListController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/spending-analytics/views/analytics-dashboard.html',
          controller: 'AnalyticsDashboardController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }])
    .run(['$http', function($http) {
      $http.defaults.headers.common['Authorization'] = 'Bearer mock-jwt-token';
    }]);