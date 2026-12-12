(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'dashboardModule',
    'cardManagementModule',
    'analyticsModule'
  ])
  .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
        controller: 'dashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/modules/card-management/views/card-list.html',
        controller: 'cardListController',
        controllerAs: 'vm'
      })
      .when('/cards/:cardId', {
        templateUrl: 'src/app/modules/card-management/views/card-detail.html',
        controller: 'cardDetailController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/modules/analytics/views/analytics-dashboard.html',
        controller: 'analyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }])
  .run(['$http', 'authService', function($http, authService) {
    $http.defaults.headers.common['Authorization'] = 'Bearer ' + authService.getToken();
  }]);
})();