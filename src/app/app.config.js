(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: '/api',
      endpoints: {
        cards: '/cards',
        transactions: '/transactions',
        analyticsMonthly: '/analytics/monthly-trends',
        analyticsCardWise: '/analytics/card-wise',
        analyticsCategoryWise: '/analytics/category-wise'
      }
    })
    .config(['$routeProvider', function($routeProvider) {
      $routeProvider
        .when('/', {
          redirectTo: '/dashboard'
        })
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm',
          resolve: {
            auth: ['AuthService', function(AuthService) {
              return AuthService.validateSession();
            }]
          }
        })
        .when('/transactions', {
          templateUrl: 'src/app/transactions/transaction-list.html',
          controller: 'TransactionController',
          controllerAs: 'vm',
          resolve: {
            auth: ['AuthService', function(AuthService) {
              return AuthService.validateSession();
            }]
          }
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/analytics-dashboard.html',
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
    }])
    .run(['$rootScope', '$location', 'AuthService', function($rootScope, $location, AuthService) {
      $rootScope.$on('$routeChangeError', function(event, current, previous, rejection) {
        if (rejection === 'AUTH_REQUIRED') {
          $location.path('/dashboard');
        }
      });
    }]);
})();