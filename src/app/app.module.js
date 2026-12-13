(function() {
  'use strict';
  angular.module('creditCardApp', ['ui.router', 'dashboard', 'cardManagement', 'analytics'])
    .config(['$stateProvider', '$urlRouterProvider', '$locationProvider', function($stateProvider, $urlRouterProvider, $locationProvider) {
      $urlRouterProvider.otherwise('/dashboard');
      $stateProvider
        .state('dashboard', {
          url: '/dashboard',
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .state('cards', {
          url: '/cards',
          templateUrl: 'src/app/cardManagement/views/cardList.html',
          controller: 'CardListController',
          controllerAs: 'vm'
        })
        .state('cardDetail', {
          url: '/cards/:cardId',
          templateUrl: 'src/app/cardManagement/views/cardDetail.html',
          controller: 'CardDetailController',
          controllerAs: 'vm'
        })
        .state('analytics', {
          url: '/analytics',
          templateUrl: 'src/app/analytics/views/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        });
    }])
    .run(['$http', '$window', function($http, $window) {
      $http.defaults.headers.common['Authorization'] = 'Bearer ' + ($window.sessionStorage.getItem('jwtToken') || 'mock-jwt-token');
    }]);
})();