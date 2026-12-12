(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute'])
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/dashboard-kpi', {
          templateUrl: 'src/app/dashboard-kpi/dashboard-kpi.html',
          controller: 'DashboardKPIController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/card-management/card-management.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/transactions', {
          templateUrl: 'src/app/transactions/transaction-list.html',
          controller: 'TransactionListController',
          controllerAs: 'vm'
        })
        .when('/transactions/:transactionId', {
          templateUrl: 'src/app/transactions/transaction-detail.html',
          controller: 'TransactionDetailController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .when('/category-insights', {
          templateUrl: 'src/app/category-insights/category-insights.html',
          controller: 'CategoryInsightsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }])
    .run(['$rootScope', '$location', 'AuthService', function($rootScope, $location, AuthService) {
      $rootScope.$on('$routeChangeStart', function(event, next, current) {
        if (!AuthService.isAuthenticated()) {
          console.log('User not authenticated, mock session created');
          AuthService.mockLogin();
        }
      });
    }]);
})();