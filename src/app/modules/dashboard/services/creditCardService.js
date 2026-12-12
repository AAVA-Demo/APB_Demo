(function(){
'use strict';
angular.module('dashboardModule').factory('CreditCardService',['$http','$q',function($http,$q){
var cache=null;
var factory={};
factory.getAllCards=function(){
var deferred=$q.defer();
if(cache){
deferred.resolve(cache);
return deferred.promise;
}
$http.get('/api/cards').then(function(response){
cache=response.data;
deferred.resolve(cache);
},function(error){
if(cache){
deferred.resolve(cache);
}else{
deferred.reject(error);
}
});
return deferred.promise;
};
factory.clearCache=function(){
cache=null;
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