(function() {
'use strict';
angular.module('creditCardApp.cardManagement').service('CardSelectionService', ['$rootScope', '$timeout', function($rootScope, $timeout) {
const service = this;
let selectedCardId = null;
service.selectCard = function(cardId) {
selectedCardId = cardId;
$timeout(function() {
$rootScope.$broadcast('cardSelected', cardId);
}, 0);
};
service.getSelectedCard = function() {
return selectedCardId;
};
}]);
})();