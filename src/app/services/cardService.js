(function() {
'use strict';
angular.module('creditCardApp').factory('cardService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api/cards';
const mockCards = [
{
cardId: 'CC001',
cardNumber: '**** **** **** 1234',
cardType: 'Visa Platinum',
cardHolderName: 'John Doe',
creditLimit: 50000,
outstandingBalance: 12500,
availableCredit: 37500,
expiryDate: '12/25',
status: 'Active'
},
{
cardId: 'CC002',
cardNumber: '**** **** **** 5678',
cardType: 'MasterCard Gold',
cardHolderName: 'John Doe',
creditLimit: 75000,
outstandingBalance: 28350,
availableCredit: 46650,
expiryDate: '08/26',
status: 'Active'
},
{
cardId: 'CC003',
cardNumber: '**** **** **** 9012',
cardType: 'Visa Signature',
cardHolderName: 'John Doe',
creditLimit: 25000,
outstandingBalance: 10500,
availableCredit: 14500,
expiryDate: '03/27',
status: 'Active'
}
];
let cachedCards = null;
return {
getAllCards: function() {
const deferred = $q.defer();
if (cachedCards) {
deferred.resolve(angular.copy(cachedCards));
} else {
setTimeout(() => {
cachedCards = angular.copy(mockCards);
deferred.resolve(angular.copy(mockCards));
}, 400);
}
return deferred.promise;
},
getCardDetails: function(cardId) {
const deferred = $q.defer();
setTimeout(() => {
const card = mockCards.find(c => c.cardId === cardId);
if (card) {
deferred.resolve(angular.copy(card));
} else {
deferred.reject('Card not found');
}
}, 300);
return deferred.promise;
}
};
}]);
})();