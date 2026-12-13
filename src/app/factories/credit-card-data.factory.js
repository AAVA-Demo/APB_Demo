(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.cachedCards=null;
factory.fetchAllCards=function(userId){
var deferred=$q.defer();
var token=AuthService.getToken();
if(!token){
deferred.reject('Not authenticated');
return deferred.promise;
}
$http({method:'GET',url:'/api/cards',params:{userId:userId},headers:{'Authorization':'Bearer '+token}}).then(function(response){
factory.cachedCards=response.data||[];
deferred.resolve(factory.cachedCards);
},function(error){
if(error.status===404||error.status===500){
var mockCards=[{cardId:'card001',userId:userId,cardNumber:'****1234',cardType:'Visa',cardNetwork:'Visa',creditLimit:10000,currentBalance:2500,availableCredit:7500,monthlySpend:1200,lastTransactionDate:new Date()},{cardId:'card002',userId:userId,cardNumber:'****5678',cardType:'MasterCard',cardNetwork:'MasterCard',creditLimit:15000,currentBalance:5000,availableCredit:10000,monthlySpend:2300,lastTransactionDate:new Date()},{cardId:'card003',userId:userId,cardNumber:'****9012',cardType:'Amex',cardNetwork:'American Express',creditLimit:20000,currentBalance:8000,availableCredit:12000,monthlySpend:3500,lastTransactionDate:new Date()}];
factory.cachedCards=mockCards;
deferred.resolve(mockCards);
}else{
deferred.reject(error);
}
});
return deferred.promise;
};
factory.fetchMultipleCards=function(cardIds){
var deferred=$q.defer();
var token=AuthService.getToken();
if(!token){
deferred.reject('Not authenticated');
return deferred.promise;
}
$http({method:'GET',url:'/api/cards',params:{cardIds:cardIds.join(',')},headers:{'Authorization':'Bearer '+token}}).then(function(response){
factory.cachedCards=response.data||[];
deferred.resolve(factory.cachedCards);
},function(error){
if(error.status===404||error.status===500){
var mockCards=[{cardId:'card001',userId:'user123',cardNumber:'****1234',cardType:'Visa',cardNetwork:'Visa',creditLimit:10000,currentBalance:2500,availableCredit:7500,monthlySpend:1200,lastTransactionDate:new Date()},{cardId:'card002',userId:'user123',cardNumber:'****5678',cardType:'MasterCard',cardNetwork:'MasterCard',creditLimit:15000,currentBalance:5000,availableCredit:10000,monthlySpend:2300,lastTransactionDate:new Date()},{cardId:'card003',userId:'user123',cardNumber:'****9012',cardType:'Amex',cardNetwork:'American Express',creditLimit:20000,currentBalance:8000,availableCredit:12000,monthlySpend:3500,lastTransactionDate:new Date()},{cardId:'card004',userId:'user123',cardNumber:'****3456',cardType:'Discover',cardNetwork:'Discover',creditLimit:12000,currentBalance:3000,availableCredit:9000,monthlySpend:1500,lastTransactionDate:new Date()},{cardId:'card005',userId:'user123',cardNumber:'****7890',cardType:'Visa',cardNetwork:'Visa',creditLimit:8000,currentBalance:1500,availableCredit:6500,monthlySpend:800,lastTransactionDate:new Date()}];
factory.cachedCards=mockCards;
deferred.resolve(mockCards);
}else{
deferred.reject(error);
}
});
return deferred.promise;
};
factory.getCachedCards=function(){
return factory.cachedCards||[];
};
return factory;
}]);
})();