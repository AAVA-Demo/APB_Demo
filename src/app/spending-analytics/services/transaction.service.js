(function(){
'use strict';
angular.module('spendingAnalytics')
.service('TransactionService',['$http','$q','NotificationService',function($http,$q,NotificationService){
var self=this;
self.getTransactions=function(dateRange,category){
var deferred=$q.defer();
var params={from:dateRange.from,to:dateRange.to};
if(category){
params.category=category;
}
$http.get('/api/transactions',{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
NotificationService.showError('Failed to fetch transactions');
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();