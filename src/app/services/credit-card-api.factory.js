(function() {
'use strict';
angular.module('creditCardApp').factory('CreditCardAPI', ['$http', '$q', CreditCardAPIFactory]);
function CreditCardAPIFactory($http, $q) {
var mockData = [
{cardId: 'CARD-001', cardName: 'Visa Platinum', cardNumber: '**** **** **** 1234', creditLimit: 50000, currentBalance: 12500, availableCredit: 37500, outstandingAmount: 12500, monthlySpend: 8200, dueDate: new Date('2024-02-15'), status: 'Active'},
{cardId: 'CARD-002', cardName: 'MasterCard Gold', cardNumber: '**** **** **** 5678', creditLimit: 30000, currentBalance: 8500, availableCredit: 21500, outstandingAmount: 8500, monthlySpend: 5300, dueDate: new Date('2024-02-20'), status: 'Active'},
{cardId: 'CARD-003', cardName: 'Amex Blue', cardNumber: '**** ****** *9012', creditLimit: 40000, currentBalance: 15000, availableCredit: 25000, outstandingAmount: 15000, monthlySpend: 9800, dueDate: new Date('2024-02-18'), status: 'Active'}
];
return {
fetchCreditCards: function() {
var deferred = $q.defer();
setTimeout(function() {
deferred.resolve(angular.copy(mockData));
}, 300);
return deferred.promise;
}
};
}
})();