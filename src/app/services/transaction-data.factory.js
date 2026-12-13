(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',TransactionDataFactory);
TransactionDataFactory.$inject=['$resource','$q'];
function TransactionDataFactory($resource,$q){
var TransactionResource=$resource('/api/transactions',{},{query:{method:'GET',isArray:true}});
return{getTransactions:function(dateRange){
var deferred=$q.defer();
var params={};
if(dateRange&&dateRange.startDate){params.start=dateRange.startDate.toISOString();}
if(dateRange&&dateRange.endDate){params.end=dateRange.endDate.toISOString();}
TransactionResource.query(params,function(data){
deferred.resolve(data);},function(error){
deferred.reject(error);});
return deferred.promise;}};
}
})();