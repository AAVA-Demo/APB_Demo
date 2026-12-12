(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/financial/financialDashboard.view.html',
          controller: 'FinancialDashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/creditCard/management/cardManagement.view.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/category/categoryAnalytics.view.html',
          controller: 'CategoryAnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }])
    .constant('API_ENDPOINTS', {
      cards: '/api/cards',
      cardsSummary: '/api/cards/summary',
      transactions: '/api/transactions',
      transactionsMonthly: '/api/transactions/monthly',
      userCards: '/api/user/cards'
    });
})();