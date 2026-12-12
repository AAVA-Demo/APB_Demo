(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService',['$http','$q',function($http,$q){
const API_BASE='/api';
const cache={};
return{
getCardData:function(cardId){
const deferred=$q.defer();
if(cache[cardId]){
deferred.resolve(cache[cardId]);
return deferred.promise;
}
$http.get(`${API_BASE}/cards/${cardId}`).then(function(response){
const cardData={
cardId:response.data.cardId,
cardNumber:response.data.cardNumber,
cardType:response.data.cardType,
cardHolderName:response.data.cardHolderName,
expiryDate:response.data.expiryDate,
creditLimit:response.data.creditLimit,
availableCredit:response.data.availableCredit,
outstandingAmount:response.data.outstandingAmount,
monthlySpend:response.data.monthlySpend,
utilizationPercent:((response.data.creditLimit-response.data.availableCredit)/response.data.creditLimit*100).toFixed(2),
status:response.data.status
};
cache[cardId]=cardData;
deferred.resolve(cardData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getCardDetails:function(cardId){
return this.getCardData(cardId);
},
clearCache:function(){
for(let key in cache){
delete cache[key];
}
}
};
}]);
})();