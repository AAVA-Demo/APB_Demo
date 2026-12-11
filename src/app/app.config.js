(function() {
  'use strict';
  angular.module('creditCardApp').config(AppConfig);
  AppConfig.$inject = ['$stateProvider', '$urlRouterProvider', '$locationProvider'];
  function AppConfig($stateProvider, $urlRouterProvider, $locationProvider) {
    $locationProvider.hashPrefix('!');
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
        templateUrl: 'src/app/cards/card-list.html',
        controller: 'CardListController',
        controllerAs: 'vm'
      })
      .state('cardDetails', {
        url: '/cards/:cardId',
        templateUrl: 'src/app/cards/card-details.html',
        controller: 'CardDetailsController',
        controllerAs: 'vm'
      })
      .state('analytics', {
        url: '/analytics',
        templateUrl: 'src/app/analytics/analytics.html',
        controller: 'AnalyticsController',
        controllerAs: 'vm'
      });
  }
})();