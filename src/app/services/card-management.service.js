(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',CardManagementService);
CardManagementService.$inject=['$http','$q','AuthFactory','$cacheFactory'];
function CardManagementService($http,$q,AuthFactory,$cacheFactory){
var apiBase='/api/cards';
var cache=$cacheFactory('cardCache');
this.getAllCards=function(){
var cacheKey='allCards';
var cached=cache.get(cacheKey);
if(cached)return $q.resolve(cached);
var config=AuthFactory.injectAuthHeader({});
return $http.get(apiBase,config).then(function(response){
var data=response.data.cards||mockCards();
cache.put(cacheKey,data);
return data;
}).catch(function(error){
console.error('CardManagementService.getAllCards error:',error);
var mock=mockCards();
cache.put(cacheKey,mock);
return mock;});
};
this.getCardById=function(cardId){
return this.getAllCards().then(function(cards){
var card=cards.find(function(c){return c.cardId===cardId;});
if(!card)return $q.reject('Card not found');
return card;
});
};
function mockCards(){
return[{cardId:'C001',cardNumber:'****1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:50000,currentBalance:12000,availableCredit:38000,outstandingAmount:12000,monthlySpend:8500,expiryDate:'12/25',status:'Active',issuer:'HDFC Bank'},{cardId:'C002',cardNumber:'****5678',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:30000,currentBalance:8000,availableCredit:22000,outstandingAmount:8000,monthlySpend:5200,expiryDate:'06/26',status:'Active',issuer:'ICICI Bank'},{cardId:'C003',cardNumber:'****9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:100000,currentBalance:45000,availableCredit:55000,outstandingAmount:45000,monthlySpend:11300,expiryDate:'09/27',status:'Active',issuer:'American Express'}];
}
}
})();