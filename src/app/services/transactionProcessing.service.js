(function(){
'use strict';
angular.module('creditCardApp').service('TransactionProcessingService',['$http','$q',function($http,$q){
var vm=this;
vm.fetchTransactionSummary=function(){
var deferred=$q.defer();
$http.get('/api/transactions/summary').then(function(response){
deferred.resolve(response.data);
},function(error){
var mockData={monthlySpend:12500,outstandingAmount:15000,lastUpdated:new Date()};
deferred.resolve(mockData);
});
return deferred.promise;
};
}]);
})();