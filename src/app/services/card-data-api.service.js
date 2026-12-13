(function(){
'use strict';
angular.module('creditCardApp').service('CardDataAPIService',['$http','$q',function($http,$q){
var baseUrl='/api/cards';
this.fetchCards=function(){
var deferred=$q.defer();
$http.get(baseUrl).then(function(response){
var cards=response.data.map(function(card){
return{
cardId:card.cardId,
cardNumber:maskCardNumber(card.cardNumber),
cardType:card.cardType,
bankName:card.bankName,
cardHolderName:card.cardHolderName,
creditLimit:card.creditLimit,
availableCredit:card.availableCredit,
outstandingAmount:card.outstandingAmount,
expiryDate:card.expiryDate,
status:card.status
};
});
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getCardById=function(cardId){
var deferred=$q.defer();
$http.get(baseUrl+'/'+cardId).then(function(response){
var card=response.data;
card.cardNumber=maskCardNumber(card.cardNumber);
deferred.resolve(card);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
function maskCardNumber(cardNumber){
if(!cardNumber||cardNumber.length<4)return'****';
return'****-****-****-'+cardNumber.slice(-4);
}
}]);
})();