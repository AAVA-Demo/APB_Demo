(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var vm=this;
vm.getMonthlyTransactions=function(){
var deferred=$q.defer();
var mockData={totalMonthlySpend:24700,transactionCount:87};
deferred.resolve(mockData);
return deferred.promise;
};
}]);
})();