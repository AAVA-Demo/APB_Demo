angular.module('multiCardManagement').controller('CardDetailController', ['cardManagementService', 'spendAnalysisService', '$routeParams', '$scope', function(cardManagementService, spendAnalysisService, $routeParams, $scope) {
const vm = this;
vm.card = null;
vm.loading = true;
vm.error = null;
vm.cardId = $routeParams.cardId;
vm.loadCardDetail = function() {
vm.loading = true;
vm.error = null;
cardManagementService.fetchUserCards().then(function(cards) {
vm.card = cards.find(c => c.cardId === vm.cardId);
if (!vm.card) {
vm.error = 'Card not found';
}
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load card details';
vm.loading = false;
$scope.$apply();
});
};
vm.loadCardDetail();
}]);