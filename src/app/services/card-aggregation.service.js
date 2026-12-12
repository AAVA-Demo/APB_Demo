(function(){
'use strict';
angular.module('creditCardApp').service('CardAggregationService',CardAggregationService);
CardAggregationService.$inject=['$http','$q','AuthService'];
function CardAggregationService($http,$q,AuthService){
var vm=this;
var mockCards=[{cardId:'card_001',userId:'demo_user_123',cardNumber:'**** **** **** 1234',cardType:'Visa',cardIssuer:'Chase',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,monthlySpend:2300,expiryDate:'12/25',status:'Active'},{cardId:'card_002',userId:'demo_user_123',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardIssuer:'Citi',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,monthlySpend:1500,expiryDate:'08/26',status:'Active'},{cardId:'card_003',userId:'demo_user_123',cardNumber:'**** **** **** 9012',cardType:'Amex',cardIssuer:'American Express',creditLimit:15000,availableCredit:11200,outstandingAmount:3800,monthlySpend:1050.75,expiryDate:'03/27',status:'Active'}];
vm.getCards=function(cardIds){
var deferred=$q.defer();
setTimeout(function(){
var filtered=mockCards.filter(function(c){return cardIds.indexOf(c.cardId)!==-1;});
deferred.resolve(filtered);
},300);
return deferred.promise;
};
vm.getCardById=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
deferred.reject({error:'Card not found'});
}
},200);
return deferred.promise;
};
}
})();