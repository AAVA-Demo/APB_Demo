(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.fetchTransactions=function(dateRange){
var params={};
if(dateRange&&dateRange.from){params.from=dateRange.from;}
if(dateRange&&dateRange.to){params.to=dateRange.to;}
return $http.get('/api/transactions',{params:params}).then(function(response){
return response.data;});};
factory.getTransactions=function(dateRange){
return factory.fetchTransactions(dateRange);};
return factory;
}]);
})();