(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$stateProvider', '$urlRouterProvider', '$httpProvider', function($stateProvider, $urlRouterProvider, $httpProvider) {
      $urlRouterProvider.otherwise('/dashboard');
      $stateProvider
        .state('dashboard', {
          url: '/dashboard',
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .state('cardManagement', {
          url: '/card-management',
          templateUrl: 'src/app/card-management/views/card-management.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .state('analytics', {
          url: '/analytics',
          templateUrl: 'src/app/analytics/views/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        });
      $httpProvider.interceptors.push(['$q', '$window', '$injector', function($q, $window, $injector) {
        return {
          request: function(config) {
            var token = $window.sessionStorage.getItem('authToken');
            if (token) {
              config.headers.Authorization = 'Bearer ' + token;
            }
            return config;
          },
          responseError: function(rejection) {
            if (rejection.status === 401) {
              $window.location.href = '#/login';
            }
            return $q.reject(rejection);
          }
        };
      }]);
    }])
    .run(['$window', function($window) {
      if (!$window.sessionStorage.getItem('authToken')) {
        $window.sessionStorage.setItem('authToken', 'demo-token-12345');
      }
    }]);
})();