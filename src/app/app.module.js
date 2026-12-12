angular.module('creditCardApp', ['ui.router', 'cardManagement', 'dashboard', 'analytics'])
  .config(['$stateProvider', '$urlRouterProvider', function($stateProvider, $urlRouterProvider) {
    $urlRouterProvider.otherwise('/dashboard');
    $stateProvider
      .state('dashboard', {
        url: '/dashboard',
        templateUrl: 'src/app/dashboard/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .state('cards', {
        url: '/cards',
        templateUrl: 'src/app/card-management/card-management.html',
        controller: 'CardManagementController',
        controllerAs: 'vm'
      })
      .state('cardDetail', {
        url: '/cards/:cardId',
        templateUrl: 'src/app/card-management/card-detail.html',
        controller: 'CardManagementController',
        controllerAs: 'vm'
      })
      .state('analytics', {
        url: '/analytics',
        templateUrl: 'src/app/analytics/analytics.html',
        controller: 'AnalyticsController',
        controllerAs: 'vm'
      });
  }]);