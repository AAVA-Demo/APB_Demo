(function() {
  'use strict';
  angular.module('orderTracking').directive('liveMap', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        location: '<',
        isVisible: '<'
      },
      template: '<div ng-if="isVisible && location.isAvailable" class="live-map" id="map-container"></div><div ng-if="!isVisible || !location.isAvailable" class="map-fallback"><p>Map will appear once delivery partner location is available</p></div>',
      link: function(scope, element) {
        var map = null;
        var marker = null;
        scope.$watch('location', function(newLocation) {
          if (newLocation && newLocation.isAvailable && scope.isVisible) {
            $timeout(function() {
              if (!map) {
                initMap(newLocation);
              } else {
                updateMarker(newLocation);
              }
            }, 100);
          }
        }, true);
        function initMap(location) {
          var mapContainer = element[0].querySelector('#map-container');
          if (!mapContainer) return;
          if (typeof google !== 'undefined' && google.maps) {
            var center = { lat: location.latitude, lng: location.longitude };
            map = new google.maps.Map(mapContainer, {
              center: center,
              zoom: 14
            });
            marker = new google.maps.Marker({
              position: center,
              map: map,
              title: 'Delivery Partner'
            });
          } else {
            mapContainer.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#f0f0f0;"><p>Map library not loaded. Partner location: ' + location.latitude.toFixed(4) + ', ' + location.longitude.toFixed(4) + '</p></div>';
          }
        }
        function updateMarker(location) {
          if (marker && typeof google !== 'undefined') {
            var newPos = { lat: location.latitude, lng: location.longitude };
            marker.setPosition(newPos);
            map.panTo(newPos);
          }
        }
      }
    };
  }]);
})();