(function() {
'use strict';
angular.module('creditCard.management').controller('CardListController', ['$scope', '$location', 'CardDataService', function($scope, $location, CardDataService) {
const vm = this;
vm.cards = [];
vm.loading = true;
vm.error = null;
vm.selectCard = selectCard;
activate();
function activate() {
CardDataService.getAllCards().then(cards => {
vm.cards = cards;
vm.loading = false;
}).catch(err => {
vm.error = 'Failed to load cards';
vm.loading = false;
});
}
function selectCard(cardId) {
$location.path('/cards/' + cardId);
}
}]);
})();