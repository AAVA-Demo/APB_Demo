(function() {
'use strict';
angular.module('creditCardApp').service('cardInfoService', CardInfoService);
CardInfoService.$inject = ['$http', '$q', 'API_CONFIG', 'authService'];
function CardInfoService($http, $q, API_CONFIG, authService) {
var vm = this;
vm.getCardMetadata = getCardMetadata;
function getCardMetadata(cardId) {
return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId + '/metadata', {
headers: { 'Authorization': 'Bearer ' + authService.getToken() },
timeout: API_CONFIG.timeout
}).then(function(response) {
return {cardId: cardId, issuer: 'HDFC', features: ['Cashback', 'Rewards'], cardType: 'Visa'};
}).catch(function(error) {
console.error('Error fetching card metadata:', error);
return $q.resolve({cardId: cardId, issuer: 'HDFC', features: ['Cashback'], cardType: 'Visa'});
});
}
}
})();