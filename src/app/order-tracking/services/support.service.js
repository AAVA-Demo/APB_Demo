(function() {
  'use strict';
  angular.module('orderTracking').factory('SupportService', ['$window', function($window) {
    var service = {
      routeToSupport: routeToSupport
    };
    return service;
    function routeToSupport(orderId, exceptionType) {
      var supportUrl = '/support?orderId=' + orderId + '&issue=' + exceptionType;
      $window.open(supportUrl, '_blank');
    }
  }]);
})();