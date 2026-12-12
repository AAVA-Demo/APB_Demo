(function(){
'use strict';
angular.module('analytics.module').service('TransactionService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){const service=this;service.getTransactions=function(userId,dateRange){const deferred=$q.defer();$http.get(API_CONFIG.baseUrl+'/transactions',{params:{userId:userId,dateRange:dateRange}}).then(function(response){deferred.resolve(response.data);},function(error){deferred.reject(error);});return deferred.promise;};}]);
})();