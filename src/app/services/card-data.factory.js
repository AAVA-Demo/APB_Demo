(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataFactory',['$http','$q',function($http,$q){
const API_BASE='/api/creditcards';
const cache={};
return{
fetchAllCards:function(){
if(cache.allCards){
return $q.resolve(cache.allCards);
}
return $http.get(API_BASE).then(function(response){
const cards=response.data||[
{cardId:'1',cardType:'Visa',cardNumber:'**** **** **** 1234',issuer:'Chase Bank',creditLimit:10000,balance:2500,availableCredit:7500,monthlySpend:1200,lastFourDigits:'1234'},
{cardId:'2',cardType:'MasterCard',cardNumber:'**** **** **** 5678',issuer:'Citi Bank',creditLimit:15000,balance:1800,availableCredit:13200,monthlySpend:900,lastFourDigits:'5678'},
{cardId:'3',cardType:'Visa',cardNumber:'**** **** **** 9012',issuer:'Bank of America',creditLimit:20000,balance:3200,availableCredit:16800,monthlySpend:1500,lastFourDigits:'9012'}
];
cache.allCards=cards;
return cards;
}).catch(function(error){
console.error('Error fetching cards:',error);
if(cache.allCards){
return cache.allCards;
}
return[];
});
},
fetchCardDetails:function(cardId){
const cacheKey='card_'+cardId;
if(cache[cacheKey]){
return $q.resolve(cache[cacheKey]);
}
return $http.get(API_BASE+'/'+cardId).then(function(response){
const card=response.data;
cache[cacheKey]=card;
return card;
}).catch(function(error){
console.error('Error fetching card details:',error);
return self.fetchAllCards().then(function(cards){
return cards.find(function(c){return c.cardId===cardId;})||null;
});
});
}
};
}]);
})();