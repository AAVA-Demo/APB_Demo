(function(){
'use strict';
angular.module('creditCardApp').service('TransactionProcessingService',['$http','$q',function($http,$q){
var vm=this;
vm.getMonthlyTransactions=function(){
var deferred=$q.defer();
$http.get('/api/transactions/monthly')
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();