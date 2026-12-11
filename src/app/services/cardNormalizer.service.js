(function() {
'use strict';
angular.module('creditCardApp')
.service('CardNormalizerService', [function() {
this.normalize = function(rawCards) {
if (!rawCards || !rawCards.length) return [];
return rawCards.map(function(card) {
return {
cardId: card.cardId || card.id,
cardNumber: card.cardNumber || card.number || '',
cardType: card.cardType || card.type || 'Unknown',
issuer: card.issuer || card.bank || 'Unknown',
cardHolderName: card.cardHolderName || card.holder || '',
creditLimit: parseFloat(card.creditLimit || card.limit || 0),
currentBalance: parseFloat(card.currentBalance || card.balance || 0),
availableCredit: parseFloat(card.availableCredit || card.available || 0),
outstandingAmount: parseFloat(card.outstandingAmount || card.outstanding || 0),
lastUpdated: card.lastUpdated || new Date()
};
});
};
}]);
})();