(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/views/dashboard.view.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/card-management/views/card-list.view.html',
        controller: 'CardListController',
        controllerAs: 'vm'
      })
      .when('/cards/:cardId', {
        templateUrl: 'src/app/card-management/views/card-details.view.html',
        controller: 'CardDetailsController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/spending-analytics/views/analytics.view.html',
        controller: 'AnalyticsDashboardController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }]).run(['$http', 'AuthService', function($http, AuthService) {
    $http.defaults.headers.common['Authorization'] = 'Bearer ' + AuthService.getToken();
  }]);
})();