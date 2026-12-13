(function(){
'use strict';
angular.module('creditCardApp').service('transactionDataService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
const self=this;
self.fetchTransactions=function(userId,period){
const deferred=$q.defer();
const params={userId:userId||'user123'};
if(period){params.period=period;}
$http.get(API_CONFIG.baseUrl+'/transactions',{params:params,timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();