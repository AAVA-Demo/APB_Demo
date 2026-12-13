(function(){
'use strict';
angular.module('creditCardApp').factory('creditCardService',['$http','$q',function($http,$q){
var mockCards=[{cardId:'CARD1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',totalLimit:20000,availableCredit:15000,outstandingAmount:2000,monthlySpend:3500,expiryDate:'12/25',status:'Active'},{cardId:'CARD2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',totalLimit:15000,availableCredit:10000,outstandingAmount:1800,monthlySpend:4200,expiryDate:'06/26',status:'Active'},{cardId:'CARD3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',totalLimit:15000,availableCredit:7500,outstandingAmount:1400,monthlySpend:4750,expiryDate:'03/27',status:'Active'}];
function fetchAllCards(userId){
var deferred=$q.defer();
setTimeout(function(){
var cards=mockCards.map(function(c){return new window.CreditCard(c);});
deferred.resolve(cards);
},500);
return deferred.promise;
}
function getCardById(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(new window.CreditCard(card));
}else{
deferred.reject('Card not found');
}
},200);
return deferred.promise;
}
return{fetchAllCards:fetchAllCards,getCardById:getCardById};
}]);
})();