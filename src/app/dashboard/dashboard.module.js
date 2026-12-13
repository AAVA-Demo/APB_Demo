(function() {
  'use strict';
  angular.module('dashboard.module', ['ui.router', 'ngAnimate'])
    .config(['$stateProvider', function($stateProvider) {
      $stateProvider
        .state('dashboard', {
          url: '/dashboard',
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm',
          resolve: {
            dashboardData: ['DashboardApiService', function(DashboardApiService) {
              return DashboardApiService.getDashboardData();
            }]
          }
        });
    }]);
})();