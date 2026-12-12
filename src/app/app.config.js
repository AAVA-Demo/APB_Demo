(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: 'https://api.creditcard.demo.com',
      endpoints: {
        cards: '/api/cards',
        transactions: '/api/transactions',
        monthlySpend: '/api/transactions/monthly',
        trends: '/api/transactions/trends'
      },
      cacheTimeout: 300000
    })
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/card-management', {
          templateUrl: 'src/app/card-management/views/card-management.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/card-management/:cardId', {
          templateUrl: 'src/app/card-management/views/card-detail.html',
          controller: 'CardManagementController',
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
      $httpProvider.interceptors.push(['$q', '$injector', function($q, $injector) {
        return {
          request: function(config) {
            const token = sessionStorage.getItem('authToken');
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