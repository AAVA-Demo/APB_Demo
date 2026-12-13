(function() {
  'use strict';
  angular.module('analytics.module', ['ui.router', 'ngAnimate'])
    .config(['$stateProvider', function($stateProvider) {
      $stateProvider
        .state('analytics', {
          url: '/analytics',
          templateUrl: 'src/app/analytics/views/analytics-dashboard.html',
          controller: 'AnalyticsDashboardController',
          controllerAs: 'vm'
        });
    }]);
})();