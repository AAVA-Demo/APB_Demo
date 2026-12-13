(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q',function($http,$q){
var baseUrl='/api/transactions';
return{
fetchTransactions:function(params){
var deferred=$q.defer();
$http.get(baseUrl,{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
fetchTransactionById:function(id){
var deferred=$q.defer();
$http.get(baseUrl+'/'+id).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();