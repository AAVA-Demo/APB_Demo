(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q',function($http,$q){
var baseUrl='/api/transactions';
return{
fetchTransactions:function(params){
var deferred=$q.defer();
var queryString=Object.keys(params).map(function(key){
return key+'='+encodeURIComponent(params[key]);
}).join('&');
$http.get(baseUrl+'?'+queryString).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
fetchTransactionById:function(transactionId){
var deferred=$q.defer();
$http.get(baseUrl+'/'+transactionId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();