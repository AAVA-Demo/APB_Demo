(function() {
'use strict';
angular.module('app.cardManagement').factory('CardComparisonFactory', [function() {
return {
compare: function(cards) {
return cards.map(function(card) {
return {
cardId: card.cardId,
cardType: card.cardType,
issuer: card.issuer,
creditLimit: card.creditLimit,
currentBalance: card.currentBalance,
availableCredit: card.availableCredit,
utilizationPercentage: card.creditLimit > 0 ? ((card.currentBalance / card.creditLimit) * 100).toFixed(2) : 0
};
});
}
};
}]);
})();