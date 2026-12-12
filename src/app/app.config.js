angular.module('creditCardApp')
  .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/dashboard.view.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/transactions', {
        templateUrl: 'src/app/transactions/transaction.view.html',
        controller: 'TransactionController',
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
  .constant('API_CONFIG', {
    baseUrl: 'https://api.example.com',
    endpoints: {
      creditCards: '/api/creditcards',
      transactions: '/api/transactions',
      analytics: '/api/analytics/spending'
    }
  });