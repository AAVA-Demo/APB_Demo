(function() {
'use strict';
angular.module('ccDashboardModule').service('CreditCardDataService', ['ApiService', '$q', function(ApiService, $q) {
this.getCards = function() {
return ApiService.get('/cards').then(function(data) {
return data.map(function(card) {
return {
cardId: card.cardId,
cardNumber: card.cardNumber,
cardType: card.cardType,
creditLimit: card.creditLimit || 0,
availableCredit: card.availableCredit || 0,
outstandingBalance: card.outstandingBalance || 0,
status: card.status || 'Active'
};
});
}).catch(function(error) {
console.error('Error fetching cards:', error);
return $q.reject(error);
});
};
}]);
})();