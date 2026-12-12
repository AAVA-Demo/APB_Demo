angular.module('creditCardApp').factory('creditCardDataFactory', ['$http', '$q', 'authFactory', function($http, $q, authFactory) {
const factory = {};
const cache = {};
factory.getCreditCards = function(cardIds) {
const deferred = $q.defer();
const cacheKey = cardIds ? cardIds.join(',') : 'all';
if (cache[cacheKey]) {
deferred.resolve(cache[cacheKey]);
return deferred.promise;
}
const url = cardIds ? '/api/creditcards?ids=' + cardIds.join(',') : '/api/creditcards';
$http.get(url, {headers: authFactory.getAuthHeaders()}).then(function(response) {
const mockData = [
{cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, outstandingAmount: 12000, availableCredit: 38000, monthlySpend: 8500, lastUpdated: new Date(), isActive: true},
{cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 30000, outstandingAmount: 5000, availableCredit: 25000, monthlySpend: 4200, lastUpdated: new Date(), isActive: true},
{cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 75000, outstandingAmount: 20000, availableCredit: 55000, monthlySpend: 15000, lastUpdated: new Date(), isActive: true}
];
cache[cacheKey] = mockData;
deferred.resolve(mockData);
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);