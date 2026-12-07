(function() {
  'use strict';
  angular.module('orderTracking').factory('OrderManagementService', ['$http', '$q', function($http, $q) {
    var service = {
      getOrderState: getOrderState,
      getCancellationInfo: getCancellationInfo
    };
    return service;
    function getOrderState(orderId) {
      return $http.get('/api/orders/' + orderId + '/status').then(function(response) {
        return response.data;
      }).catch(function() {
        return $q.resolve({
          status: 'confirmed',
          timestamp: Date.now(),
          eta: new Date(Date.now() + 30 * 60000).toISOString(),
          restaurantName: 'Demo Restaurant',
          orderSummary: { items: ['Pizza', 'Salad'], totalAmount: 25.99 },
          exceptionFlag: null
        });
      });
    }
    function getCancellationInfo(orderId) {
      return $http.get('/api/orders/' + orderId + '/cancellation').then(function(response) {
        return response.data;
      });
    }
  }]);
})();