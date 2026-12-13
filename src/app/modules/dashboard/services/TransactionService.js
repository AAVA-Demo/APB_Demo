(function(){
'use strict';
angular.module('dashboard.module').service('TransactionService',['$http','$q',function($http,$q){
var service={getTransactions:getTransactions};
return service;
function getTransactions(month){
var deferred=$q.defer();
var url='/api/transactions'+(month?'?month='+month:'');
$http.get(url).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();