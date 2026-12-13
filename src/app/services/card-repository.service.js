(function(){
'use strict';
angular.module('creditCardApp')
.service('CardRepositoryService',['$http','$q','$cacheFactory','AuthService',function($http,$q,$cacheFactory,AuthService){
var cache=$cacheFactory('cardRepoCache');
var self=this;
var mockCards=[
{cardId:'card1',userId:'user123',cardNumber:'****1234',cardHolderName:'John Doe',cardType:'Visa',bankName:'Chase',creditLimit:10000,currentBalance:3500,availableCredit:6500,expiryDate:new Date('2026-12-31'),status:'active',isEncrypted:false},
{cardId:'card2',userId:'user123',cardNumber:'****5678',cardHolderName:'John Doe',cardType:'Mastercard',bankName:'Citi',creditLimit:15000,currentBalance:5000,availableCredit:10000,expiryDate:new Date('2027-06-30'),status:'active',isEncrypted:false},
{cardId:'card3',userId:'user123',cardNumber:'****9012',cardHolderName:'John Doe',cardType:'Amex',bankName:'American Express',creditLimit:20000,currentBalance:8000,availableCredit:12000,expiryDate:new Date('2028-03-31'),status:'active',isEncrypted:false}
];
self.getAllCards=function(userId,page,pageSize){
var cacheKey='cards_'+userId+'_'+page+'_'+pageSize;
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var filtered=mockCards.filter(function(c){return c.userId===userId;});
if(page&&pageSize){
var start=(page-1)*pageSize;
filtered=filtered.slice(start,start+pageSize);
}
return $q.resolve(filtered).then(function(cards){
cache.put(cacheKey,cards);
return cards;
});
};
self.getCardById=function(cardId){
return $q.resolve(mockCards.find(function(c){return c.cardId===cardId;}));
};
}]);
})();