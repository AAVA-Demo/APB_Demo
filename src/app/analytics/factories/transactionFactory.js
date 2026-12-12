(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getTransactions=function(userId,dateRange){
var deferred=$q.defer();
var fromDate=dateRange.from.toISOString().split('T')[0];
var toDate=dateRange.to.toISOString().split('T')[0];
$http.get(API_CONFIG.BASE_URL+API_CONFIG.ENDPOINTS.TRANSACTIONS+'?userId='+userId+'&from='+fromDate+'&to='+toDate,{timeout:API_CONFIG.TIMEOUT}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();