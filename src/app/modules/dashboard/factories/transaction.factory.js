(function(){
'use strict';
angular.module('dashboard').factory('TransactionFactory',['$http','$q','$log','API_CONFIG',function($http,$q,$log,API_CONFIG){
var factory={};
factory.getMonthlySpend=function(userId,month){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/transactions/monthly',{params:{userId:userId,month:month},timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data||{totalSpend:0,transactionCount:0});
},function(error){
$log.error('Error fetching monthly spend:',error);
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();