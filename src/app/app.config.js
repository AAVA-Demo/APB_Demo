(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/views/dashboard.html',
        controller: 'dashboardController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/views/analytics.html',
        controller: 'analyticsController',
        controllerAs: 'vm'
      })
      .when('/multi-card', {
        templateUrl: 'src/app/views/multi-card.html',
        controller: 'cardManagementController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
    $httpProvider.interceptors.push(['$q', '$injector', function($q, $injector) {
      return {
        request: function(config) {
          var token = localStorage.getItem('authToken');
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            console.error('Unauthorized access');
          }
          return $q.reject(rejection);
        }
      };
    }]);
  }]);
})();