(function(){
'use strict';
angular.module('creditCardApp').factory('cardManagementService',['$http','$q','$cacheFactory','authService',function($http,$q,$cacheFactory,authService){
const cache=$cacheFactory('cardCache');
const API_BASE='/api/cards';
const mockCards=[
{cardId:'c1',userId:'user-001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Visa Platinum',totalLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,lastUpdated:new Date(),isActive:true},
{cardId:'c2',userId:'user-001',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardName:'MasterCard Gold',totalLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:5200,lastUpdated:new Date(),isActive:true},
{cardId:'c3',userId:'user-001',cardNumber:'**** **** **** 9012',cardType:'Amex',cardName:'Amex Blue',totalLimit:40000,availableCredit:30000,outstandingAmount:10000,monthlySpend:6300,lastUpdated:new Date(),isActive:true},
{cardId:'c4',userId:'user-001',cardNumber:'**** **** **** 3456',cardType:'Visa',cardName:'Visa Signature',totalLimit:60000,availableCredit:45000,outstandingAmount:15000,monthlySpend:9200,lastUpdated:new Date(),isActive:true},
{cardId:'c5',userId:'user-001',cardNumber:'**** **** **** 7890',cardType:'MasterCard',cardName:'MasterCard Platinum',totalLimit:35000,availableCredit:28000,outstandingAmount:7000,monthlySpend:4800,lastUpdated:new Date(),isActive:true}
];
return{
getUserCards:function(){
const deferred=$q.defer();
const cachedCards=cache.get('userCards');
if(cachedCards){
deferred.resolve(cachedCards);
}else{
deferred.resolve(mockCards);
cache.put('userCards',mockCards);
}
return deferred.promise;
},
getCardDetails:function(cardId){
const deferred=$q.defer();
const cachedCards=cache.get('userCards')||mockCards;
const card=cachedCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
deferred.reject({error:'Card not found'});
}
return deferred.promise;
}
};
}]);
})();