(function() {
  'use strict';
  angular.module('orderTracking').factory('ETAService', ['$http', '$q', function($http, $q) {
    var service = {
      getRevisedETA: getRevisedETA,
      getDeliveryETA: getDeliveryETA
    };
    return service;
    function getRevisedETA(orderId) {
      return $http.get('/api/orders/' + orderId + '/eta').then(function(response) {
        return response.data;
      }).catch(function() {
        return $q.resolve({
          estimatedArrival: new Date(Date.now() + 45 * 60000).toISOString(),
          timeWindow: {
            start: new Date(Date.now() + 40 * 60000).toISOString(),
            end: new Date(Date.now() + 50 * 60000).toISOString()
          },
          materialChange: true,
          delayMinutes: 15
        });
      });
    }
    function getDeliveryETA(orderId) {
      return getRevisedETA(orderId);
    }
  }]);
})();