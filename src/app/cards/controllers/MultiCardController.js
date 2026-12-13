(function() {
'use strict';
angular.module('multiCardManagement').controller('MultiCardController', ['$scope', '$routeParams', '$location', 'UserProfileService', 'CardRepositoryFactory', 'AuthService', '$q', function($scope, $routeParams, $location, UserProfileService, CardRepositoryFactory, AuthService, $q) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.loading = true;
vm.error = null;
function init() {
if ($routeParams.cardId) {
loadCardDetail($routeParams.cardId);
} else {
loadAllCards();
}
}
function loadAllCards() {
var userId = AuthService.getUserId();
UserProfileService.getUserProfile(userId).then(function(profile) {
var cardPromises = profile.linkedCardIds.map(function(cardId) {
return CardRepositoryFactory.getCardDetails(cardId);
});
$q.all(cardPromises).then(function(cards) {
vm.cards = cards.map(function(card) {
card.utilizationRate = ((card.currentBalance / card.creditLimit) * 100).toFixed(2);
return card;
});
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load card details.';
vm.loading = false;
});
}, function(error) {
vm.error = 'Failed to load user profile.';
vm.loading = false;
});
}
function loadCardDetail(cardId) {
CardRepositoryFactory.getCardDetails(cardId).then(function(card) {
card.utilizationRate = ((card.currentBalance / card.creditLimit) * 100).toFixed(2);
vm.selectedCard = card;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load card details.';
vm.loading = false;
});
}
vm.viewCardDetail = function(cardId) {
$location.path('/cards/' + cardId);
};
vm.backToList = function() {
$location.path('/cards');
};
init();
}]);
})();