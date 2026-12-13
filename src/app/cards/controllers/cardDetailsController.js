(function() {
'use strict';
angular.module('creditCardApp.cards').controller('CardDetailsController', ['$scope', '$stateParams', '$state', 'cardDataService', function($scope, $stateParams, $state, cardDataService) {
var vm = this;
vm.card = null;
vm.loading = true;
vm.error = null;
vm.cardId = $stateParams.cardId;
vm.loadCardDetails = function() {
vm.loading = true;
vm.error = null;
cardDataService.getCardById(vm.cardId).then(function(card) {
vm.card = card;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load card details. Please try again.';
vm.loading = false;
});
};
vm.goBack = function() {
$state.go('cards');
};
vm.loadCardDetails();
}]);
})();