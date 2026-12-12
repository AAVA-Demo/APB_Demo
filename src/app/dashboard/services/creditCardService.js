(function() {
'use strict';
angular.module('dashboard').service('creditCardService', ['$http', '$q', 'apiService', function($http, $q, apiService) {
this.getCreditCards = function(userId) {
return apiService.get('/cards', { userId: userId }).then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching credit cards:', error);
return $q.reject(error);
});
};
this.getCardById = function(cardId) {
return apiService.get('/cards/' + cardId).then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching card details:', error);
return $q.reject(error);
});
};
}]);
})();