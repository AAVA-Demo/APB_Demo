(function() {
'use strict';
angular.module('app.cardManagement').controller('CardManagementController', ['$scope', '$location', 'CardService', 'CardComparisonFactory', function($scope, $location, CardService, CardComparisonFactory) {
var vm = this;
vm.cards = [];
vm.selectedCards = [];
vm.comparisonResult = null;
vm.loading = true;
vm.error = null;
CardService.getAllCards().then(function(data) {
vm.cards = data.slice(0, 10);
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load credit cards';
vm.loading = false;
});
vm.viewCardDetail = function(cardId) {$location.path('/cards/' + cardId);};
vm.toggleCardSelection = function(card) {
var idx = vm.selectedCards.indexOf(card);
if (idx > -1) {vm.selectedCards.splice(idx, 1);} else {vm.selectedCards.push(card);}
};
vm.compareCards = function() {
if (vm.selectedCards.length > 1) {
vm.comparisonResult = CardComparisonFactory.compare(vm.selectedCards);
}
};
}]);
})();