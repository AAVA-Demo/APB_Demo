(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api/cards';
const cache={data:null,timestamp:null,TTL:30000};
const mockCards=[
{cardId:'card_001',cardNumber:'****1234',cardType:'Visa',creditLimit:50000,currentBalance:15000,availableCredit:35000,outstandingAmount:15000},
{cardId:'card_002',cardNumber:'****5678',cardType:'MasterCard',creditLimit:30000,currentBalance:8000,availableCredit:22000,outstandingAmount:8000},
{cardId:'card_003',cardNumber:'****9012',cardType:'Amex',creditLimit:70000,currentBalance:25000,availableCredit:45000,outstandingAmount:25000}
];
function isCacheValid(){
return cache.data&&cache.timestamp&&(Date.now()-cache.timestamp<cache.TTL);
}
function fetchAllCards(userId,token){
if(isCacheValid()){
return $q.resolve(cache.data);
}
return $q.resolve(mockCards).then(function(cards){
cache.data=cards;
cache.timestamp=Date.now();
return cards;
});
}
return{fetchAllCards:fetchAllCards};
}]);
})();