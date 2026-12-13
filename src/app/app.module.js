(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ui.router',
    'ngAnimate',
    'ngResource',
    'LocalStorageModule',
    'toastr',
    'dashboard.module',
    'cardManagement.module',
    'analytics.module'
  ])
  .config(['$stateProvider', '$urlRouterProvider', '$httpProvider', 'localStorageServiceProvider',
    function($stateProvider, $urlRouterProvider, $httpProvider, localStorageServiceProvider) {
      localStorageServiceProvider.setPrefix('creditCardApp');
      $urlRouterProvider.otherwise('/dashboard');
      $httpProvider.interceptors.push('HttpInterceptor');
    }
  ])
  .factory('HttpInterceptor', ['$q', '$window', 'toastr', function($q, $window, toastr) {
    return {
      request: function(config) {
        const token = $window.localStorage.getItem('creditCardApp.authToken');
        if (token) {
          config.headers.Authorization = 'Bearer ' + token;
        }
        return config;
      },
      responseError: function(rejection) {
        if (rejection.status === 401 || rejection.status === 403) {
          toastr.error('Session expired. Please login again.');
          $window.location.href = '#/login';
        } else if (rejection.status >= 500) {
          toastr.error('Server error. Please try again later.');
        } else if (rejection.status === 0) {
          toastr.error('Network error. Please check your connection.');
        }
        return $q.reject(rejection);
      }
    };
  }]);
})();