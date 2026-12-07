(function() {
  'use strict';
  angular.module('orderTrackingApp').config(['$stateProvider', '$urlRouterProvider', '$locationProvider', function($stateProvider, $urlRouterProvider, $locationProvider) {
    $urlRouterProvider.otherwise('/tracking');
    $stateProvider.state('tracking', {
      url: '/tracking?orderId',
      templateUrl: 'src/app/order-tracking/views/order-tracking.html',
      controller: 'OrderStatusController',
      controllerAs: 'vm'
    });
  }]).run(['AuthService', function(AuthService) {
    AuthService.verifySession();
  }]);
})();