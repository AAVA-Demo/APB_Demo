(function(){
'use strict';
angular.module('creditCardApp').service('CardService',['$http','$q',function($http,$q){
this.getAllCards=function(){
return $http.get('/api/cards').then(function(response){
return response.data.map(function(card){
return{
cardId:card.cardId,
cardNumber:card.cardNumber,
cardType:card.cardType,
cardNetwork:card.cardNetwork||'Unknown',
creditLimit:card.creditLimit||0,
availableCredit:card.availableCredit||0,
outstandingBalance:card.outstandingBalance||0,
lastFourDigits:card.lastFourDigits||card.cardNumber.slice(-4),
expiryDate:card.expiryDate,
cardholderName:card.cardholderName,
isActive:card.isActive!==false
};
});
},function(error){
return $q.reject(error);
});
};
this.getCardDetails=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
var card=response.data;
return{
cardId:card.cardId,
cardNumber:card.cardNumber,
cardType:card.cardType,
cardNetwork:card.cardNetwork||'Unknown',
creditLimit:card.creditLimit||0,
availableCredit:card.availableCredit||0,
outstandingBalance:card.outstandingBalance||0,
lastFourDigits:card.lastFourDigits||card.cardNumber.slice(-4),
expiryDate:card.expiryDate,
cardholderName:card.cardholderName,
isActive:card.isActive!==false
};
},function(error){
return $q.reject(error);
});
};
}]);
})();