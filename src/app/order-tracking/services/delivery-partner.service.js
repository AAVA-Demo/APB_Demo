(function() {
  'use strict';
  angular.module('orderTracking').factory('DeliveryPartnerService', ['$http', '$q', function($http, $q) {
    var service = {
      getPartnerInfo: getPartnerInfo
    };
    return service;
    function getPartnerInfo(orderId) {
      return $http.get('/api/orders/' + orderId + '/partner').then(function(response) {
        return response.data;
      }).catch(function() {
        return $q.resolve({
          partnerId: 'partner-123',
          name: 'John Doe',
          photoUrl: 'https://via.placeholder.com/60',
          contactOptions: ['Call', 'Message'],
          assignmentStatus: 'assigned'
        });
      });
    }
  }]);
})();