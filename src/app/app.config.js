(function() {
  'use strict';
  angular.module('creditCardApp')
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
        .when('/cards/:cardId', {
          templateUrl: 'src/app/card-management/views/card-detail.html',
          controller: 'CardDetailController',
          controllerAs: 'vm'
        })
        .when('/cards/compare', {
          templateUrl: 'src/app/card-management/views/card-comparison.html',
          controller: 'CardListController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/views/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }])
    .run(['$rootScope', '$location', 'authService', function($rootScope, $location, authService) {
      $rootScope.$on('$routeChangeStart', function(event, next, current) {
        if (!authService.isAuthenticated()) {
          authService.initSession();
        }
      });
    }]);
})();