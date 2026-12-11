(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q',function($http,$q){
this.getAllCards=function(){
return $http.get('/api/cards').then(function(response){
return response.data.map(function(card){
return{
cardId:card.cardId,
cardNumber:card.cardNumber,
cardType:card.cardType,
creditLimit:card.creditLimit||0,
availableCredit:card.availableCredit||0,
outstandingBalance:card.outstandingBalance||0,
lastFourDigits:card.lastFourDigits||card.cardNumber.slice(-4)
};
});
},function(error){
return $q.reject(error);
});
};
this.getCardById=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();