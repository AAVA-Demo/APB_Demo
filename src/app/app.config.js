(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.view.html',
          controller: 'DashboardController',
          controllerAs: 'vm',
          resolve: {
            auth: ['AuthService', function(AuthService) {
              return AuthService.validateSession();
            }]
          }
        })
        .when('/cards', {
          templateUrl: 'src/app/card-management/views/card-management.view.html',
          controller: 'CardManagementController',
          controllerAs: 'vm',
          resolve: {
            auth: ['AuthService', function(AuthService) {
              return AuthService.validateSession();
            }]
          }
        })
        .when('/analytics', {
          templateUrl: 'src/app/spending-analytics/views/analytics.view.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm',
          resolve: {
            auth: ['AuthService', function(AuthService) {
              return AuthService.validateSession();
            }]
          }
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $httpProvider.interceptors.push('AuthInterceptor');
    }])
    .factory('AuthInterceptor', ['$q', '$window', function($q, $window) {
      return {
        request: function(config) {
          const token = $window.sessionStorage.getItem('authToken');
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
    }])
    .run(['$rootScope', '$location', 'AuthService', function($rootScope, $location, AuthService) {
      $rootScope.$on('$routeChangeError', function(event, current, previous, rejection) {
        if (rejection === 'AUTH_REQUIRED') {
          $location.path('/login');
        }
      });
    }]);
})();