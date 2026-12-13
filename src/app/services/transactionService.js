(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api/transactions';
const service={
getTransactions:function(dateRange){
const deferred=$q.defer();
const params={};
if(dateRange&&dateRange.from)params.from=dateRange.from;
if(dateRange&&dateRange.to)params.to=dateRange.to;
$http.get(API_BASE,{params:params,headers:AuthService.getAuthHeaders()}).then(function(response){
deferred.resolve(response.data||[]);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getTransactionsByCategory:function(category,dateRange){
const deferred=$q.defer();
this.getTransactions(dateRange).then(function(transactions){
const filtered=transactions.filter(function(t){return t.category===category;});
deferred.resolve(filtered);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
return service;
}]);
})();