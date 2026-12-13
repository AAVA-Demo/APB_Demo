(function(){
'use strict';
angular.module('creditCardModule').factory('CreditCardDataFactory',['$http','$q','$cacheFactory','API_CONFIG',function($http,$q,$cacheFactory,API_CONFIG){
const cache=$cacheFactory('creditCardModuleCache');
const CACHE_KEY='cards_list';
const CACHE_TTL=300000;
return{
fetchCards:function(){
const cachedData=cache.get(CACHE_KEY);
if(cachedData&&(Date.now()-cachedData.timestamp<CACHE_TTL)){
return $q.resolve(cachedData.data);
}
const mockCards=[{cardId:'card1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',balance:1250.50,creditLimit:5000,availableCredit:3749.50,expiryDate:'12/25',isActive:true,lastUpdated:new Date()},{cardId:'card2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',balance:800.00,creditLimit:3000,availableCredit:2200.00,expiryDate:'06/26',isActive:true,lastUpdated:new Date()},{cardId:'card3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',balance:2100.75,creditLimit:10000,availableCredit:7899.25,expiryDate:'09/24',isActive:true,lastUpdated:new Date()},{cardId:'card4',cardNumber:'**** **** **** 3456',cardHolderName:'John Doe',cardType:'Visa',balance:450.00,creditLimit:2000,availableCredit:1550.00,expiryDate:'03/27',isActive:true,lastUpdated:new Date()}];
cache.put(CACHE_KEY,{data:mockCards,timestamp:Date.now()});
return $q.resolve(mockCards);
}
};
}]);
})();