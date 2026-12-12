angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
  $routeProvider
    .when('/dashboard', {
      templateUrl: 'src/app/dashboard/dashboard.html',
      controller: 'DashboardController',
      controllerAs: 'vm'
    })
    .when('/cards', {
      templateUrl: 'src/app/cards/card-portfolio.html',
      controller: 'CardManagementController',
      controllerAs: 'vm'
    })
    .when('/cards/:cardId', {
      templateUrl: 'src/app/cards/card-details.html',
      controller: 'CardManagementController',
      controllerAs: 'vm'
    })
    .when('/analytics', {
      templateUrl: 'src/app/analytics/spending-analytics.html',
      controller: 'SpendingAnalyticsController',
      controllerAs: 'vm'
    })
    .otherwise({
      redirectTo: '/dashboard'
    });
}]);