(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
var apiBase='/api';
self.fetchTransactions=function(userId,page,pageSize,filter){
var deferred=$q.defer();
var params={userId:userId,page:page||1,size:pageSize||20};
if(filter){
if(filter.cardId)params.cardId=filter.cardId;
if(filter.startDate)params.from=filter.startDate;
if(filter.endDate)params.to=filter.endDate;
if(filter.minAmount)params.minAmt=filter.minAmount;
if(filter.maxAmount)params.maxAmt=filter.maxAmount;
if(filter.category)params.category=filter.category;
if(filter.searchText)params.search=filter.searchText;
}
$http({
method:'GET',
url:apiBase+'/transactions',
params:params,
headers:{'Authorization':'Bearer '+AuthService.getToken()}
}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();