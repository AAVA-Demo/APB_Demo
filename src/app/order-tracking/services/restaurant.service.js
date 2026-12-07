(function() {
  'use strict';
  angular.module('orderTracking').factory('RestaurantService', ['$http', function($http) {
    var service = {
      getPreparationStatus: getPreparationStatus
    };
    return service;
    function getPreparationStatus(orderId) {
      return $http.get('/api/restaurants/orders/' + orderId + '/preparation').then(function(response) {
        return response.data;
      });
    }
  }]);
})();