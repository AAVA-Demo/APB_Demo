(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute', 'dashboardModule', 'creditCardModule', 'analyticsModule'])
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/creditCard/card-list.html',
          controller: 'CardListController',
          controllerAs: 'vm'
        })
        .when('/cards/comparison', {
          templateUrl: 'src/app/creditCard/card-comparison.html',
          controller: 'CardComparisonController',
          controllerAs: 'vm'
        })
        .when('/cards/spend-analysis', {
          templateUrl: 'src/app/creditCard/card-spend-analysis.html',
          controller: 'SpendAnalysisController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({ redirectTo: '/dashboard' });
    }]);
})();