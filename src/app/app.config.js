(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_ENDPOINTS', {
      cards: '/api/cards',
      transactions: '/api/transactions',
      monthlyTransactions: '/api/transactions/monthly'
    })
    .config(['$routeProvider', function($routeProvider) {
      $routeProvider
        .when('/', {
          redirectTo: '/dashboard'
        })
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.view.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/cards/card-list.view.html',
          controller: 'CardListController',
          controllerAs: 'vm'
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/cards/card-detail.view.html',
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
    }])
    .run(['$http', 'toastr', function($http, toastr) {
      $http.defaults.headers.common['Authorization'] = 'Bearer mock-sso-token';
      $http.interceptors.push(['$q', function($q) {
        return {
          responseError: function(rejection) {
            toastr.error('Request failed: ' + (rejection.data?.message || 'Unknown error'), 'Error', {
              closeButton: true,
              progressBar: true
            });
            return $q.reject(rejection);
          }
        };
      }]);
    }]);
})();