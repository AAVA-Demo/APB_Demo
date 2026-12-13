(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'chart.js',
    'creditCardModule',
    'dashboardModule',
    'analyticsModule',
    'insightsModule',
    'transactionModule',
    'trendAnalysisModule'
  ])
  .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/', {
        redirectTo: '/dashboard'
      })
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/views/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/overview', {
        templateUrl: 'src/app/creditCard/views/overview.html',
        controller: 'CreditCardController',
        controllerAs: 'vm'
      })
      .when('/card-details/:cardId', {
        templateUrl: 'src/app/creditCard/views/card-details.html',
        controller: 'CreditCardController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/views/category-spending.html',
        controller: 'AnalyticsController',
        controllerAs: 'vm'
      })
      .when('/insights', {
        templateUrl: 'src/app/insights/views/spending-insights.html',
        controller: 'InsightsController',
        controllerAs: 'vm'
      })
      .when('/transactions', {
        templateUrl: 'src/app/transactions/views/transaction-list.html',
        controller: 'TransactionController',
        controllerAs: 'vm'
      })
      .when('/transaction-detail/:transactionId', {
        templateUrl: 'src/app/transactions/views/transaction-detail.html',
        controller: 'TransactionController',
        controllerAs: 'vm'
      })
      .when('/trends', {
        templateUrl: 'src/app/trendAnalysis/views/monthly-trends.html',
        controller: 'TrendAnalysisController',
        controllerAs: 'vm'
      })
      .when('/card-analysis', {
        templateUrl: 'src/app/trendAnalysis/views/card-wise-analysis.html',
        controller: 'TrendAnalysisController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }])
  .run(['$rootScope', '$location', 'AuthService', function($rootScope, $location, AuthService) {
    $rootScope.$on('$routeChangeStart', function(event, next, current) {
      if (!AuthService.isAuthenticated() && next.$$route && next.$$route.originalPath !== '/login') {
        AuthService.authenticate();
      }
    });
  }]);
})();