(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute', 'dashboard.module', 'multiCard.module', 'analytics.module'])
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/multi-card', {
          templateUrl: 'src/app/multi-card/views/card-management.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/multi-card/comparison', {
          templateUrl: 'src/app/multi-card/views/card-comparison.html',
          controller: 'CardComparisonController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/views/analytics-dashboard.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .when('/analytics/category', {
          templateUrl: 'src/app/analytics/views/category-spend.html',
          controller: 'CategorySpendController',
          controllerAs: 'vm'
        })
        .when('/analytics/trends', {
          templateUrl: 'src/app/analytics/views/trend-analysis.html',
          controller: 'TrendAnalysisController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }]);
})();