(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService',['$http','$q','API_ENDPOINTS','AuthService',function($http,$q,API_ENDPOINTS,AuthService){
var cachedCards=null;
function fetchAllCards(){
if(cachedCards){
return $q.resolve(cachedCards);
}
var mockCards=[{cardId:'card001',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:50000,currentBalance:15000,availableCredit:35000,outstandingAmount:15000,status:'active'},{cardId:'card002',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'Mastercard',creditLimit:30000,currentBalance:8000,availableCredit:22000,outstandingAmount:8000,status:'active'},{cardId:'card003',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:70000,currentBalance:25000,availableCredit:45000,outstandingAmount:25000,status:'inactive'}];
cachedCards=mockCards;
return $q.resolve(mockCards);
}
function fetchUserCards(userId){
return fetchAllCards();
}
function clearCache(){
cachedCards=null;
}
return{fetchAllCards:fetchAllCards,fetchUserCards:fetchUserCards,clearCache:clearCache};
}]);
})();