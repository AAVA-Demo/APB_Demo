(function(){
'use strict';
angular.module('analyticsModule')
.service('TransactionService',['$http','$q',function($http,$q){
const self=this;
self.getTransactions=function(userId,dateRange){
const deferred=$q.defer();
const params={userId:userId,startDate:dateRange.startDate.toISOString().split('T')[0],endDate:dateRange.endDate.toISOString().split('T')[0]};
$http.get('/api/transactions',{params:params}).then(function(response){
deferred.resolve(response.data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();