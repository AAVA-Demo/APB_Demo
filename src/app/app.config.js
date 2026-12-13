(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/modules/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/modules/cards/card-list.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/modules/cards/card-detail.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/modules/analytics/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $httpProvider.interceptors.push('AuthInterceptor');
    }])
    .factory('AuthInterceptor', ['AuthService', function(AuthService) {
      return {
        request: function(config) {
          var token = AuthService.getToken();
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(response) {
          if (response.status === 401) {
            AuthService.logout();
          }
          return Promise.reject(response);
        }
      };
    }])
    .constant('API_CONFIG', {
      baseUrl: '/api',
      endpoints: {
        kpis: '/cards/kpis',
        cardDetails: '/cards/details',
        categorySpending: '/analytics/categories',
        monthlyTrends: '/analytics/trends'
      }
    });
})();