(function() {
'use strict';
angular.module('creditCardApp')
.factory('CreditCardApiFactory', ['$http', '$q', function($http, $q) {
var baseUrl = '/api/cards';
return {
getAllCards: function() {
return $http.get(baseUrl)
.then(function(response) {
return response.data;
})
.catch(function(error) {
return $q.reject(error);
});
},
getCardById: function(cardId) {
return $http.get(baseUrl + '/' + cardId)
.then(function(response) {
return response.data;
})
.catch(function(error) {
return $q.reject(error);
});
}
};
}]);
})();