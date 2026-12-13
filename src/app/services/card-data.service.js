(function(){
'use strict';
angular.module('app.cardManagement').service('CardDataService',['$http','$q','$cacheFactory','API_BASE','AuthService',function($http,$q,$cacheFactory,API_BASE,AuthService){
var self=this;
var cache=$cacheFactory('cardDataCache');
this.getUserCards=function(userId){
var cacheKey='cards_'+userId;
var cachedData=cache.get(cacheKey);
if(cachedData){
return $q.resolve(cachedData);
}
var deferred=$q.defer();
var mockCards=[
{cardId:'CC001',userId:userId,cardType:'Visa Platinum',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',creditLimit:50000,currentBalance:12000,availableCredit:38000,issuer:'Bank A',expiryDate:'12/2026',status:'Active'},
{cardId:'CC002',userId:userId,cardType:'MasterCard Gold',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',creditLimit:30000,currentBalance:8000,availableCredit:22000,issuer:'Bank B',expiryDate:'06/2025',status:'Active'},
{cardId:'CC003',userId:userId,cardType:'Amex Blue',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',creditLimit:40000,currentBalance:15000,availableCredit:25000,issuer:'Amex',expiryDate:'03/2027',status:'Active'},
{cardId:'CC004',userId:userId,cardType:'Visa Signature',cardNumber:'**** **** **** 3456',cardHolderName:'John Doe',creditLimit:60000,currentBalance:20000,availableCredit:40000,issuer:'Bank C',expiryDate:'09/2026',status:'Active'},
{cardId:'CC005',userId:userId,cardType:'MasterCard Titanium',cardNumber:'**** **** **** 7890',cardHolderName:'John Doe',creditLimit:70000,currentBalance:25000,availableCredit:45000,issuer:'Bank D',expiryDate:'11/2028',status:'Active'}
];
setTimeout(function(){
cache.put(cacheKey,mockCards);
deferred.resolve(mockCards);
},400);
return deferred.promise;
};
this.clearCache=function(){
cache.removeAll();
};
}]);
})();