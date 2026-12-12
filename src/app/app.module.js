(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute'])
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
          controller: 'dashboardController',
          controllerAs: 'vm'
        })
        .when('/card-management', {
          templateUrl: 'src/app/modules/card-management/views/card-management.html',
          controller: 'cardManagementController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/modules/analytics/views/analytics.html',
          controller: 'analyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $httpProvider.interceptors.push('authInterceptor');
    }])
    .factory('authInterceptor', ['$window', '$q', function($window, $q) {
      return {
        request: function(config) {
          const token = $window.localStorage.getItem('authToken');
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401 || rejection.status === 403) {
            $window.location.href = '/login';
          }
          return $q.reject(rejection);
        }
      };
    }])
    .run(['$rootScope', function($rootScope) {
      $rootScope.$on('$routeChangeError', function(event, current, previous, rejection) {
        console.error('Route change error:', rejection);
      });
    }]);
})();