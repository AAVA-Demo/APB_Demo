(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/', {
        redirectTo: '/dashboard'
      })
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/views/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/cc-dashboard', {
        templateUrl: 'src/app/cc-dashboard/views/cc-dashboard.html',
        controller: 'CCDashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/card-management/views/card-list.html',
        controller: 'CardManagementController',
        controllerAs: 'vm'
      })
      .when('/multi-card', {
        templateUrl: 'src/app/multi-card/views/multi-card.html',
        controller: 'MultiCardController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/views/analytics.html',
        controller: 'AnalyticsController',
        controllerAs: 'vm'
      })
      .when('/insights', {
        templateUrl: 'src/app/insights/views/insights.html',
        controller: 'InsightsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }]);
})();