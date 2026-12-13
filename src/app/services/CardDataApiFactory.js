(function() {
'use strict';
angular.module('creditCardApp')
.factory('CardDataApiFactory', ['$http', '$q', function($http, $q) {
var baseUrl = '/api/cards';
return {
getCardDetails: function(cardId) {
return $http.get(baseUrl + '/' + cardId)
.then(function(response) {
return response.data;
})
.catch(function(error) {
return $q.reject(error);
});
},
getAllCards: function() {
return $http.get(baseUrl)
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