(function(){
'use strict';
angular.module('creditCardModule').factory('CardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var cache={};
var factory={};
factory.getAllCards=function(){
var deferred=$q.defer();
if(cache.cards){
deferred.resolve(cache.cards);
return deferred.promise;
}
$http.get('/api/cards').then(function(response){
cache.cards=response.data;
deferred.resolve(cache.cards);
},function(error){
if(cache.cards){
deferred.resolve(cache.cards);
}else{
var mockCards=factory.mockData();
cache.cards=mockCards;
deferred.resolve(mockCards);
}
});
return deferred.promise;
};
factory.getCardDetails=function(cardId){
var deferred=$q.defer();
if(cache.cards){
var card=cache.cards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
return deferred.promise;
}
}
$http.get('/api/cards/'+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockCards=factory.mockData();
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
deferred.reject(error);
}
});
return deferred.promise;
};
factory.getCardSpendAnalysis=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId+'/spend-analysis').then(function(response){
deferred.resolve(response.data);
},function(error){
var mockAnalysis={cardId:cardId,monthlySpend:5000,categories:[{name:'Food & Dining',amount:1500},{name:'Fuel',amount:800},{name:'Shopping',amount:2700}]};
deferred.resolve(mockAnalysis);
});
return deferred.promise;
};
factory.clearCache=function(){
cache={};
};
factory.mockData=function(){
return[
{cardId:'c1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',totalLimit:50000,availableCredit:35000,outstandingAmount:15000,status:'Active',expiryDate:'12/2025',monthlySpend:8500,lastUpdated:new Date()},
{cardId:'c2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',totalLimit:30000,availableCredit:22000,outstandingAmount:8000,status:'Active',expiryDate:'06/2026',monthlySpend:4200,lastUpdated:new Date()},
{cardId:'c3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',totalLimit:70000,availableCredit:60000,outstandingAmount:10000,status:'Active',expiryDate:'03/2027',monthlySpend:6300,lastUpdated:new Date()}
];
};
return factory;
}]);
})();