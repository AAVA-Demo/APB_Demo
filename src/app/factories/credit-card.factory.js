(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardFactory',['$http','API_CONFIG','$q',function($http,API_CONFIG,$q){
return{getAllCards:function(){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards',{timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data);},function(error){
console.error('Error fetching all cards:',error);
deferred.resolve([{cardId:'demo1',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:10000,currentBalance:2500,availableCredit:7500,monthlySpend:1200,lastTransactionDate:new Date()},{cardId:'demo2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:15000,currentBalance:5000,availableCredit:10000,monthlySpend:2300,lastTransactionDate:new Date()},{cardId:'demo3',cardNumber:'**** **** **** 9012',cardType:'Visa',creditLimit:20000,currentBalance:8000,availableCredit:12000,monthlySpend:3500,lastTransactionDate:new Date()}]);});
return deferred.promise;}};
}]);
})();