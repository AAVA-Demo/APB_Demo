(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.getTransactions=function(startDate,endDate){
var deferred=$q.defer();
var params={startDate:startDate,endDate:endDate};
$http.get('/api/transactions',{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();