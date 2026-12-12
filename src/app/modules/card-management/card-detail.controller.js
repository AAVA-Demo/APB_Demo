(function() {
'use strict';
angular.module('app.cardManagement').controller('CardDetailController', ['$scope', '$routeParams', 'CardService', 'CardSpendService', function($scope, $routeParams, CardService, CardSpendService) {
var vm = this;
vm.cardDetails = null;
vm.spendSummary = null;
vm.loading = true;
vm.error = null;
var cardId = $routeParams.cardId;
CardService.getCardDetails(cardId).then(function(card) {
vm.cardDetails = card;
return CardSpendService.getCardSpend(cardId);
}).then(function(spend) {
vm.spendSummary = spend;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load card details';
vm.loading = false;
});
}]);
})();