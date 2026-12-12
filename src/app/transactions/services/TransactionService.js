(function(){
'use strict';
angular.module('transactions.module').service('TransactionService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var self=this;
self.getTransactions=function(query){
var deferred=$q.defer();
var params={page:query.page,pageSize:query.pageSize};
if(query.cardId)params.cardId=query.cardId;
if(query.startDate)params.startDate=query.startDate;
if(query.endDate)params.endDate=query.endDate;
if(query.category)params.category=query.category;
if(query.searchTerm)params.searchTerm=query.searchTerm;
var config={method:'GET',url:API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions,params:params};
AuthService.attachToken(config);
$http(config).then(function(response){
deferred.resolve(response.data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();