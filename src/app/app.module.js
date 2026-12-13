(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ui.router',
    'ngAnimate',
    'app.dashboard',
    'app.transactions',
    'app.analytics'
  ])
  .config(['$stateProvider', '$urlRouterProvider', '$httpProvider', function($stateProvider, $urlRouterProvider, $httpProvider) {
    $urlRouterProvider.otherwise('/dashboard');
    $stateProvider
      .state('dashboard', {
        url: '/dashboard',
        templateUrl: 'src/app/dashboard/views/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .state('transactions', {
        url: '/transactions',
        templateUrl: 'src/app/transactions/views/transactions.html',
        controller: 'TransactionsController',
        controllerAs: 'vm'
      })
      .state('analytics', {
        url: '/analytics',
        templateUrl: 'src/app/analytics/views/analytics.html',
        controller: 'AnalyticsController',
        controllerAs: 'vm'
      });
    $httpProvider.interceptors.push('httpInterceptor');
  }])
  .factory('httpInterceptor', ['$q', '$injector', function($q, $injector) {
    return {
      request: function(config) {
        const authService = $injector.get('authService');
        const token = authService.getToken();
        if (token) {
          config.headers.Authorization = 'Bearer ' + token;
        }
        return config;
      },
      responseError: function(rejection) {
        if (rejection.status === 401) {
          const authService = $injector.get('authService');
          authService.logout();
        }
        return $q.reject(rejection);
      }
    };
  }])
  .run(['authService', function(authService) {
    authService.init();
  }]);
})();