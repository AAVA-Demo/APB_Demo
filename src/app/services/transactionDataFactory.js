(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.fetchTransactions=function(dateRange){
var deferred=$q.defer();
var params={};
if(dateRange&&dateRange.from){
params.from=dateRange.from;
}
if(dateRange&&dateRange.to){
params.to=dateRange.to;
}
$http.get('/api/transactions',{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
factory.getTransactions=function(dateRange){
return factory.fetchTransactions(dateRange);
};
return factory;
}]);
})();