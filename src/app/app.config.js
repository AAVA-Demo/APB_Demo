angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
  $routeProvider
    .when('/', {
      redirectTo: '/dashboard'
    })
    .when('/dashboard', {
      templateUrl: 'src/app/dashboard/views/dashboard.html',
      controller: 'DashboardController',
      controllerAs: 'vm'
    })
    .when('/transactions', {
      templateUrl: 'src/app/transaction/views/transaction-list.html',
      controller: 'TransactionListController',
      controllerAs: 'vm'
    })
    .when('/transactions/card/:cardId', {
      templateUrl: 'src/app/transaction/views/card-transaction.html',
      controller: 'CardTransactionController',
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
}]);