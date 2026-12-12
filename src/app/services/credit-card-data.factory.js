(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',CreditCardDataFactory);
CreditCardDataFactory.$inject=['$http','$q','$cacheFactory'];
function CreditCardDataFactory($http,$q,$cacheFactory){
const cache=$cacheFactory('creditCardCache');
const mockCards=[{cardId:'card001',userId:'user123',cardNumber:'****1234',cardType:'Visa',cardName:'Visa Platinum',cardHolderName:'John Doe',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,isActive:true,expiryDate:'12/25',issuer:'Bank A'},{cardId:'card002',userId:'user123',cardNumber:'****5678',cardType:'MasterCard',cardName:'MasterCard Gold',cardHolderName:'John Doe',creditLimit:30000,availableCredit:20000,outstandingBalance:10000,isActive:true,expiryDate:'06/26',issuer:'Bank B'},{cardId:'card003',userId:'user123',cardNumber:'****9012',cardType:'Amex',cardName:'American Express',cardHolderName:'John Doe',creditLimit:70000,availableCredit:50000,outstandingBalance:20000,isActive:true,expiryDate:'09/27',issuer:'Bank C'}];
return{fetchAllCards:fetchAllCards,fetchUserCards:fetchUserCards};
function fetchAllCards(userId){
const cacheKey=`cards_${userId}`;
const cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
const deferred=$q.defer();
setTimeout(()=>{
const userCards=mockCards.filter(c=>c.userId===userId);
cache.put(cacheKey,userCards);
deferred.resolve(userCards);
},100);
return deferred.promise;
}
function fetchUserCards(userId){
return fetchAllCards(userId);
}
}
})();