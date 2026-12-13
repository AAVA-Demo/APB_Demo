(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('creditCardCache');
var apiBase='/api/creditcards';
function fetchAllCreditCards(){
var cached=cache.get('allCards');
if(cached){return $q.resolve(cached);}
return $http.get(apiBase).then(function(response){
var cards=response.data||getMockCards();
cache.put('allCards',cards);
return cards;
},function(error){
console.error('Error fetching credit cards:',error);
var mock=getMockCards();
cache.put('allCards',mock);
return mock;
});
}
function fetchCardMetadata(cardIds){
var cached=cache.get('cardMetadata');
if(cached){return $q.resolve(cached);}
return $http.get(apiBase+'/metadata',{params:{cards:cardIds}}).then(function(response){
var metadata=response.data||getMockCards();
cache.put('cardMetadata',metadata);
return metadata;
},function(error){
console.error('Error fetching card metadata:',error);
var mock=getMockCards();
cache.put('cardMetadata',mock);
return mock;
});
}
function getMockCards(){
return[
{cardId:'card1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Visa Platinum',creditLimit:50000,currentBalance:15000,monthlySpend:8500,outstandingAmount:15000},
{cardId:'card2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardName:'MasterCard Gold',creditLimit:30000,currentBalance:8000,monthlySpend:5200,outstandingAmount:8000},
{cardId:'card3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardName:'Amex Blue',creditLimit:40000,currentBalance:12000,monthlySpend:6300,outstandingAmount:12000}
];
}
return{fetchAllCreditCards:fetchAllCreditCards,fetchCardMetadata:fetchCardMetadata};
}]);
})();