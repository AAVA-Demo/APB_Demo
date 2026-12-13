(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: 'https://api.creditcard.demo.com',
      endpoints: {
        cards: '/api/users/:userId/cards',
        cardsSummary: '/api/users/:userId/cards/summary',
        transactions: '/api/users/:userId/transactions',
        cardTransactions: '/api/cards/:cardId/transactions/summary',
        userProfile: '/api/users/:userId/profile'
      }
    })
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.view.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/credit-cards/card-list.view.html',
          controller: 'CardListController',
          controllerAs: 'vm'
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/credit-cards/card-detail.view.html',
          controller: 'CardDetailController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/analytics.view.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $httpProvider.interceptors.push('authInterceptor');
    }])
    .factory('authInterceptor', ['$q', '$window', 'authService', function($q, $window, authService) {
      return {
        request: function(config) {
          var token = authService.getToken();
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401 || rejection.status === 403) {
            authService.logout();
            $window.location.href = '#!/login';
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();