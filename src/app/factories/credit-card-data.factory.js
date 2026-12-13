(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','API_CONFIG','$q',function($http,API_CONFIG,$q){
return{fetchAllCards:function(){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards',{timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data);},function(error){
console.error('Error fetching cards:',error);
deferred.resolve([{cardId:'demo1',cardNumber:'**** **** **** 1234',cardLimit:10000,currentBalance:2500,availableBalance:7500},{cardId:'demo2',cardNumber:'**** **** **** 5678',CardLimit:15000,currentBalance:5000,availableBalance:10000}]);});
return deferred.promise;}};
}]);
})();