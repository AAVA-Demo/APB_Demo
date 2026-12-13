(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q',function($http,$q){
const API_BASE='/api/creditcards';
const cache={};
return{
fetchAllCards:function(){
if(cache.allCards){
return $q.resolve(cache.allCards);
}
return $http.get(API_BASE).then(function(response){
const cards=response.data||[
{cardId:'1',cardNumber:'**** **** **** 1234',balance:2500,creditLimit:10000,availableCredit:7500,monthlySpend:1200},
{cardId:'2',cardNumber:'**** **** **** 5678',balance:1800,creditLimit:15000,availableCredit:13200,monthlySpend:900},
{cardId:'3',cardNumber:'**** **** **** 9012',balance:3200,creditLimit:20000,availableCredit:16800,monthlySpend:1500}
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
}
};
}]);
})();