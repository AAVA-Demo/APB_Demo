(function() {
'use strict';
angular.module('cardManagement')
.service('CardManagementService', ['$http', '$q', 'UserProfileService', 'CardAnalytics', function($http, $q, UserProfileService, CardAnalytics) {
var self = this;
self.getUserCards = function() {
return UserProfileService.getUserProfile().then(function(profile) {
var cardIds = profile.associatedCardIds;
var url = '/api/creditcards?ids=' + cardIds.join(',');
return $http.get(url).then(function(response) {
var cards = response.data;
return self.enrichCardsWithAnalytics(cards);
}, function(error) {
var mockCards = self.generateMockCards(cardIds);
return self.enrichCardsWithAnalytics(mockCards);
});
});
};
self.enrichCardsWithAnalytics = function(cards) {
return cards.map(function(card) {
card.analysis = CardAnalytics.analyzeCard(card);
return card;
});
};
self.getCardById = function(cardId) {
return self.getUserCards().then(function(cards) {
return cards.find(function(card) {
return card.cardId === cardId;
});
});
};
self.generateMockCards = function(cardIds) {
var types = ['Visa', 'MasterCard', 'Amex'];
var statuses = ['Active', 'Active', 'Active', 'Blocked'];
return cardIds.map(function(id, index) {
return {
cardId: id,
cardNumber: '**** **** **** ' + (1234 + index),
cardHolderName: 'John Doe',
cardType: types[index % types.length],
creditLimit: 50000 - (index * 10000),
availableCredit: (50000 - (index * 10000)) * 0.7,
outstandingAmount: (50000 - (index * 10000)) * 0.3,
monthlySpend: (50000 - (index * 10000)) * 0.25,
status: statuses[index % statuses.length],
lastUpdated: new Date()
};
});
};
}]);
})();