(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/card-management/views/card-list.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/cards/comparison', {
          templateUrl: 'src/app/card-management/views/card-comparison.html',
          controller: 'CardComparisonController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/views/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({ redirectTo: '/dashboard' });
      $httpProvider.interceptors.push('AuthInterceptor');
      $httpProvider.interceptors.push('ErrorInterceptor');
    }])
    .factory('AuthInterceptor', ['$q', function($q) {
      return {
        request: function(config) {
          const token = localStorage.getItem('jwt_token');
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        }
      };
    }])
    .factory('ErrorInterceptor', ['$q', function($q) {
      return {
        responseError: function(rejection) {
          console.error('API Error:', rejection.status, rejection.data);
          if (rejection.status === 401) {
            console.error('Unauthorized access');
          }
          return $q.reject(rejection);
        }
      };
    }])
    .run(['$rootScope', function($rootScope) {
      if (!localStorage.getItem('jwt_token')) {
        localStorage.setItem('jwt_token', 'mock-jwt-token-' + Date.now());
      }
      $rootScope.userId = 'user-' + Math.floor(Math.random() * 1000);
    }]);
})();