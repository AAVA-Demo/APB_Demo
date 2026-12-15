(function(){
'use strict';
angular.module('creditCardApp')
.service('CreditCardDataService',['$http','$q',function($http,$q){
var self=this;
self.getAllCards=function(){
return $http.get('/api/creditcards').then(function(response){
return response.data.map(function(card){
card.availableCredit=card.creditLimit-card.outstandingAmount;
return card;
});
},function(error){
return $q.reject(error);
});
};
self.getCardById=function(cardId){
return $http.get('/api/creditcards/'+cardId).then(function(response){
var card=response.data;
card.availableCredit=card.creditLimit-card.outstandingAmount;
return card;
},function(error){
return $q.reject(error);
});
};
}]);
})();