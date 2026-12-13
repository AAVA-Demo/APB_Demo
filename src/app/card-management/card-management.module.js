(function() {
  'use strict';
  angular.module('cardManagement.module', ['ui.router', 'ngResource'])
    .config(['$stateProvider', function($stateProvider) {
      $stateProvider
        .state('cardManagement', {
          url: '/cards',
          templateUrl: 'src/app/card-management/views/card-list.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .state('cardDetails', {
          url: '/cards/:cardId',
          templateUrl: 'src/app/card-management/views/card-details.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .state('cardComparison', {
          url: '/cards/compare',
          templateUrl: 'src/app/card-management/views/card-comparison.html',
          controller: 'CardComparisonController',
          controllerAs: 'vm'
        });
    }]);
})();