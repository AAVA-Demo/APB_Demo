(function() {
'use strict';
angular.module('creditCardApp')
.service('CardDataService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
this.getAllCards = function() {
return CreditCardDataFactory.getAllCards()
.then(function(cards) {
if (!cards || cards.length === 0) {
return [];
}
return cards.map(function(card) {
return {
cardId: card.cardId,
cardNumber: card.cardNumber,
cardHolderName: card.cardHolderName,
bankName: card.bankName || 'N/A',
cardType: card.cardType || 'Standard',
creditLimit: card.creditLimit,
availableCredit: card.availableCredit,
outstandingAmount: card.outstandingAmount,
status: card.status,
expiryDate: card.expiryDate || 'N/A',
maskedNumber: '****' + (card.cardNumber ? card.cardNumber.slice(-4) : '****')
};
});
})
.catch(function(error) {
return $q.reject(error);
});
};
}]);
})();