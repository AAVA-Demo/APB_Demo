(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardAPIService',['$http','$q',function($http,$q){
var baseUrl='/api/creditcards';
this.getAllCards=function(){
var deferred=$q.defer();
$http.get(baseUrl).then(function(response){
var cards=response.data.map(function(card){
return{
cardId:card.cardId,
cardNumber:maskCardNumber(card.cardNumber),
cardHolderName:card.cardHolderName,
bankName:card.bankName,
creditLimit:card.creditLimit,
availableCredit:card.availableCredit,
outstandingAmount:card.outstandingAmount,
monthlySpend:card.monthlySpend,
lastUpdated:new Date(card.lastUpdated)
};
});
deferred.resolve(cards);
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