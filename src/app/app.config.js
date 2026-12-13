(function() {
  'use strict';
  angular.module('creditCardApp').config(['$stateProvider', '$urlRouterProvider', function($stateProvider, $urlRouterProvider) {
    $urlRouterProvider.otherwise('/dashboard');
    $stateProvider
      .state('dashboard', {
        url: '/dashboard',
        templateUrl: 'src/app/dashboard/views/dashboard.html',
        controller: 'dashboardCtrl',
        controllerAs: 'vm'
      })
      .state('cards', {
        url: '/cards',
        templateUrl: 'src/app/cardManagement/views/card-list.html',
        controller: 'cardManagementCtrl',
        controllerAs: 'vm'
      })
      .state('cardDetail', {
        url: '/cards/:cardId',
        templateUrl: 'src/app/cardManagement/views/card-detail.html',
        controller: 'cardManagementCtrl',
        controllerAs: 'vm'
      })
      .state('analytics', {
        url: '/analytics',
        templateUrl: 'src/app/analytics/views/analytics.html',
        controller: 'analyticsCtrl',
        controllerAs: 'vm'
      });
  }]);
})();