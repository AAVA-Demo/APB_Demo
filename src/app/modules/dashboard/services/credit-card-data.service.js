(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('CreditCardDataService',CreditCardDataService);
CreditCardDataService.$inject=['$http','$q','API_CONFIG'];
function CreditCardDataService($http,$q,API_CONFIG){
var service={
fetchAllCards:fetchAllCards,
fetchCardById:fetchCardById
};
return service;
function fetchAllCards(){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.cardsSummary;
return $http.get(url).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
function fetchCardById(cardId){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.cards+'/'+cardId;
return $http.get(url).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
}
})();