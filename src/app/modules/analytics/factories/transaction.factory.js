(function(){
'use strict';
angular.module('analytics').factory('TransactionFactory',['$http','$q','$log','API_CONFIG',function($http,$q,$log,API_CONFIG){
var factory={};
factory.getTransactions=function(userId,month){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/analytics/spending',{params:{userId:userId,month:month},timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data||[]);
},function(error){
$log.error('Error fetching transactions:',error);
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();