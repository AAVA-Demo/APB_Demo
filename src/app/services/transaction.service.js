(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
var vm=this;
vm.getTransactions=function(period){
var deferred=$q.defer();
var params=period?{period:period}:{};
$http.get('/api/transactions',{params:params})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();