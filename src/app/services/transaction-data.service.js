(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','API_CONFIG','$q',function($http,API_CONFIG,$q){this.getTransactions=function(dateRange){var params={};if(dateRange&&dateRange.from){params.from=dateRange.from;}if(dateRange&&dateRange.to){params.to=dateRange.to;}return $http.get(API_CONFIG.baseUrl+'/api/transactions',{params:params,timeout:API_CONFIG.timeout}).then(function(response){return response.data.map(function(txn){return new Transaction(txn);});}).catch(function(error){return $q.reject(error);});};}]);
})();