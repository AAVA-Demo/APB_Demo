(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.getTransactions=function(dateRange){
var deferred=$q.defer();
var params={};
if(dateRange&&dateRange.from){params.from=dateRange.from.toISOString();}
if(dateRange&&dateRange.to){params.to=dateRange.to.toISOString();}
$http.get('/api/transactions',{params:params}).then(function(response){
deferred.resolve(response.data||[]);
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
return factory;
}]);
})();