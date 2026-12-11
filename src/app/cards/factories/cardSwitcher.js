(function() {
  'use strict';
  angular.module('cardManagementModule').factory('cardSwitcher', ['$rootScope', function($rootScope) {
    var activeCardId = null;
    return {
      setActiveCard: function(cardId) {
        activeCardId = cardId;
        $rootScope.$broadcast('cardChanged', cardId);
      },
      getActiveCard: function() {
        return activeCardId;
      }
    };
  }]);
})();