(function() {
'use strict';
angular.module('creditCardApp.cards').controller('CardManagementController', ['$scope', '$state', 'cardDataService', function($scope, $state, cardDataService) {
var vm = this;
vm.cards = [];
vm.loading = true;
vm.error = null;
vm.loadCards = function() {
vm.loading = true;
vm.error = null;
cardDataService.getAllCards().then(function(cards) {
vm.cards = cards;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load cards. Please try again.';
vm.loading = false;
});
};
vm.selectCard = function(cardId) {
$state.go('cardDetails', {cardId: cardId});
};
vm.loadCards();
}]);
})();