(function() {
'use strict';
angular.module('transactions').service('creditCardService', ['$http', '$q', 'apiService', function($http, $q, apiService) {
var cardCache = {};
this.getCardDetails = function(cardId) {
if (cardCache[cardId]) {
return $q.resolve(cardCache[cardId]);
}
return apiService.get('/cards/' + cardId).then(function(response) {
cardCache[cardId] = response.data;
return response.data;
}).catch(function(error) {
console.error('Error fetching card details:', error);
return $q.reject(error);
});
};
this.getAllCards = function() {
return apiService.get('/cards').then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching cards:', error);
return $q.reject(error);
});
};
}]);
})();