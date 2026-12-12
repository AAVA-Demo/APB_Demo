(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_ENDPOINTS', {
      cards: '/api/cards',
      cardsAll: '/api/cards/all',
      cardDetails: '/api/cards/:cardId/details',
      transactions: '/api/transactions',
      monthlyTransactions: '/api/transactions/monthly'
    })
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/modules/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/modules/cardManagement/cardList.html',
          controller: 'CardListController',
          controllerAs: 'vm'
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/modules/cardManagement/cardDetail.html',
          controller: 'CardDetailController',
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
      $httpProvider.interceptors.push('HttpInterceptor');
    }])
    .factory('HttpInterceptor', ['$q', '$rootScope', function($q, $rootScope) {
      return {
        request: function(config) {
          $rootScope.loading = true;
          return config;
        },
        response: function(response) {
          $rootScope.loading = false;
          return response;
        },
        responseError: function(rejection) {
          $rootScope.loading = false;
          $rootScope.error = 'An error occurred: ' + (rejection.data?.message || 'Unknown error');
          return $q.reject(rejection);
        }
      };
    }]);
})();