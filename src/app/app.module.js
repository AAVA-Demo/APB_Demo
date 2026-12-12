(function() {
  'use strict';
  angular.module('creditCardApp', ['ui.router', 'ngResource', 'dashboardModule', 'creditCardModule', 'analyticsModule'])
    .config(['$stateProvider', '$urlRouterProvider', '$httpProvider', function($stateProvider, $urlRouterProvider, $httpProvider) {
      $httpProvider.interceptors.push('AuthInterceptor');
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
          templateUrl: 'src/app/cards/views/card-list.html',
          controller: 'CardListController',
          controllerAs: 'vm'
        })
        .state('cardDetail', {
          url: '/cards/:cardId',
          templateUrl: 'src/app/cards/views/card-detail.html',
          controller: 'CardDetailController',
          controllerAs: 'vm',
          resolve: {
            cardData: ['CardService', '$stateParams', function(CardService, $stateParams) {
              return CardService.getCardById($stateParams.cardId);
            }]
          }
        })
        .state('cardComparison', {
          url: '/cards-comparison',
          templateUrl: 'src/app/cards/views/card-comparison.html',
          controller: 'CardComparisonController',
          controllerAs: 'vm'
        })
        .state('analytics', {
          url: '/analytics',
          templateUrl: 'src/app/analytics/views/category-spending.html',
          controller: 'CategorySpendingController',
          controllerAs: 'vm'
        })
        .state('trends', {
          url: '/trends',
          templateUrl: 'src/app/analytics/views/trend-analysis.html',
          controller: 'TrendAnalysisController',
          controllerAs: 'vm'
        });
    }]);
})();