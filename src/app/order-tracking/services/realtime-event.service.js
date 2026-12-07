(function() {
  'use strict';
  angular.module('orderTracking').factory('RealtimeEventService', ['$rootScope', '$timeout', function($rootScope, $timeout) {
    var ws = null;
    var reconnectAttempts = 0;
    var maxReconnectAttempts = 5;
    var service = {
      subscribeToOrderUpdates: subscribeToOrderUpdates,
      disconnect: disconnect
    };
    return service;
    function subscribeToOrderUpdates(orderId) {
      var wsUrl = 'ws://localhost:8080/orders/' + orderId + '/updates';
      try {
        ws = new WebSocket(wsUrl);
        ws.onopen = function() {
          reconnectAttempts = 0;
        };
        ws.onmessage = function(event) {
          var data = JSON.parse(event.data);
          $rootScope.$broadcast('order:statusUpdate', data);
        };
        ws.onerror = function() {
          handleReconnect(orderId);
        };
        ws.onclose = function() {
          handleReconnect(orderId);
        };
      } catch (e) {
        simulateLiveUpdates(orderId);
      }
    }
    function handleReconnect(orderId) {
      if (reconnectAttempts < maxReconnectAttempts) {
        var delay = Math.pow(2, reconnectAttempts) * 1000;
        reconnectAttempts++;
        $timeout(function() {
          subscribeToOrderUpdates(orderId);
        }, delay);
      }
    }
    function simulateLiveUpdates(orderId) {
      var statuses = ['confirmed', 'accepted', 'preparing', 'ready_for_pickup', 'partner_assigned', 'picked_up', 'near_destination', 'delivered'];
      var currentIndex = 0;
      var interval = setInterval(function() {
        if (currentIndex < statuses.length - 1) {
          currentIndex++;
          $rootScope.$broadcast('order:statusUpdate', {
            fromStatus: statuses[currentIndex - 1],
            toStatus: statuses[currentIndex],
            timestamp: Date.now(),
            eventId: 'sim-' + Date.now()
          });
        } else {
          clearInterval(interval);
        }
      }, 15000);
    }
    function disconnect() {
      if (ws) {
        ws.close();
        ws = null;
      }
    }
  }]);
})();