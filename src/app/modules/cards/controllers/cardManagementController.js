(function() {
'use strict';
angular.module('creditCardApp').controller('cardManagementController', ['$scope', '$routeParams', '$location', 'cardService', function($scope, $routeParams, $location, cardService) {
const vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.loading = true;
vm.error = null;
vm.cardSelected = function(cardId) {
$location.path(`/cards/${cardId}`);
};
vm.backToList = function() {
$location.path('/cards');
};
if ($routeParams.cardId) {
cardService.getCardDetails($routeParams.cardId).then(function(data) {
vm.selectedCard = data;
vm.loading = false;
$scope.$apply();
}).catch(function(err) {
vm.error = 'Failed to load card details.';
vm.loading = false;
$scope.$apply();
});
} else {
cardService.getAllCards().then(function(data) {
vm.cards = data;
vm.loading = false;
$scope.$apply();
}).catch(function(err) {
vm.error = 'Failed to load credit cards.';
vm.loading = false;
$scope.$apply();
});
}
}]);
})();