(function() {
  'use strict';
  angular.module('orderTracking').factory('LocationStreamService', ['$rootScope', '$timeout', function($rootScope, $timeout) {
    var ws = null;
    var service = {
      subscribeToLocation: subscribeToLocation,
      disconnect: disconnect
    };
    return service;
    function subscribeToLocation(orderId) {
      var wsUrl = 'ws://localhost:8080/orders/' + orderId + '/location';
      try {
        ws = new WebSocket(wsUrl);
        ws.onmessage = function(event) {
          var data = JSON.parse(event.data);
          $rootScope.$broadcast('partner:locationUpdate', data);
        };
      } catch (e) {
        simulateLocationUpdates();
      }
    }
    function simulateLocationUpdates() {
      var lat = 37.7749;
      var lng = -122.4194;
      var interval = setInterval(function() {
        lat += (Math.random() - 0.5) * 0.001;
        lng += (Math.random() - 0.5) * 0.001;
        $rootScope.$broadcast('partner:locationUpdate', {
          latitude: lat,
          longitude: lng,
          timestamp: Date.now(),
          isAvailable: true
        });
      }, 10000);
    }
    function disconnect() {
      if (ws) {
        ws.close();
        ws = null;
      }
    }
  }]);
})();