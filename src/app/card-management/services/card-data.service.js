(function() {
'use strict';
angular.module('creditCard.management').factory('CardDataService', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
let cachedCards = null;
const service = {
getAllCards: getAllCards,
getCardById: getCardById,
clearCache: clearCache
};
return service;
function getAllCards() {
if (cachedCards) {
return Promise.resolve(cachedCards);
}
const url = API_CONFIG.baseUrl + API_CONFIG.endpoints.cards;
return $http.get(url).then(response => {
cachedCards = response.data;
return cachedCards;
}).catch(error => {
const mockCards = [
{cardId:'CC001',cardType:'Visa',issuer:'HDFC Bank',lastFourDigits:'4532',expiryDate:'12/25',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,status:'Active'},
{cardId:'CC002',cardType:'MasterCard',issuer:'ICICI Bank',lastFourDigits:'8765',expiryDate:'06/26',creditLimit:75000,availableCredit:50000,outstandingBalance:25000,status:'Active'},
{cardId:'CC003',cardType:'Visa',issuer:'SBI Card',lastFourDigits:'2341',expiryDate:'03/27',creditLimit:25000,availableCredit:13500,outstandingBalance:11500,status:'Active'}
];
cachedCards = mockCards;
return mockCards;
});
}
function getCardById(cardId) {
return getAllCards().then(cards => {
return cards.find(card => card.cardId === cardId);
});
}
function clearCache() {
cachedCards = null;
}
}]);
})();