(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardSelectionService', ['$rootScope', 'cardRepositoryService', function($rootScope, cardRepositoryService) {
      var activeCardId = null;
      this.setActiveCard = function(cardId) {
        activeCardId = cardId;
        $rootScope.$broadcast('card:selected', cardId);
      };
      this.getActiveCard = function() {
        return activeCardId;
      };
    }]);
})();